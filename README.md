# AI-Powered Content Generator & Management System

A full-stack MERN application with AI integration, queue-based content generation, and real-time updates.

## 🚀 Features

- ✅ **Full-Stack MERN Architecture** (MongoDB, Express, React/Next.js, Node.js)
- ✅ **TypeScript** throughout the entire application
- ✅ **JWT Authentication** (Secure login/registration)
- ✅ **AI Content Generation** using Google Gemini API
- ✅ **Queue System** with 1-minute delayed job execution (Bull + Redis)
- ✅ **Worker Process** for background AI processing
- ✅ **Real-time Updates** via Socket.IO
- ✅ **Status Polling** for job tracking
- ✅ **Redux State Management**
- ✅ **Responsive UI** with Tailwind CSS
- ✅ **CRUD Operations** for content management
- ✅ **Docker Support** for easy deployment

## 📋 Requirements

- Node.js 20+
- MongoDB
- Redis
- Google Gemini API Key (free tier available)

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **Redux Toolkit** (State Management)
- **Tailwind CSS** (Styling)
- **Socket.IO Client** (Real-time updates)
- **React Hot Toast** (Notifications)

### Backend
- **Node.js** with **Express**
- **TypeScript**
- **MongoDB** with **Mongoose**
- **Redis** with **Bull Queue**
- **JWT** (Authentication)
- **Socket.IO** (Real-time communication)
- **Google Gemini AI** (Content generation)

## 📦 Installation

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd Content-Generator
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Copy the example environment file and configure it:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
# Database
MONGODB_URI=mongodb://localhost:27017/content-generator

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# AI API - Get free key from: https://makersuite.google.com/app/apikey
GEMINI_API_KEY=your-gemini-api-key

# Server
PORT=5000
NODE_ENV=development

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 4. Start Required Services

#### Start MongoDB
```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:7

# Or install locally from: https://www.mongodb.com/try/download/community
```

#### Start Redis
```bash
# Using Docker
docker run -d -p 6379:6379 --name redis redis:7-alpine

# Or install locally from: https://redis.io/download
```

### 5. Run the Application

#### Development Mode (All services)
```bash
npm run dev
```

This starts:
- Next.js frontend on http://localhost:3000
- Express backend on http://localhost:5000
- Worker process for queue jobs

#### Or run services separately:
```bash
# Frontend only
npm run dev:next

# Backend only
npm run dev:server

# Worker only
npm run dev:worker
```

## 🐳 Docker Deployment

### Using Docker Compose (Recommended)
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Manual Docker Build
```bash
# Build backend
docker build -f Dockerfile.backend -t content-generator-backend .

# Build worker
docker build -f Dockerfile.worker -t content-generator-worker .

# Run containers
docker run -d -p 5000:5000 --name backend content-generator-backend
docker run -d --name worker content-generator-worker
```

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Content Endpoints

#### Generate Content (Queue with 1-minute delay)
```http
POST /api/content/generate
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My Content Title",
  "prompt": "Write about AI and machine learning",
  "contentType": "blog"
}

Response: HTTP 202 Accepted
{
  "success": true,
  "data": {
    "jobId": "12345",
    "contentId": "67890",
    "estimatedDelay": "60 seconds",
    "status": "queued"
  }
}
```

#### Check Job Status
```http
GET /api/content/:jobId/status
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "jobId": "12345",
    "contentId": "67890",
    "status": "completed",
    "progress": 100,
    "content": "Generated content here..."
  }
}
```

#### Get All Content
```http
GET /api/content?page=1&limit=10&status=completed
Authorization: Bearer <token>
```

#### Get Single Content
```http
GET /api/content/:id
Authorization: Bearer <token>
```

#### Update Content
```http
PUT /api/content/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content"
}
```

#### Delete Content
```http
DELETE /api/content/:id
Authorization: Bearer <token>
```

## 🔄 How Queue System Works

