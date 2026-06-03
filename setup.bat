@echo off
REM Quick Start Script for EduQuiz (Windows)
REM This script automates the setup process

echo.
echo ====================================================
echo          EduQuiz - Quick Start Setup
echo ====================================================
echo.

REM Check if Node.js is installed
where /q node
if errorlevel 1 (
    echo Error: Node.js is not installed
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js version:
node -v
echo ✓ NPM version:
npm -v
echo.

REM Check MongoDB
echo Checking MongoDB installation...
where /q mongosh
if errorlevel 1 (
    where /q mongo
    if errorlevel 1 (
        echo Warning: MongoDB tools not found (but server may still work)
    ) else (
        echo ✓ MongoDB tools found
    )
) else (
    echo ✓ MongoDB tools found
)
echo.

REM Install dependencies
echo Installing dependencies...
call npm install

if errorlevel 1 (
    echo Error: Failed to install dependencies
    pause
    exit /b 1
)

echo ✓ Dependencies installed successfully
echo.

REM Create .env if it doesn't exist
if not exist .env (
    echo Creating .env file...
    (
        echo # MongoDB Connection
        echo MONGODB_URI=mongodb://localhost:27017/eduquiz
        echo.
        echo # Server Port
        echo PORT=5000
        echo.
        echo # Email Configuration (Gmail example^)
        echo EMAIL_USER=your-email@gmail.com
        echo EMAIL_PASSWORD=your-app-password
        echo.
        echo # Email from name
        echo EMAIL_FROM=EduQuiz Support
        echo.
        echo # Frontend URL (for CORS^)
        echo FRONTEND_URL=http://localhost:5000
    ) > .env
    echo ✓ Created .env file
    echo Warning: Please update .env with your configuration
) else (
    echo ✓ .env file already exists
)
echo.

REM Show next steps
echo.
echo ====================================================
echo           Setup Complete! ✓
echo ====================================================
echo.
echo Next Steps:
echo.
echo 1. Edit .env file with your settings:
echo    - MongoDB URI (or leave default for local^)
echo    - Email credentials (optional, for email feature^)
echo.
echo 2. Ensure MongoDB is running:
echo    - Local: Start MongoDB service
echo    - Cloud: Use MongoDB Atlas
echo.
echo 3. Start the server:
echo    npm start        (Production^)
echo    npm run dev      (Development with auto-reload^)
echo.
echo 4. Open in browser:
echo    http://localhost:5000
echo.
echo 5. (Optional^) Load sample data:
echo    node sample-data.js
echo.
echo Documentation: See README.md
echo.
pause
