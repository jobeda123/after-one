import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { contentQueue } from '../config/queue.config';
import Content from '../models/Content.model';
import { io as ioClient } from 'socket.io-client';
import { generateGroqContent, generateGroqMockContent } from '../services/groq.service';

dotenv.config();

// Initialize Socket.io client to communicate with the main backend
const backendUrl = process.env.BACKEND_URL || 'http://backend:5000';
const workerSocket = ioClient(backendUrl, {
  transports: ['websocket'],
  reconnection: true,
});

workerSocket.on('connect', () => {
  console.log('🔌 Connected to Backend Socket.io server');
});

workerSocket.on('connect_error', (err) => {
  console.error('❌ Connection error to Backend Socket.io:', err.message);
});

// MongoDB Connection
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || '';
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

  const { contentId, userId, prompt, contentType } = job.data;

  try {
    // Update status to processing
    await Content.findByIdAndUpdate(contentId, {
      status: 'processing',
    });

    // Send status update to Backend via Socket.io
    workerSocket.emit('worker_update', {
      event: `content:${userId}`,
      payload: {
        type: 'status',
        contentId,
        status: 'processing',
        message: 'Generating content...',
      }
    });

    // Generate AI content with multiple fallbacks
    let generatedContent: string;
    let generationMethod = 'unknown';
    
    try {
      console.log('🚀 Attempting Groq generation...');
      generatedContent = await generateGroqContent({ prompt, contentType });
      generationMethod = 'Groq';
      console.log(`✅ Generated via ${generationMethod}`);
    } catch (groqError: any) {
      console.warn('⚠️  Groq failed:', groqError.message);
      
      console.log('⚠️  All AI services failed, using enhanced demo content');
      generatedContent = generateGroqMockContent(prompt, contentType);
      generationMethod = 'MockContent';
      console.log(`✅ Generated via ${generationMethod}`);
    }

    // Update content in database
    await Content.findByIdAndUpdate(
      contentId,
      {
        content: generatedContent,
        status: 'completed',
      },
      { new: true }
    );

    // Send completion update to Backend via Socket.io
    workerSocket.emit('worker_update', {
      event: `content:${userId}`,
      payload: {
        type: 'completed',
        contentId,
        status: 'completed',
        content: generatedContent,
        message: 'Content generated successfully!',
      }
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

    // Send error update to Backend via Socket.io
    workerSocket.emit('worker_update', {
      event: `content:${userId}`,
      payload: {
        type: 'error',
        contentId,
        status: 'failed',
        error: error.message,
        message: 'Content generation failed',
      }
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
