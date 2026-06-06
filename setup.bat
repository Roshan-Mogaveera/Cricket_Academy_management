@echo off
REM Cricket Academy Management System - Setup Script for Windows

echo.
echo ============================================================
echo 🏏 Cricket Academy Management System - Setup Script
echo ============================================================
echo.

REM Check Node.js
echo 📋 Checking Prerequisites...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js not found. Please install Node.js v16+
    exit /b 1
)
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js %NODE_VERSION%

where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm not found.
    exit /b 1
)
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo ✅ npm %NPM_VERSION%

where mysql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  MySQL not in PATH. Make sure MySQL server is running.
) else (
    echo ✅ MySQL found in PATH
)

echo.
echo 🔧 Installing Dependencies...
echo.

REM Backend Setup
echo 📦 Setting up Backend...
cd server
if exist ".env" (
    echo ⚠️  .env already exists, skipping copy
) else (
    copy .env.example .env >nul
    echo ✅ .env created. Please edit it with your MySQL credentials
)

call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install backend dependencies
    cd ..
    exit /b 1
)
echo ✅ Backend dependencies installed

cd ..

REM Frontend Setup
echo 📦 Setting up Frontend...
cd client
if exist ".env" (
    echo ⚠️  .env already exists, skipping copy
) else (
    copy .env.example .env >nul
    echo ✅ .env created
)

call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install frontend dependencies
    cd ..
    exit /b 1
)
echo ✅ Frontend dependencies installed

cd ..

echo.
echo ✅ Setup Complete!
echo.
echo 📝 Next Steps:
echo 1. Edit server\.env with your MySQL credentials
echo 2. Run: mysql -u root -p cricket_academy ^< DATABASE_SCHEMA.sql
echo 3. Start backend: cd server ^&^& npm run dev
echo 4. Start frontend: cd client ^&^& npm run dev (in another terminal)
echo.
echo 🌐 Open http://localhost:3000 in your browser
echo.
pause
