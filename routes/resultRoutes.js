const express = require('express');
const resultController = require('../controllers/resultController');

const router = express.Router();

// Result routes
router.post('/submit', resultController.submitQuiz);
router.get('/results/:quizCode', resultController.getQuizResults);
router.get('/export/:quizCode', resultController.exportResultsToExcel);
router.post('/email', resultController.emailResults);

module.exports = router;
