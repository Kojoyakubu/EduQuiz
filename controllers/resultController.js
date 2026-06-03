const Result = require('../models/Result');
const Quiz = require('../models/Quiz');
const { generateResultsExcel } = require('../utils/excel');
const { sendResultsEmail } = require('../utils/email');

// Submit quiz answers and auto-mark
exports.submitQuiz = async (req, res) => {
  try {
    const { studentName, className, quizCode, answers } = req.body;

    // Validate input
    if (!studentName || !className || !quizCode || !answers) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Get quiz to verify answers
    const quiz = await Quiz.findOne({ quizCode });
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    // Calculate score
    let score = 0;
    answers.forEach((answer, index) => {
      if (index < quiz.questions.length) {
        if (answer.selectedOption === quiz.questions[index].correctAnswer) {
          score++;
        }
      }
    });

    // Create result record
    const result = new Result({
      studentName,
      className,
      quizId: quiz._id,
      quizCode,
      score,
      totalQuestions: quiz.questions.length,
      answers
    });

    // Save to database
    const savedResult = await result.save();

    res.status(201).json({
      message: 'Quiz submitted successfully',
      result: {
        studentName: savedResult.studentName,
        score: savedResult.score,
        totalQuestions: savedResult.totalQuestions,
        percentage: ((savedResult.score / savedResult.totalQuestions) * 100).toFixed(2)
      }
    });
  } catch (error) {
    console.error('Error submitting quiz:', error);
    res.status(500).json({ message: 'Error submitting quiz', error: error.message });
  }
};

// Get all results for a quiz
exports.getQuizResults = async (req, res) => {
  try {
    const { quizCode } = req.params;

    const quiz = await Quiz.findOne({ quizCode });
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    const results = await Result.find({ quizCode }).sort({ submittedAt: -1 });

    res.json({
      quiz: {
        title: quiz.title,
        subject: quiz.subject
      },
      results
    });
  } catch (error) {
    console.error('Error fetching results:', error);
    res.status(500).json({ message: 'Error fetching results', error: error.message });
  }
};

// Export results to Excel
exports.exportResultsToExcel = async (req, res) => {
  try {
    const { quizCode } = req.params;

    const quiz = await Quiz.findOne({ quizCode });
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    const results = await Result.find({ quizCode });

    if (results.length === 0) {
      return res.status(400).json({ message: 'No results to export' });
    }

    // Generate Excel file
    const excelBuffer = await generateResultsExcel(quiz.title, results);

    // Send file
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename="${quiz.title.replace(/\s+/g, '_')}_results.xlsx"`);
    res.send(excelBuffer);
  } catch (error) {
    console.error('Error exporting results:', error);
    res.status(500).json({ message: 'Error exporting results', error: error.message });
  }
};

// Send results to email
exports.emailResults = async (req, res) => {
  try {
    const { quizCode, recipientEmail } = req.body;

    if (!quizCode || !recipientEmail) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const quiz = await Quiz.findOne({ quizCode });
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    const results = await Result.find({ quizCode });

    if (results.length === 0) {
      return res.status(400).json({ message: 'No results to send' });
    }

    // Generate Excel file
    const excelBuffer = await generateResultsExcel(quiz.title, results);

    // Send email
    const emailResult = await sendResultsEmail(recipientEmail, quiz.title, excelBuffer);

    if (emailResult.success) {
      res.json({ message: 'Email sent successfully' });
    } else {
      res.status(500).json({ message: 'Failed to send email', error: emailResult.message });
    }
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ message: 'Error sending email', error: error.message });
  }
};
