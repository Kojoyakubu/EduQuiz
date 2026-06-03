const nodemailer = require('nodemailer');

// Create transporter using Gmail (requires App Password)
function createTransporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });
}

// Send results email with Excel attachment
async function sendResultsEmail(toEmail, quizTitle, excelBuffer) {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `"${process.env.EMAIL_FROM}" <${process.env.EMAIL_USER}>`,
      to: toEmail,
      subject: `Quiz Results - ${quizTitle}`,
      html: `
        <h2>Quiz Results for ${quizTitle}</h2>
        <p>Dear Teacher,</p>
        <p>Please find attached the results spreadsheet for the quiz.</p>
        <p>Best regards,<br>EduQuiz System</p>
      `,
      attachments: [{
        filename: `${quizTitle.replace(/\s+/g, '_')}_results.xlsx`,
        content: excelBuffer
      }]
    };

    const info = await transporter.sendMail(mailOptions);
    return { success: true, message: 'Email sent successfully', info };
  } catch (error) {
    console.error('Email sending error:', error);
    return { success: false, message: 'Failed to send email', error: error.message };
  }
}

module.exports = {
  sendResultsEmail
};
