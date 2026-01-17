# Quick Start Guide - Content Generator

## 🎯 Project Overview

This is a production-ready AI-Powered Content Generator built with:
- **Frontend**: Next.js 14 + TypeScript + Redux + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript
- **Database**: MongoDB
- **Queue**: Redis + Bull (1-minute delay implementation)
- **AI**: Google Gemini API
- **Real-time**: Socket.IO

## ✨ Key Features

### ✅ All Requirements Implemented

1. **MERN Stack**: MongoDB + Express + React (Next.js) + Node.js ✅
2. **TypeScript**: Throughout entire codebase ✅
3. **JWT Authentication**: Secure login/registration ✅
4. **AI Integration**: Google Gemini for content generation ✅
5. **Queue System**: 1-minute delayed job execution ✅
6. **Worker Process**: Background processing ✅
7. **Status Polling**: Check job status endpoint ✅
8. **WebSocket**: Real-time updates (BONUS) ✅
9. **Redux**: State management ✅
10. **Clean Code**: Readable, maintainable, well-structured ✅

## 🚀 Installation (3 Methods)

### Method 1: Quick Start (Automated)

#### Linux/Mac:
```bash
chmod +x start.sh
./start.sh
```

#### Windows:
```bash
start.bat
```

### Method 2: Manual Setup

```bash
# 1. Install dependencies
npm install

# 2. Setup environment
cp .env.example .env
# Edit .env with your configuration

# 3. Start MongoDB (Docker)
docker run -d -p 27017:27017 --name mongodb mongo:7

# 4. Start Redis (Docker)
docker run -d -p 6379:6379 --name redis redis:7-alpine

# 5. Start application
npm run dev
```

### Method 3: Docker Compose (Production)

```bash
# Edit .env file first with your GEMINI_API_KEY and JWT_SECRET
docker-compose up -d
```

## 🔑 Get API Keys

### Google Gemini API (FREE)
1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with Google
3. Click "Create API Key"
4. Copy and add to `.env`:
   ```
   GEMINI_API_KEY=your-key-here
   ```

**Free Tier**: 60 requests/min, 1500/day - Perfect for this project!

## 📱 Usage Guide

### 1. Register/Login
- Open http://localhost:3000
- Register a new account
- Login with credentials

### 2. Create Content
- Click "Create New Content"
- Fill in:
  - **Title**: Descriptive title
  - **Content Type**: Blog, Product, Social Media, or Other
  - **Prompt**: What you want to generate
- Click "Generate Content"

### 3. Queue Processing (1-Minute Delay)
- Request is immediately queued (HTTP 202 response)
- Job waits for exactly 60 seconds (as required)
- Worker picks up job after delay
- AI generates content
- Content saved to database
- Real-time update via WebSocket OR poll for status

### 4. View/Edit Content
- Dashboard shows all your content
- Click "View" to see generated content
- Edit and save changes
- Delete if needed

## 🏗️ Architecture

```
User Request
    ↓
Frontend (Next.js) → API (Express) → Queue (Bull/Redis)
    ↑                                         ↓
    |                                    [60s delay]
    |                                         ↓
WebSocket ←---- Worker Process ←---- Job Processing
    ↓                  ↓
Real-time Update   AI API (Gemini)
                       ↓
                   MongoDB
```

## 📂 Project Structure

