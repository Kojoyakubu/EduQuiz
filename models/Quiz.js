const mongoose = require('mongoose');

// Question schema - questions within a quiz
const questionSchema = new mongoose.Schema({
  questionText: {
    type: String,
    required: true
  },
  options: [{
    type: String,
    required: true
  }],
  correctAnswer: {
    type: Number, // index of correct option (0-indexed)
    required: true
  }
});

// Quiz schema - teacher creates quizzes
const quizSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  duration: {
    type: Number, // in minutes
    required: true
  },
  questions: [questionSchema],
  quizCode: {
    type: String,
    unique: true,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  createdBy: {
    type: String,
    default: 'Teacher' // for future teacher identification
  }
});

module.exports = mongoose.model('Quiz', quizSchema);
