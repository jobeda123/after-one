import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Server as SocketIOServer } from 'socket.io';
import { createServer } from 'http';
import { contentQueue } from '../config/queue.config';
import Content from '../models/Content.model';
import { generateGroqContent, generateGroqMockContent } from '../services/groq.service';

dotenv.config();


const httpServer = createServer();
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
    credentials: true,
  },
});

// Start Socket.IO server for worker
httpServer.listen(5001, () => {
  console.log('📡 Worker Socket.IO server running on port 5001');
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

    // Emit status update via Socket.IO
    io.emit(`content:${userId}`, {
      type: 'status',
      contentId,
      status: 'processing',
      message: 'Generating content...',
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
