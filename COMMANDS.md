# Helpful Commands - Content Generator

## 🚀 Getting Started

### First Time Setup
```bash
# Install all dependencies
npm install

# Copy environment template
cp .env.example .env

# Make startup script executable (Linux/Mac)
chmod +x start.sh

# Edit .env file (add your GEMINI_API_KEY)
nano .env  # or use your favorite editor
```

### Start Services

#### All-in-One (Recommended)
```bash
npm run dev
```

#### Individual Services
```bash
# Frontend only (Next.js)
npm run dev:next

# Backend API only
npm run dev:server

# Worker process only
npm run dev:worker
```

#### Using Startup Scripts
```bash
# Linux/Mac
./start.sh

# Windows
start.bat
```

---

## 🐳 Docker Commands

### Using Docker Compose (Easiest)
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f worker

# Stop all services
docker-compose down

# Rebuild and start
docker-compose up -d --build

# Remove volumes (fresh start)
docker-compose down -v
```

### Individual Containers
```bash
# MongoDB
docker run -d -p 27017:27017 --name mongodb mongo:7

# Redis
docker run -d -p 6379:6379 --name redis redis:7-alpine

# Start stopped containers
docker start mongodb redis

# Stop containers
docker stop mongodb redis

# Remove containers
docker rm mongodb redis

# View logs
docker logs -f mongodb
docker logs -f redis
```

---

## 🔧 Development Commands

### Build
```bash
# Build frontend
npm run build:next

# Build backend
npm run build:server

# Build both
npm run build
```

### Run Production
```bash
# Start backend
npm start

# Start worker
npm run start:worker

# Start both (production)
npm run start:all
```

### Code Quality
```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Fix linting issues
npm run lint -- --fix
```

---

## 📊 Database Commands

### MongoDB
```bash
# Connect to MongoDB
mongosh

# Or with Docker
docker exec -it mongodb mongosh

# Show databases
show dbs

# Use database
use content-generator

# Show collections
show collections

# Find all users
db.users.find()

# Find all content
db.contents.find()

# Count documents
db.contents.countDocuments()

# Drop database (CAUTION)
db.dropDatabase()
```

### Mongoose Queries (in Node)
```javascript
// Find all content for a user
Content.find({ userId: 'USER_ID' })

// Find pending content
Content.find({ status: 'pending' })

// Update content
Content.findByIdAndUpdate(id, { status: 'completed' })

// Delete content
Content.findByIdAndDelete(id)
```

---

## 🔴 Redis Commands

### Redis CLI
```bash
# Connect to Redis
redis-cli

# Or with Docker
docker exec -it redis redis-cli

# Ping Redis
PING

# List all keys
KEYS *

# Get queue info
KEYS bull:content-generation:*

# Delete all keys (CAUTION)
FLUSHALL

# Monitor Redis commands
MONITOR

# Get memory usage
INFO memory
```

### Queue Management
```bash
# In Node.js console or script
const queue = require('./server/config/queue.config').contentQueue;

// Get waiting jobs
queue.getWaiting().then(jobs => console.log(jobs));

// Get active jobs
queue.getActive().then(jobs => console.log(jobs));

// Get completed jobs
queue.getCompleted().then(jobs => console.log(jobs));

// Get failed jobs
queue.getFailed().then(jobs => console.log(jobs));

// Clean completed jobs
queue.clean(5000, 'completed');

// Pause queue
queue.pause();

// Resume queue
queue.resume();
```

---

## 🧪 Testing Commands

### Manual API Testing

#### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

#### Generate Content
```bash
# Save token from login response
TOKEN="your-jwt-token-here"

curl -X POST http://localhost:5000/api/content/generate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Test Content",
    "prompt": "Write about AI",
    "contentType": "blog"
  }'
```

#### Check Job Status
```bash
JOB_ID="job-id-from-generate-response"

curl http://localhost:5000/api/content/$JOB_ID/status \
  -H "Authorization: Bearer $TOKEN"
```

#### Get All Content
```bash
curl http://localhost:5000/api/content \
  -H "Authorization: Bearer $TOKEN"
```

#### Get Single Content
```bash
CONTENT_ID="content-id"

curl http://localhost:5000/api/content/$CONTENT_ID \
  -H "Authorization: Bearer $TOKEN"
```

#### Update Content
```bash
curl -X PUT http://localhost:5000/api/content/$CONTENT_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Updated Title",
    "content": "Updated content"
  }'
```

#### Delete Content
```bash
curl -X DELETE http://localhost:5000/api/content/$CONTENT_ID \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🐛 Debugging Commands

