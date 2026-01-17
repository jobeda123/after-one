@echo off
echo 🚀 Starting Content Generator Application...

REM Check if .env exists
if not exist .env (
    echo ⚠️  .env file not found. Creating from .env.example...
    copy .env.example .env
    echo ✅ .env file created. Please edit it with your configuration.
    echo.
    echo Required configuration:
    echo   - MONGODB_URI: MongoDB connection string
    echo   - REDIS_HOST/PORT: Redis connection details
    echo   - GEMINI_API_KEY: Get from https://makersuite.google.com/app/apikey
    echo   - JWT_SECRET: Random secret string
    echo.
    pause
)

REM Check if node_modules exists
if not exist node_modules (
    echo 📦 Installing dependencies...
    call npm install
)

REM Check MongoDB and Redis
echo 🔍 Checking services...
echo ⚠️  Make sure MongoDB and Redis are running
echo    MongoDB: localhost:27017
echo    Redis: localhost:6379
echo.
echo To start with Docker:
echo    docker run -d -p 27017:27017 --name mongodb mongo:7
echo    docker run -d -p 6379:6379 --name redis redis:7-alpine
echo.

REM Start the application
echo ✅ Starting application...
echo.
echo Services will be available at:
echo   - Frontend: http://localhost:3000
echo   - Backend API: http://localhost:5000
echo.
echo Press Ctrl+C to stop all services
echo.

npm run dev
