# Environment Setup Guide

## Prerequisites
- Node.js 20 or higher
- MongoDB (local or cloud)
- Redis (local or cloud)
- Google Gemini API Key

## Step-by-Step Setup

### 1. Install Node.js
Download from: https://nodejs.org/

### 2. Setup MongoDB

#### Option A: Local Installation
- Download from: https://www.mongodb.com/try/download/community
- Install and start MongoDB service

#### Option B: Docker
```bash
docker run -d -p 27017:27017 --name mongodb mongo:7
```

#### Option C: MongoDB Atlas (Cloud - Free)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Update MONGODB_URI in .env

### 3. Setup Redis

#### Option A: Local Installation
- Windows: Download from https://github.com/microsoftarchive/redis/releases
- Mac: `brew install redis`
- Linux: `sudo apt-get install redis-server`

#### Option B: Docker (Recommended)
```bash
docker run -d -p 6379:6379 --name redis redis:7-alpine
```

#### Option C: Redis Cloud (Free)
1. Go to https://redis.com/try-free/
2. Create free account
3. Create database
4. Get connection details
5. Update Redis config in .env

### 4. Get Google Gemini API Key

1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the generated key
5. Add to .env file:
   ```
   GEMINI_API_KEY=your-api-key-here
   ```

**Free Tier Limits:**
- 60 requests per minute
- 1500 requests per day
- No credit card required

### 5. Install Dependencies

```bash
npm install
```

### 6. Configure Environment

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env` with your values:
```env
MONGODB_URI=mongodb://localhost:27017/content-generator
JWT_SECRET=change-this-to-a-random-string
GEMINI_API_KEY=your-gemini-api-key
REDIS_HOST=localhost
REDIS_PORT=6379
PORT=5000
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 7. Start the Application

```bash
npm run dev
```

This starts all services:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Worker Process: (background)

### 8. Verify Setup

1. Open http://localhost:3000
2. Register a new account
3. Create content to test AI generation
4. Check that job is queued with 1-minute delay
5. Verify content appears after processing

## Production Deployment

### Vercel (Frontend) + Railway/Render (Backend)

#### Deploy Frontend to Vercel:
```bash
npm install -g vercel
vercel
```

#### Deploy Backend to Railway:
1. Go to https://railway.app
2. Create new project
3. Add MongoDB and Redis services
4. Deploy backend from GitHub
5. Add environment variables
6. Deploy worker as separate service

### Docker Deployment

```bash
# Start all services
docker-compose up -d

# Check logs
docker-compose logs -f

# Stop services
docker-compose down
```

## Troubleshooting

### MongoDB Connection Failed
- Check if MongoDB is running: `mongosh` or check Docker container
- Verify connection string in .env
- Check firewall settings

### Redis Connection Failed
- Check if Redis is running: `redis-cli ping`
- Verify Redis host and port in .env
- Check if Redis requires password

### API Key Issues
- Verify Gemini API key is valid
- Check API quota limits
- Enable Gemini API in Google Cloud Console

### Port Conflicts
- Change PORT in .env if 3000 or 5000 are in use
- Update NEXT_PUBLIC_API_URL accordingly

### Worker Not Processing
- Check Redis connection
- Verify worker process is running: `npm run dev:worker`
- Check worker logs for errors

## Quick Start Commands

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your configuration

# Start MongoDB (Docker)
docker run -d -p 27017:27017 --name mongodb mongo:7

# Start Redis (Docker)
docker run -d -p 6379:6379 --name redis redis:7-alpine

# Run application
npm run dev

# Open browser
# http://localhost:3000
```

## Support

If you encounter issues:
1. Check the README.md for detailed documentation
2. Verify all environment variables are set correctly
3. Ensure MongoDB and Redis are running
4. Check console logs for specific errors
