#!/bin/bash
# Cricket Academy Management System - Setup Script
# This script helps with initial project setup

echo "🏏 Cricket Academy Management System - Setup Script"
echo "===================================================="
echo ""

# Check Node.js
echo "📋 Checking Prerequisites..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js v16+"
    exit 1
fi
echo "✅ Node.js $(node --version)"

if ! command -v npm &> /dev/null; then
    echo "❌ npm not found."
    exit 1
fi
echo "✅ npm $(npm --version)"

# Check MySQL
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL not found. Please install MySQL"
    exit 1
fi
echo "✅ MySQL $(mysql --version)"

echo ""
echo "🔧 Installing Dependencies..."
echo ""

# Backend Setup
echo "📦 Setting up Backend..."
cd server
if [ -f ".env" ]; then
    echo "⚠️  .env already exists, skipping copy"
else
    cp .env.example .env
    echo "✅ .env created. Please edit it with your MySQL credentials"
fi

npm install
echo "✅ Backend dependencies installed"

cd ..

# Frontend Setup
echo "📦 Setting up Frontend..."
cd client
if [ -f ".env" ]; then
    echo "⚠️  .env already exists, skipping copy"
else
    cp .env.example .env
    echo "✅ .env created"
fi

npm install
echo "✅ Frontend dependencies installed"

cd ..

echo ""
echo "✅ Setup Complete!"
echo ""
echo "📝 Next Steps:"
echo "1. Edit server/.env with your MySQL credentials"
echo "2. Run: mysql -u root -p cricket_academy < DATABASE_SCHEMA.sql"
echo "3. Start backend: cd server && npm run dev"
echo "4. Start frontend: cd client && npm run dev (in another terminal)"
echo ""
echo "🌐 Open http://localhost:3000 in your browser"
