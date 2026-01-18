import { Router, Response } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth.middleware';
import Content from '../models/Content.model';
import contentQueue from '../config/queue.config';
import { analyzeSentiment } from '../services/sentiment.service';
import nlp from 'compromise';

const router = Router();

// Generate content (enqueue job with 1-minute delay)
router.post('/generate', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { prompt, contentType, title } = req.body;
    const userId = req.userId;

    // Validation
    if (!prompt || !contentType || !title) {
      return res.status(400).json({
        success: false,
        message: 'Please provide prompt, contentType, and title',
      });
    }

    const validTypes = ['blog', 'product', 'social', 'other'];
    if (!validTypes.includes(contentType)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid content type',
      });
    }

    // Create content record in database
    const content = await Content.create({
      userId,
      title,
      prompt,
      contentType,
      status: 'pending',
    });

    // Add job to queue with 1-minute delay (as per requirements)
    const job = await contentQueue.add(
      {
        contentId: content._id.toString(),
        userId,
        prompt,
        contentType,
        title,
      },
      {
        delay: 60000, // 60 seconds (1 minute) delay as per project requirements
        jobId: content._id.toString(),
      }
    );

    // Update content with job ID
    content.jobId = job.id?.toString();
    await content.save();

    // Return immediate response
    res.status(202).json({
      success: true,
      message: 'Content generation request queued successfully',
      data: {
        jobId: job.id,
        contentId: content._id,
        estimatedDelay: '1 minute',
        status: 'queued',
      },
    });
  } catch (error: any) {
    console.error('Generate content error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to queue content generation',
      error: error.message,
    });
  }
});

// Get job status
router.get('/:jobId/status', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { jobId } = req.params;
    const userId = req.userId;

    // Find content by jobId or contentId
    const content = await Content.findOne({
      $or: [{ jobId }, { _id: jobId }],
      userId,
    });

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      });
    }

    // Get job from queue
    const job = await contentQueue.getJob(content.jobId || jobId);

    let jobStatus = 'unknown';
    let progress = 0;

    if (job) {
      const state = await job.getState();
      jobStatus = state;

      if (state === 'waiting' || state === 'delayed') {
        progress = 0;
      } else if (state === 'active') {
        progress = 50;
      } else if (state === 'completed') {
        progress = 100;
      }
    }

    res.json({
      success: true,
      data: {
        jobId: content.jobId,
        contentId: content._id,
        status: content.status,
        jobStatus,
        progress,
        content: content.status === 'completed' ? content.content : null,
        error: content.error,
        createdAt: content.createdAt,
        updatedAt: content.updatedAt,
      },
    });
  } catch (error: any) {
    console.error('Get status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get job status',
      error: error.message,
    });
  }
});

// Get all content for user
router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId;
    const { page = 1, limit = 10, status, contentType } = req.query;

    const query: any = { userId };

    if (status) {
      query.status = status;
    }

    if (contentType) {
      query.contentType = contentType;
    }

    const contents = await Content.find(query)
      .sort({ createdAt: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    const total = await Content.countDocuments(query);

    res.json({
      success: true,
      data: {
        contents,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit)),
        },
      },
    });
  } catch (error: any) {
    console.error('Get contents error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contents',
      error: error.message,
    });
  }
});

// Get single content
router.get('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const content = await Content.findOne({ _id: id, userId });

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found',
      });
    }

    res.json({
      success: true,
      data: { content },
    });
  } catch (error: any) {
    console.error('Get content error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch content',
      error: error.message,
    });
  }
});

// Update content
router.put('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.userId;
    const { title, content } = req.body;

    const contentDoc = await Content.findOne({ _id: id, userId });

    if (!contentDoc) {
      return res.status(404).json({
        success: false,
        message: 'Content not found',
      });
    }

    if (title) contentDoc.title = title;
    if (content) contentDoc.content = content;

    await contentDoc.save();

    res.json({
      success: true,
      message: 'Content updated successfully',
      data: { content: contentDoc },
    });
  } catch (error: any) {
    console.error('Update content error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update content',
      error: error.message,
    });
  }
});

// Delete content
router.delete('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const content = await Content.findOneAndDelete({ _id: id, userId });

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found',
      });
    }

    // Remove job from queue if exists
    if (content.jobId) {
      const job = await contentQueue.getJob(content.jobId);
      if (job) {
        await job.remove();
      }
    }

    res.json({
      success: true,
      message: 'Content deleted successfully',
    });
  } catch (error: any) {
    console.error('Delete content error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete content',
      error: error.message,
    });
  }
});

// Sentiment analysis endpoint
router.post('/:id/sentiment', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { text } = req.body; // Optional: analyze custom text (feedback)
    const userId = req.userId;

    const content = await Content.findOne({ _id: id, userId });

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found',
      });
    }

    // If custom text is provided, analyze that instead
    const textToAnalyze = text || content.content;

    if (!textToAnalyze) {
      return res.status(400).json({
        success: false,
        message: 'No text available for sentiment analysis',
      });
    }

    const sentimentResult = analyzeSentiment(textToAnalyze);

    res.json({
      success: true,
      message: 'Sentiment analysis completed',
      data: {
        contentId: content._id,
        sentiment: sentimentResult,
        analyzedText: text ? 'feedback' : 'content',
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Failed to analyze sentiment',
      error: error.message,
    });
  }
});

// Predictive search endpoint (autocomplete)
router.get('/search/predictive', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId;
    const { q = '', limit = 5 } = req.query;
    const searchQuery = String(q).toLowerCase().trim();

    if (searchQuery.length < 2) {
      return res.json({
        success: true,
        data: {
          suggestions: [],
          count: 0,
        },
      });
    }

    // Find contents matching the search query
    const contents = await Content.find({
      userId,
      status: 'completed',
      $or: [
        { title: { $regex: searchQuery, $options: 'i' } },
        { content: { $regex: searchQuery, $options: 'i' } },
        { prompt: { $regex: searchQuery, $options: 'i' } },
      ],
    })
      .select('title contentType prompt createdAt')
      .sort({ createdAt: -1 })
      .limit(Number(limit));

    // Extract keywords using NLP for better suggestions
    const allTitles = await Content.find({ userId, status: 'completed' })
      .select('title')
      .limit(50);

    const titleText = allTitles.map(c => c.title).join(' ');
    const doc = nlp(titleText);
    const keywords = doc
      .nouns()
      .out('array')
      .filter((word: string) => 
        word.toLowerCase().includes(searchQuery) && word.length > 2
      )
      .slice(0, Number(limit));

    const suggestions = [
      ...contents.map(c => ({
        type: 'content',
        id: c._id,
        text: c.title,
        contentType: c.contentType,
        match: 'title',
      })),
      ...keywords.map((keyword: string) => ({
        type: 'keyword',
        text: keyword,
        match: 'keyword',
      })),
    ].slice(0, Number(limit));

    res.json({
      success: true,
      data: {
        query: searchQuery,
        suggestions,
        count: suggestions.length,
      },
    });
  } catch (error: any) {
    console.error('Predictive search error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to perform predictive search',
      error: error.message,
    });
  }
});

export default router;