1. **User submits content generation request** → API endpoint receives request
2. **Job is enqueued** → Added to Redis queue with 1-minute delay
3. **Immediate response** → HTTP 202 Accepted with job ID
4. **After 1 minute** → Worker picks up the job
5. **Worker processes** → Calls AI API and generates content
6. **Database update** → Content saved to MongoDB
7. **Real-time notification** → Socket.IO pushes update to frontend
8. **Polling backup** → Frontend can also poll `/status` endpoint

## 🎨 Application Structure

```
Content-Generator/
├── src/                      # Frontend (Next.js)
│   ├── app/                 # App Router pages
│   │   ├── dashboard/       # Dashboard pages
│   │   ├── login/          # Login page
│   │   └── register/       # Register page
│   ├── components/         # React components
│   ├── store/              # Redux store
│   │   ├── authSlice.ts
│   │   └── contentSlice.ts
│   ├── types/              # TypeScript types
│   ├── lib/                # Utilities
│   └── styles/             # Global styles
│
├── server/                  # Backend (Express)
│   ├── config/             # Configuration
│   │   └── queue.config.ts # Bull queue setup
│   ├── middleware/         # Express middleware
│   │   └── auth.middleware.ts
│   ├── models/             # Mongoose models
│   │   ├── User.model.ts
│   │   └── Content.model.ts
│   ├── routes/             # API routes
│   │   ├── auth.routes.ts
│   │   └── content.routes.ts
│   ├── services/           # Business logic
│   │   └── ai.service.ts   # AI integration
│   ├── worker/             # Worker process
│   │   └── index.ts        # Queue processor
│   └── index.ts            # Server entry point
│
├── docker-compose.yml       # Docker orchestration
├── Dockerfile.backend       # Backend Docker image
├── Dockerfile.worker        # Worker Docker image
└── package.json            # Dependencies
```

## 🎯 Content Types Supported

1. **Blog Post Outline** - Generates structured blog content with intro, sections, and conclusion
2. **Product Description** - Creates compelling product descriptions with features and benefits
3. **Social Media Caption** - Generates platform-specific social media posts
4. **Other** - General-purpose content generation

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- HTTP-only cookies support
- CORS configuration
- Input validation
- Protected API routes

## 🚦 Project Status

All core requirements implemented:
- ✅ MERN Stack with TypeScript
- ✅ JWT Authentication
- ✅ AI Integration (Google Gemini)
- ✅ Queue System with 1-minute delay
- ✅ Worker Process
- ✅ Status Polling
- ✅ WebSocket Real-time Updates (Bonus)
- ✅ CRUD Operations
- ✅ Responsive UI
- ✅ Redux State Management
- ✅ Docker Deployment

## 🤝 Getting Google Gemini API Key

1. Visit https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the key and add to `.env` file

The free tier includes:
- 60 requests per minute
- 1500 requests per day
- Perfect for development and testing

## 📝 License

MIT License - feel free to use this project for learning or production.

## 🆘 Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running
docker ps | grep mongo

# Start MongoDB
docker start mongodb
```

### Redis Connection Error
```bash
# Check if Redis is running
docker ps | grep redis

# Start Redis
docker start redis
```

### Port Already in Use
```bash
# Find process using port 3000, 5000, etc.
lsof -i :3000
kill -9 <PID>
```

### Worker Not Processing Jobs
```bash
# Check worker logs
npm run dev:worker

# Verify Redis connection
redis-cli ping
```

## 👨‍💻 Development

### Code Style
- Clean, readable code with TypeScript
- Proper error handling
- Comprehensive comments
- Modular architecture

### Testing
```bash
# Type checking
npm run type-check

# Linting
npm run lint
```

## 🌟 Future Enhancements

- [ ] Unit tests with Jest
- [ ] Integration tests
- [ ] OpenAI integration as alternative to Gemini
- [ ] File upload for prompts
- [ ] Export content as PDF/DOCX
- [ ] Content templates
- [ ] User content statistics
- [ ] Content versioning
- [ ] Collaboration features

## 📧 Contact

For questions or issues, please open a GitHub issue.

---

Built with ❤️ using Next.js, TypeScript, and AI
