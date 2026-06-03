// Load environment variables
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

// Import routes
const quizRoutes = require('./routes/quizRoutes');
const resultRoutes = require('./routes/resultRoutes');

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/eduquiz', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('✓ MongoDB connected successfully');
})
.catch(err => {
  console.error('✗ MongoDB connection error:', err);
});

// API Routes
app.use('/api/quiz', quizRoutes);
app.use('/api/result', resultRoutes);

// Serve index page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Serve teacher dashboard
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'teacher', 'dashboard.html'));
});

// Serve create quiz page
app.get('/admin/create', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'teacher', 'create-quiz.html'));
});

// Serve results page
app.get('/admin/results/:quizCode', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'teacher', 'results.html'));
});

// Serve student quiz page
app.get('/quiz/:quizCode', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'student', 'quiz.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ message: 'Server error', error: err.message });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n✓ Server running on http://localhost:${PORT}`);
  console.log(`✓ Teacher Dashboard: http://localhost:${PORT}/admin`);
  console.log(`✓ Create Quiz: http://localhost:${PORT}/admin/create\n`);
});
