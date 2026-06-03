/**
 * Sample Data Script
 * This script populates the database with sample quizzes for testing
 * Run: node sample-data.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Quiz = require('./models/Quiz');
const Result = require('./models/Result');
const { v4: uuidv4 } = require('uuid');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/eduquiz', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✓ MongoDB connected'))
.catch(err => {
  console.error('✗ MongoDB connection error:', err);
  process.exit(1);
});

// Sample quiz data
const sampleQuizzes = [
  {
    title: 'English Language - Chapter 3',
    subject: 'English',
    duration: 30,
    questions: [
      {
        questionText: 'Which of the following is a noun?',
        options: ['Run', 'Beautiful', 'Slowly', 'Book'],
        correctAnswer: 3
      },
      {
        questionText: 'What is the past tense of "go"?',
        options: ['Goes', 'Going', 'Went', 'Gone'],
        correctAnswer: 2
      },
      {
        questionText: 'Identify the verb in: "She quickly wrote the letter"',
        options: ['She', 'Quickly', 'Wrote', 'Letter'],
        correctAnswer: 2
      },
      {
        questionText: 'Which sentence is grammatically correct?',
        options: [
          'She go to school',
          'She goes to school',
          'She are going to school',
          'She going to school'
        ],
        correctAnswer: 1
      }
    ]
  },
  {
    title: 'Mathematics - Basic Algebra',
    subject: 'Mathematics',
    duration: 45,
    questions: [
      {
        questionText: 'Solve: 2x + 5 = 13',
        options: ['x = 2', 'x = 4', 'x = 6', 'x = 8'],
        correctAnswer: 1
      },
      {
        questionText: 'What is 15% of 200?',
        options: ['20', '25', '30', '35'],
        correctAnswer: 2
      },
      {
        questionText: 'Expand: (a + b)²',
        options: ['a² + b²', 'a² + 2ab + b²', 'a² - 2ab + b²', 'a + b'],
        correctAnswer: 1
      },
      {
        questionText: 'Find the value: 3⁴',
        options: ['12', '27', '81', '64'],
        correctAnswer: 2
      },
      {
        questionText: 'What is the square root of 144?',
        options: ['10', '11', '12', '13'],
        correctAnswer: 2
      }
    ]
  },
  {
    title: 'Science - Human Body Systems',
    subject: 'Science',
    duration: 40,
    questions: [
      {
        questionText: 'How many bones are in the adult human body?',
        options: ['186', '206', '226', '246'],
        correctAnswer: 1
      },
      {
        questionText: 'What is the primary function of the lungs?',
        options: [
          'Pump blood',
          'Digest food',
          'Exchange gases',
          'Filter waste'
        ],
        correctAnswer: 2
      },
      {
        questionText: 'Which organ produces insulin?',
        options: ['Liver', 'Pancreas', 'Kidney', 'Stomach'],
        correctAnswer: 1
      },
      {
        questionText: 'What is the largest organ in the human body?',
        options: ['Heart', 'Brain', 'Liver', 'Skin'],
        correctAnswer: 3
      }
    ]
  },
  {
    title: 'Social Studies - Ghana',
    subject: 'Social Studies',
    duration: 35,
    questions: [
      {
        questionText: 'What is the capital of Ghana?',
        options: ['Kumasi', 'Accra', 'Tema', 'Sekondi'],
        correctAnswer: 1
      },
      {
        questionText: 'In which year did Ghana gain independence?',
        options: ['1954', '1956', '1958', '1960'],
        correctAnswer: 1
      },
      {
        questionText: 'What is the official language of Ghana?',
        options: ['Twi', 'Ga', 'English', 'Ewe'],
        correctAnswer: 2
      },
      {
        questionText: 'How many regions does Ghana have?',
        options: ['10', '13', '16', '19'],
        correctAnswer: 2
      }
    ]
  }
];

// Sample student results (for one of the quizzes)
const studentNames = [
  'Kwame Asante', 'Ama Boateng', 'Yaw Mensah', 'Abena Osei', 'Kofi Agyeman',
  'Akosua Poku', 'Effah Kwadwo', 'Nana Ama', 'Samuel Owusu', 'Grace Adjei'
];

const classNames = ['JHS 1', 'JHS 2', 'JHS 3'];

// Function to generate random answers
function generateRandomAnswers(totalQuestions) {
  const answers = [];
  for (let i = 0; i < totalQuestions; i++) {
    answers.push({
      questionIndex: i,
      selectedOption: Math.floor(Math.random() * 4)
    });
  }
  return answers;
}

// Function to calculate score
function calculateScore(quiz, answers) {
  let score = 0;
  answers.forEach((answer, index) => {
    if (quiz.questions[index].correctAnswer === answer.selectedOption) {
      score++;
    }
  });
  return score;
}

// Main function to populate database
async function populateDatabase() {
  try {
    console.log('\n🔄 Clearing existing data...');
    await Quiz.deleteMany({});
    await Result.deleteMany({});

    console.log('✓ Creating sample quizzes...\n');

    // Create quizzes
    for (const quizData of sampleQuizzes) {
      const quizCode = uuidv4().substring(0, 8).toUpperCase();

      const quiz = new Quiz({
        ...quizData,
        quizCode
      });

      const savedQuiz = await quiz.save();
      console.log(`✓ Created: "${quiz.title}" (Code: ${quizCode})`);

      // Generate sample results for first two quizzes
      if (sampleQuizzes.indexOf(quizData) < 2) {
        console.log(`  📊 Generating sample results...`);

        for (let i = 0; i < 10; i++) {
          const answers = generateRandomAnswers(quiz.questions.length);
          const score = calculateScore(quiz, answers);

          const result = new Result({
            studentName: studentNames[i],
            className: classNames[Math.floor(Math.random() * classNames.length)],
            quizId: savedQuiz._id,
            quizCode,
            score,
            totalQuestions: quiz.questions.length,
            answers,
            submittedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000)
          });

          await result.save();
        }
        console.log(`  ✓ Created 10 sample results\n`);
      }
    }

    console.log('✓ Database populated successfully!\n');
    console.log('📋 Quiz Codes for Testing:');
    const quizzes = await Quiz.find().select('title quizCode');
    quizzes.forEach((q, i) => {
      console.log(`  ${i + 1}. ${q.title}: ${q.quizCode}`);
    });
    console.log('\n🎯 Usage:');
    console.log('  Student: Visit http://localhost:5000/quiz/QUIZCODE');
    console.log('  Teacher: Visit http://localhost:5000/admin\n');

    process.exit(0);
  } catch (error) {
    console.error('✗ Error populating database:', error);
    process.exit(1);
  }
}

// Run the script
populateDatabase();
