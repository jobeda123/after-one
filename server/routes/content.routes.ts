import { Router, Response } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth.middleware';
import Content from '../models/Content.model';
import contentQueue from '../config/queue.config';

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

    // Add job to queue with 1-minute delay
    const job = await contentQueue.add(
      {
        contentId: content._id.toString(),
        userId,
        prompt,
        contentType,
        title,
      },
      {
        delay: 60000, // 1 minute delay as required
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
        estimatedDelay: '60 seconds',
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

export default router;
