# EduQuiz - School Quiz Platform

A simple, mobile-friendly web-based quiz platform for schools. Teachers create quizzes, students take them, and results are automatically marked and stored.

## 🎯 Features

### For Teachers
- ✅ Create quizzes with multiple questions
- ✅ Generate unique quiz codes for sharing
- ✅ View all student submissions and scores
- ✅ Export results to Excel
- ✅ Email results to themselves
- ✅ Dashboard with statistics

### For Students
- ✅ Access quizzes via quiz code (no login needed)
- ✅ Enter name and class
- ✅ Answer multiple-choice questions
- ✅ Submit and see score immediately
- ✅ Question timer with countdown
- ✅ Mobile responsive interface

### System Features
- ✅ Automatic marking and scoring
- ✅ Real-time student feedback
- ✅ Results stored in MongoDB
- ✅ Excel file generation
- ✅ Email delivery with attachments
- ✅ RESTful API structure
- ✅ Responsive design for mobile/tablet/desktop

## 📋 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js with Express.js
- **Database**: MongoDB
- **Features**: ExcelJS, Nodemailer, UUID

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or cloud)
- Gmail account (for email feature)

### Installation

1. **Clone or extract the project**
```bash
cd EduQuiz
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
Edit `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/eduquiz
PORT=5000
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
EMAIL_FROM=EduQuiz Support
FRONTEND_URL=http://localhost:5000
```

4. **Ensure MongoDB is running**
```bash
# If using local MongoDB
mongod
```

5. **Start the server**
```bash
npm start
# For development with auto-reload:
npm run dev
```

6. **Open in browser**
```
http://localhost:5000
```

## 📖 Usage Guide

### For Teachers

#### Creating a Quiz
1. Click "Create Quiz" from the dashboard
2. Enter quiz title, subject, and duration
3. Add questions with multiple options
4. Click the radio button to mark the correct answer
5. Click "Save & Create Quiz"
6. Copy the quiz code to share with students

#### Viewing Results
1. Go to "Dashboard"
2. Click "View Results" on any quiz
3. See statistics and student submissions
4. Use search to find specific students
5. Click "Export to Excel" to download results
6. Click "Email Results" to send to your email

#### Sharing Quizzes
- Copy the quiz code from the dashboard
- Share the code and the link:
  `http://your-server/quiz/QUIZCODE`
- Or use the home page for students to enter the code

### For Students

#### Taking a Quiz
1. Go to home page and enter quiz code, OR visit `/quiz/QUIZCODE`
2. Enter your full name and class
3. Click "Start Quiz"
4. Answer each question by selecting an option
5. Use navigation buttons to move between questions
6. On the last question, click "Submit Quiz"
7. See your score and percentage immediately

#### Tips
- Read questions carefully
- You can navigate between questions before submitting
- Timer counts down during the quiz
- After submission, you cannot change answers

## 🛠️ Project Structure

```
EduQuiz/
├── public/
│   ├── css/
│   │   └── style.css              # Global styles
│   ├── js/                         # Shared JavaScript utilities
│   ├── index.html                  # Home page
│   ├── student/
│   │   └── quiz.html               # Student quiz page
│   └── teacher/
│       ├── dashboard.html          # Teacher dashboard
│       ├── create-quiz.html        # Quiz creation page
│       └── results.html            # Results/management page
│
├── routes/
│   ├── quizRoutes.js               # Quiz endpoints
│   └── resultRoutes.js             # Result endpoints
│
├── models/
│   ├── Quiz.js                     # Quiz schema
│   └── Result.js                   # Result schema
│
├── controllers/
│   ├── quizController.js           # Quiz logic
│   └── resultController.js         # Result logic
│
├── utils/
│   ├── excel.js                    # Excel generation
│   └── email.js                    # Email sending
│
├── server.js                       # Main server file
├── package.json                    # Dependencies
├── .env                            # Environment variables
└── README.md                       # This file
```

## 🔌 API Endpoints

### Quiz Routes
- `POST /api/quiz/quizzes` - Create new quiz
- `GET /api/quiz/quizzes` - Get all quizzes (teacher)
- `GET /api/quiz/quizzes/:quizId` - Get quiz by ID
- `GET /api/quiz/quiz/:quizCode` - Get quiz by code (student)

