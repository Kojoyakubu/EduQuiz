const express = require('express');
const quizController = require('../controllers/quizController');

const router = express.Router();

// Quiz routes
router.post('/quizzes', quizController.createQuiz);
router.get('/quizzes', quizController.getAllQuizzes);
router.get('/quizzes/:quizId', quizController.getQuizById);
router.get('/quiz/:quizCode', quizController.getQuizByCode);

module.exports = router;
