const mongoose = require('mongoose');

// Result schema - stores student quiz submissions and scores
const resultSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true
  },
  className: {
    type: String,
    required: true
  },
  quizId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Quiz',
    required: true
  },
  quizCode: {
    type: String,
    required: true
  },
  score: {
    type: Number,
    required: true
  },
  totalQuestions: {
    type: Number,
    required: true
  },
  submittedAt: {
    type: Date,
    default: Date.now
  },
  answers: [{
    questionIndex: Number,
    selectedOption: Number
  }]
});

module.exports = mongoose.model('Result', resultSchema);
