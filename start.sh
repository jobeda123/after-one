#!/bin/bash

# Startup script for Content Generator Application
echo "🚀 Starting Content Generator Application..."

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Creating from .env.example..."
    cp .env.example .env
    echo "✅ .env file created. Please edit it with your configuration."
    echo ""
    echo "Required configuration:"
    echo "  - MONGODB_URI: MongoDB connection string"
    echo "  - REDIS_HOST/PORT: Redis connection details"
    echo "  - GEMINI_API_KEY: Get from https://makersuite.google.com/app/apikey"
    echo "  - JWT_SECRET: Random secret string"
    echo ""
    read -p "Press Enter after configuring .env file..."
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Check if MongoDB is running
echo "🔍 Checking MongoDB..."
if ! nc -z localhost 27017 2>/dev/null; then
    echo "⚠️  MongoDB not detected on localhost:27017"
    echo "Starting MongoDB with Docker..."
    docker run -d -p 27017:27017 --name content-generator-mongodb mongo:7 2>/dev/null || echo "MongoDB container already exists or Docker not available"
fi

# Check if Redis is running
echo "🔍 Checking Redis..."
if ! nc -z localhost 6379 2>/dev/null; then
    echo "⚠️  Redis not detected on localhost:6379"
    echo "Starting Redis with Docker..."
    docker run -d -p 6379:6379 --name content-generator-redis redis:7-alpine 2>/dev/null || echo "Redis container already exists or Docker not available"
fi

# Wait a moment for services to start
sleep 2

# Start the application
echo ""
echo "✅ All checks complete!"
echo "🎉 Starting application..."
echo ""
echo "Services will be available at:"
echo "  - Frontend: http://localhost:3000"
echo "  - Backend API: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

npm run dev
