const Quiz = require('../models/Quiz');
const Result = require('../models/Result');
const { v4: uuidv4 } = require('uuid');

// Create a new quiz
exports.createQuiz = async (req, res) => {
  try {
    const { title, subject, duration, questions } = req.body;

    // Validate input
    if (!title || !subject || !duration || !questions || questions.length === 0) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Generate unique quiz code
    const quizCode = uuidv4().substring(0, 8).toUpperCase();

    // Create quiz object
    const newQuiz = new Quiz({
      title,
      subject,
      duration,
      questions,
      quizCode
    });

    // Save to database
    const savedQuiz = await newQuiz.save();
    res.status(201).json({
      message: 'Quiz created successfully',
      quiz: savedQuiz,
      quizCode: quizCode
    });
  } catch (error) {
    console.error('Error creating quiz:', error);
    res.status(500).json({ message: 'Error creating quiz', error: error.message });
  }
};

// Get quiz by quizCode (for students)
exports.getQuizByCode = async (req, res) => {
  try {
    const { quizCode } = req.params;

    const quiz = await Quiz.findOne({ quizCode });

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    // Don't send correct answers to student
    const quizForStudent = {
      _id: quiz._id,
      title: quiz.title,
      subject: quiz.subject,
      duration: quiz.duration,
      quizCode: quiz.quizCode,
      questions: quiz.questions.map(q => ({
        questionText: q.questionText,
        options: q.options
      }))
    };

    res.json(quizForStudent);
  } catch (error) {
    console.error('Error fetching quiz:', error);
    res.status(500).json({ message: 'Error fetching quiz', error: error.message });
  }
};

// Get all quizzes (for teacher dashboard)
exports.getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find().select('title subject quizCode createdAt');
    res.json(quizzes);
  } catch (error) {
    console.error('Error fetching quizzes:', error);
    res.status(500).json({ message: 'Error fetching quizzes', error: error.message });
  }
};

// Get quiz details by ID (for teacher dashboard)
exports.getQuizById = async (req, res) => {
  try {
    const { quizId } = req.params;
    const quiz = await Quiz.findById(quizId);

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    res.json(quiz);
  } catch (error) {
    console.error('Error fetching quiz:', error);
    res.status(500).json({ message: 'Error fetching quiz', error: error.message });
  }
};