### Result Routes
- `POST /api/result/submit` - Submit quiz answers
- `GET /api/result/results/:quizCode` - Get quiz results
- `GET /api/result/export/:quizCode` - Export results to Excel
- `POST /api/result/email` - Send results via email

## 📧 Email Configuration

To enable email feature:

1. **Gmail with 2FA**:
   - Go to https://myaccount.google.com/apppasswords
   - Generate an "App Password" for Mail
   - Use that password in `.env` as `EMAIL_PASSWORD`

2. **Gmail without 2FA**:
   - Use your regular Gmail password
   - May need to enable "Less secure app access"

3. **Other Email Providers**:
   - Edit `utils/email.js`
   - Update SMTP configuration

Example Gmail setup:
```
EMAIL_USER=yourname@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
EMAIL_FROM=EduQuiz
```

## 🗄️ Database

### Quiz Schema
```javascript
{
  title: String,
  subject: String,
  duration: Number,        // in minutes
  quizCode: String,        // unique
  questions: [{
    questionText: String,
    options: [String],
    correctAnswer: Number  // 0-indexed
  }],
  createdAt: Date,
  createdBy: String
}
```

### Result Schema
```javascript
{
  studentName: String,
  className: String,
  quizId: ObjectId,
  quizCode: String,
  score: Number,
  totalQuestions: Number,
  submittedAt: Date,
  answers: [{
    questionIndex: Number,
    selectedOption: Number
  }]
}
```

## 🎨 Customization

### Colors
Edit `public/css/style.css` CSS variables:
```css
:root {
  --primary: #4472C4;      /* Main color */
  --secondary: #70AD47;    /* Secondary */
  --danger: #E74C3C;       /* Error/delete */
  --warning: #F39C12;      /* Warning/timer */
}
```

### Text & Branding
- Change "EduQuiz" in HTML files
- Update email templates in `utils/email.js`
- Modify headers and footers

### Duration Limits
- Quiz duration: Change max in create-quiz.html
- Session timeout: Adjust in resultController.js

## 🔒 Security Notes

- Students cannot access correct answers before submission
- Results cannot be changed after submission
- Quiz code is unique UUID-based
- localStorage prevents duplicate submissions
- Validate all inputs on client and server

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongo

# If not installed, download from mongodb.com
# Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas
```

### Port Already in Use
```bash
# Change PORT in .env file
PORT=3000  # or another port
```

### Email Not Sending
- Check `.env` credentials
- Verify Gmail app password if using 2FA
- Check email address format
- See browser console for errors

### Quiz Code Not Working
- Ensure code is uppercase
- Check MongoDB has the quiz
- Verify quiz status: `db.quizzes.find()`

## 📱 Mobile Responsiveness

The platform is fully responsive:
- Mobile (320px+)
- Tablet (768px+)
- Desktop (1200px+)

All pages adapt layout and font sizes automatically.

## ⚡ Performance Tips

1. **Limit quiz size**: Keep quizzes under 50 questions
2. **Optimize images**: Use compressed formats
3. **Database indexes**: MongoDB auto-indexes most queries
4. **Caching**: Add caching for quiz list
5. **Load testing**: Test with multiple concurrent students

## 🚀 Deployment

### Heroku
1. Create Heroku account
2. Install Heroku CLI
3. `heroku login` and `heroku create`
4. Add MongoDB Atlas URI to Heroku config
5. `git push heroku main`

### Others (AWS, Azure, DigitalOcean)
1. Install Node.js on server
2. Clone repository
3. Install dependencies
4. Set environment variables
5. Use PM2 for process management

## 📝 Example Test Data

See `sample-data.js` for creating test quizzes and results.

Run:
```bash
node sample-data.js
```

## 🤝 Contributing

Feel free to:
- Report bugs
- Suggest features
- Submit improvements
- Create pull requests

## 📄 License

MIT License - Feel free to use commercially

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review browser console errors
3. Check MongoDB connection
4. Verify .env configuration

## 🎓 Educational Use

This platform is designed for:
- School quizzes
- Assessment testing
- Student evaluation
- Learning management

Perfect for:
- JHS and SHS students
- Quick formative assessments
- Class tests
- Revision quizzes

---

**Happy Teaching & Learning! 📚✨**
