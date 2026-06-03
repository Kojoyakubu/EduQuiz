const ExcelJS = require('exceljs');
const path = require('path');

// Generate Excel file with quiz results
async function generateResultsExcel(quizTitle, results) {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Results');

  // Add title
  worksheet.mergeCells('A1:D1');
  worksheet.getCell('A1').value = `Quiz Results: ${quizTitle}`;
  worksheet.getCell('A1').font = { bold: true, size: 14 };
  worksheet.getCell('A1').alignment = { horizontal: 'center' };

  // Add headers
  const headers = ['Student Name', 'Class', 'Score', 'Submission Date'];
  worksheet.addRow(headers);
  
  // Format headers
  const headerRow = worksheet.getRow(2);
  headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
  headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF4472C4' } };
  headerRow.alignment = { horizontal: 'center' };

  // Add data rows
  results.forEach(result => {
    worksheet.addRow([
      result.studentName,
      result.className,
      result.score,
      new Date(result.submittedAt).toLocaleString()
    ]);
  });

  // Adjust column widths
  worksheet.columns = [
    { width: 20 },
    { width: 15 },
    { width: 10 },
    { width: 25 }
  ];

  // Add summary
  const summaryRow = results.length + 4;
  worksheet.getCell(`A${summaryRow}`).value = 'Summary:';
  worksheet.getCell(`A${summaryRow}`).font = { bold: true };
  
  const avgScore = (results.reduce((sum, r) => sum + r.score, 0) / results.length).toFixed(2);
  worksheet.getCell(`A${summaryRow + 1}`).value = `Total Submissions: ${results.length}`;
  worksheet.getCell(`A${summaryRow + 2}`).value = `Average Score: ${avgScore}`;

  // Return workbook buffer
  return await workbook.xlsx.writeBuffer();
}

module.exports = {
  generateResultsExcel
};
