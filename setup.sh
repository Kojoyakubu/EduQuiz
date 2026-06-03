#!/bin/bash
# Quick Start Script for EduQuiz
# This script automates the setup process

echo "╔════════════════════════════════════════════════╗"
echo "║         EduQuiz - Quick Start Setup            ║"
echo "╚════════════════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "📥 Download from: https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js version: $(node -v)"
echo "✓ NPM version: $(npm -v)"
echo ""

# Check if MongoDB is accessible
echo "🔍 Checking MongoDB connection..."
if command -v mongosh &> /dev/null; then
    echo "✓ MongoDB tools found"
elif command -v mongo &> /dev/null; then
    echo "✓ MongoDB tools found"
else
    echo "⚠️  MongoDB tools not in PATH (but server may still work)"
fi
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✓ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi
echo ""

# Create .env if it doesn't exist
if [ ! -f .env ]; then
    echo "⚙️  Creating .env file..."
    cat > .env << EOF
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/eduquiz

# Server Port
PORT=5000

# Email Configuration (Gmail example)
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# Email from name
EMAIL_FROM=EduQuiz Support

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5000
EOF
    echo "✓ Created .env file"
    echo "⚠️  Please update .env with your configuration"
else
    echo "✓ .env file already exists"
fi
echo ""

# Show next steps
echo "╔════════════════════════════════════════════════╗"
echo "║            Setup Complete! ✓                   ║"
echo "╚════════════════════════════════════════════════╝"
echo ""
echo "📋 Next Steps:"
echo ""
echo "1️⃣  Edit .env file with your settings:"
echo "   - MongoDB URI (or leave default for local)"
echo "   - Email credentials (optional, for email feature)"
echo ""
echo "2️⃣  Ensure MongoDB is running:"
echo "   - Local: mongod"
echo "   - Cloud: Use MongoDB Atlas"
echo ""
echo "3️⃣  Start the server:"
echo "   npm start        # Production"
echo "   npm run dev      # Development (with auto-reload)"
echo ""
echo "4️⃣  Open in browser:"
echo "   http://localhost:5000"
echo ""
echo "5️⃣  (Optional) Load sample data:"
echo "   node sample-data.js"
echo ""
echo "📚 Documentation: See README.md"
echo ""
