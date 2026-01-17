import Queue from 'bull';
import Redis from 'ioredis';

const redisConfig = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379'),
  password: process.env.REDIS_PASSWORD || undefined,
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
};

// Create Redis client
export const redisClient = new Redis(redisConfig);

// Create Bull queue for content generation
export const contentQueue = new Queue('content-generation', {
  redis: redisConfig,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 2000,
    },
    removeOnComplete: true,
    removeOnFail: false,
  },
});

// Monitor queue events
contentQueue.on('error', (error) => {
  console.error('❌ Queue Error:', error);
});

contentQueue.on('waiting', (jobId) => {
  console.log(`⏳ Job ${jobId} is waiting`);
});

contentQueue.on('active', (job) => {
  console.log(`⚙️  Job ${job.id} is now active`);
});

contentQueue.on('completed', (job) => {
  console.log(`✅ Job ${job.id} completed successfully`);
});

contentQueue.on('failed', (job, err) => {
  console.error(`❌ Job ${job?.id} failed:`, err.message);
});

export default contentQueue;
