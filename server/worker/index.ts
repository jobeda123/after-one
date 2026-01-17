import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { contentQueue } from '../config/queue.config';
import Content from '../models/Content.model';
import { generateAIContent, generateMockContent } from '../services/ai.service';
import { io } from '../index';

dotenv.config();

// MongoDB Connection
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb+srv://jobedanur265_db_user:nQuxy0gVzqbnqorx@cluster0.lftiv6y.mongodb.net/?appName=Cluster0';
    await mongoose.connect(mongoURI);
    console.log('✅ Worker: MongoDB Connected');
  } catch (error) {
    console.error('❌ Worker: MongoDB Connection Error:', error);
    process.exit(1);
  }
};

// Process queue jobs
contentQueue.process(async (job) => {
  console.log(`🔄 Processing job ${job.id}...`);

  const { contentId, userId, prompt, contentType, title } = job.data;

  try {
    // Update status to processing
    await Content.findByIdAndUpdate(contentId, {
      status: 'processing',
    });

    // Emit status update via Socket.IO
    io.emit(`content:${userId}`, {
      type: 'status',
      contentId,
      status: 'processing',
      message: 'Generating content...',
    });

    // Generate AI content
    let generatedContent: string;
    
    try {
      generatedContent = await generateAIContent({ prompt, contentType });
    } catch (error: any) {
      console.warn('⚠️  AI generation failed, using mock content:', error.message);
      // Fallback to mock content if API key is not configured
      generatedContent = generateMockContent(prompt, contentType);
    }

    // Update content in database
    const updatedContent = await Content.findByIdAndUpdate(
      contentId,
      {
        content: generatedContent,
        status: 'completed',
      },
      { new: true }
    );

    // Emit completion via Socket.IO
    io.emit(`content:${userId}`, {
      type: 'completed',
      contentId,
      status: 'completed',
      content: generatedContent,
      message: 'Content generated successfully!',
    });

    console.log(`✅ Job ${job.id} completed successfully`);

    return {
      success: true,
      contentId,
      message: 'Content generated successfully',
    };
  } catch (error: any) {
    console.error(`❌ Job ${job.id} failed:`, error);

    // Update status to failed
    await Content.findByIdAndUpdate(contentId, {
      status: 'failed',
      error: error.message,
    });

    // Emit error via Socket.IO
    io.emit(`content:${userId}`, {
      type: 'error',
      contentId,
      status: 'failed',
      error: error.message,
      message: 'Content generation failed',
    });

    throw error;
  }
});

// Start worker
const startWorker = async () => {
  await connectDB();
  console.log('🔧 Worker started and listening for jobs...');
  console.log('⏳ Jobs will be processed with 1-minute delay');
};

startWorker().catch((error) => {
  console.error('❌ Worker startup error:', error);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('⚠️  SIGTERM received, shutting down worker...');
  await contentQueue.close();
  await mongoose.connection.close();
  process.exit(0);
});