```
Content-Generator/
├── src/                    # Frontend (Next.js)
│   ├── app/               # Pages (App Router)
│   ├── store/             # Redux state management
│   ├── types/             # TypeScript types
│   └── lib/               # Utilities & Socket.IO
│
├── server/                 # Backend (Express)
│   ├── config/            # Queue configuration
│   ├── middleware/        # Authentication
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── services/          # AI service
│   ├── worker/            # Queue worker
│   └── index.ts           # Server entry
│
├── .env                    # Environment variables
├── docker-compose.yml      # Docker orchestration
└── package.json           # Dependencies & scripts
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Content
- `POST /api/content/generate` - Queue content generation (1-min delay)
- `GET /api/content/:jobId/status` - Check job status
- `GET /api/content` - Get all user content
- `GET /api/content/:id` - Get single content
- `PUT /api/content/:id` - Update content
- `DELETE /api/content/:id` - Delete content

## 🧪 Testing the Queue System

1. **Create content** and note the Job ID
2. **Check status immediately** - should show "pending" or "queued"
3. **Wait 60 seconds** (the required 1-minute delay)
4. **Check status again** - should show "processing" or "completed"
5. **Verify in Dashboard** - content appears with generated text

### Test Status Polling:
```bash
# Get job status
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/content/JOB_ID/status
```

## 🎨 Features Demo

### Content Types:

1. **Blog Post**: Generates outlines with intro, sections, conclusion
2. **Product Description**: Creates marketing copy with features
3. **Social Media**: Platform-specific captions (Instagram, LinkedIn, Twitter)
4. **Other**: General purpose content

### Real-time Updates:
- WebSocket notifications when content is ready
- Status changes reflected immediately
- No need to refresh page

### Dashboard:
- View all content
- Filter by status (pending, processing, completed, failed)
- Statistics overview
- Quick actions (view, edit, delete)

## 🔧 Development Scripts

```bash
# Start all services (recommended for development)
npm run dev

# Start services separately
npm run dev:next      # Frontend only
npm run dev:server    # Backend only
npm run dev:worker    # Worker only

# Production build
npm run build

# Type checking
npm run type-check

# Linting
npm run lint

# Docker commands
npm run docker:up     # Start with Docker
npm run docker:down   # Stop Docker
npm run docker:logs   # View logs
```

## 🐛 Troubleshooting

### MongoDB not connecting
```bash
docker ps | grep mongo
docker start mongodb
```

### Redis not connecting
```bash
docker ps | grep redis
docker start redis
```

### Jobs not processing
- Check worker is running: `npm run dev:worker`
- Verify Redis connection
- Check worker logs for errors

### Port conflicts
```bash
# Find and kill process
lsof -i :3000  # or :5000
kill -9 <PID>
```

## 📊 Performance

- **Queue Processing**: Exactly 60-second delay per requirement
- **Concurrent Jobs**: Multiple jobs can be queued and processed
- **Real-time Updates**: Instant notification via WebSocket
- **Polling Backup**: 3-second interval for status updates

## 🎓 Code Quality

- ✅ **TypeScript** everywhere for type safety
- ✅ **Clean Architecture** - separation of concerns
- ✅ **Error Handling** - comprehensive try-catch blocks
- ✅ **Comments** - clear documentation in code
- ✅ **Modular** - reusable components and utilities
- ✅ **Production Ready** - Docker, environment configs

## 🚀 Deployment Options

### Option 1: Vercel + Railway
- Frontend → Vercel (automatic)
- Backend + Worker → Railway
- MongoDB → MongoDB Atlas
- Redis → Redis Cloud

### Option 2: Docker
```bash
docker-compose up -d
```

### Option 3: VPS (DigitalOcean, AWS, etc.)
```bash
# Clone repo
# Setup environment
# Run with PM2 or Docker
```

## 📝 Environment Variables

Required variables in `.env`:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/content-generator

# JWT (change this!)
JWT_SECRET=your-super-secret-jwt-key

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# AI API
GEMINI_API_KEY=your-gemini-api-key

# Server
PORT=5000
NODE_ENV=development

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## ✅ Checklist - All Requirements Met

- [x] MERN Stack with TypeScript
- [x] MongoDB database structure
- [x] RESTful APIs for CRUD operations
- [x] JWT authentication (register/login)
- [x] Responsive UI (Login, Dashboard, Create)
- [x] AI API integration (Google Gemini)
- [x] Queue system (Bull + Redis)
- [x] 1-minute delayed job execution
- [x] Worker process for background jobs
- [x] Database update after AI processing
- [x] Status polling endpoint
- [x] WebSocket real-time updates (BONUS)
- [x] Redux state management
- [x] Tailwind CSS styling
- [x] Clean, readable code
- [x] Easy deployment (Docker)

## 🎉 You're Ready!

Your AI Content Generator is now ready to use. Follow the quick start guide above, and you'll be generating AI content in minutes!

For detailed documentation, see:
- [README.md](README.md) - Complete documentation
- [SETUP.md](SETUP.md) - Detailed setup guide

---

**Need Help?** Check the troubleshooting section or review the comprehensive documentation files.