### Check Running Processes
```bash
# Find process on port
lsof -i :3000
lsof -i :5000

# Kill process
kill -9 <PID>

# Find all node processes
ps aux | grep node
```

### Check Service Status
```bash
# MongoDB status
docker ps | grep mongo

# Redis status
docker ps | grep redis

# Test MongoDB connection
mongosh --eval "db.adminCommand('ping')"

# Test Redis connection
redis-cli ping
```

### View Logs
```bash
# Frontend logs (in dev mode, shown in terminal)
# Backend logs (in dev mode, shown in terminal)
# Worker logs (in dev mode, shown in terminal)

# Docker logs
docker logs mongodb
docker logs redis
docker-compose logs backend
docker-compose logs worker
```

### Clean Up
```bash
# Remove node_modules
rm -rf node_modules

# Remove build files
rm -rf .next dist

# Remove lock files
rm package-lock.json

# Fresh install
npm install

# Clear npm cache
npm cache clean --force
```

---

## 🔍 Monitoring Commands

### System Resources
```bash
# Check disk space
df -h

# Check memory
free -h

# Check CPU
top

# Check Docker resources
docker stats
```

### Application Health
```bash
# Backend health check
curl http://localhost:5000/api/health

# Check all services
curl http://localhost:5000/api/health && \
  mongosh --eval "db.adminCommand('ping')" && \
  redis-cli ping && \
  echo "All services OK!"
```

---

## 📦 Package Management

### Update Dependencies
```bash
# Check outdated packages
npm outdated

# Update packages
npm update

# Update specific package
npm update <package-name>

# Install latest version
npm install <package-name>@latest
```

### Add New Dependencies
```bash
# Production dependency
npm install <package-name>

# Development dependency
npm install -D <package-name>

# Specific version
npm install <package-name>@version
```

---

## 🚀 Deployment Commands

### Vercel (Frontend)
```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Production deploy
vercel --prod
```

### Build for Production
```bash
# Build everything
npm run build

# Test production build locally
NODE_ENV=production npm start
NODE_ENV=production npm run start:worker
```

---

## 🔄 Git Commands (If Using Version Control)

```bash
# Initialize repo
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Add remote
git remote add origin <repo-url>

# Push
git push -u origin main

# Create .gitignore (already included)
# Make sure .env is in .gitignore!
```

---

## 🆘 Troubleshooting Commands

### Port Already in Use
```bash
# Find and kill process on port 3000
lsof -i :3000
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
docker ps | grep mongo

# Start MongoDB
docker start mongodb

# Check MongoDB logs
docker logs mongodb

# Test connection
mongosh mongodb://localhost:27017/content-generator
```

### Redis Connection Issues
```bash
# Check if Redis is running
docker ps | grep redis

# Start Redis
docker start redis

# Test connection
redis-cli ping

# Check Redis logs
docker logs redis
```

### Reset Everything
```bash
# Stop all Docker containers
docker stop $(docker ps -aq)

# Remove all containers
docker rm $(docker ps -aq)

# Remove volumes
docker volume prune

# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Restart services
docker-compose up -d
npm run dev
```

---

## 📱 Quick Reference

### Service URLs
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **MongoDB**: mongodb://localhost:27017
- **Redis**: redis://localhost:6379

### Default Ports
- Next.js: 3000
- Express: 5000
- MongoDB: 27017
- Redis: 6379

### Important Files
- Environment: `.env`
- Frontend config: `next.config.js`
- Backend entry: `server/index.ts`
- Worker entry: `server/worker/index.ts`
- Queue config: `server/config/queue.config.ts`

---

## 💡 Pro Tips

```bash
# Run multiple commands at once
npm run dev:server & npm run dev:worker & npm run dev:next

# Keep services running (Linux/Mac)
nohup npm run dev > app.log 2>&1 &

# Environment-specific commands
NODE_ENV=production npm start
NODE_ENV=development npm run dev

# Watch mode for development
npm run dev  # Already includes watch mode with nodemon

# Quick database reset
mongosh content-generator --eval "db.dropDatabase()"
```

---

## 📚 Resources

- Next.js Docs: https://nextjs.org/docs
- Express Docs: https://expressjs.com
- MongoDB Docs: https://docs.mongodb.com
- Redis Docs: https://redis.io/docs
- Bull Queue: https://github.com/OptimalBits/bull
- Google Gemini: https://ai.google.dev

---

Save this file for quick reference during development! 🚀
