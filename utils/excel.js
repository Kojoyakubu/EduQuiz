const ExcelJS = require('exceljs');

// Generate Excel file with quiz results
async function generateResultsExcel(quizTitle, results) {
  const workbook = new ExcelJS.Workbook();

  // Set workbook metadata
  workbook.creator = 'EduQuiz';
  workbook.created = new Date();

  const worksheet = workbook.addWorksheet('Quiz Results');

  // ── Title Row ──────────────────────────────────────────────────
  worksheet.mergeCells('A1:G1'); // Spans all 7 columns
  const titleCell = worksheet.getCell('A1');
  titleCell.value = `Quiz Results: ${quizTitle}`;
  titleCell.font = { bold: true, size: 14, color: { argb: 'FFFFFFFF' } };
  titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF4472C4' } };
  titleCell.alignment = { horizontal: 'center', vertical: 'middle' };
  worksheet.getRow(1).height = 30;

  // ── Generated Date Row ─────────────────────────────────────────
  worksheet.mergeCells('A2:G2'); // Spans all 7 columns
  const dateCell = worksheet.getCell('A2');
  dateCell.value = `Generated on: ${new Date().toLocaleString()}`;
  dateCell.font = { italic: true, size: 11, color: { argb: 'FF666666' } };
  dateCell.alignment = { horizontal: 'center' };

  // Blank separator row
  worksheet.addRow([]);

  // ── Header Row ─────────────────────────────────────────────────
  const headerRow = worksheet.addRow([
    '#',
    'Student Name',
    'Class',
    'Score',
    'Out of',
    'Percentage (%)',
    'Submission Date & Time'
  ]);

  // Style headers
  headerRow.eachCell(cell => {
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF4472C4' } };
    cell.alignment = { horizontal: 'center', vertical: 'middle' };
    cell.border = {
      top: { style: 'thin' },
      left: { style: 'thin' },
      bottom: { style: 'thin' },
      right: { style: 'thin' }
    };
  });
  headerRow.height = 20;

  // ── Data Rows ──────────────────────────────────────────────────
  results.forEach((result, index) => {
    const percentage = result.totalQuestions > 0
      ? ((result.score / result.totalQuestions) * 100).toFixed(1)
      : '0.0';

    const dataRow = worksheet.addRow([
      index + 1,
      result.studentName,
      result.className,
      result.score,
      result.totalQuestions,
      parseFloat(percentage),
      new Date(result.submittedAt).toLocaleString()
    ]);

    // Alternate row shading for readability
    const fillColor = index % 2 === 0 ? 'FFF5F7FA' : 'FFFFFFFF';
    dataRow.eachCell(cell => {
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: fillColor } };
      cell.border = {
        top: { style: 'thin', color: { argb: 'FFDDDDDD' } },
        left: { style: 'thin', color: { argb: 'FFDDDDDD' } },
        bottom: { style: 'thin', color: { argb: 'FFDDDDDD' } },
        right: { style: 'thin', color: { argb: 'FFDDDDDD' } }
      };
      cell.alignment = { vertical: 'middle' };
    });

    // Colour-code percentage cell based on performance
    const pctCell = dataRow.getCell(6);
    pctCell.alignment = { horizontal: 'center', vertical: 'middle' };
    if (parseFloat(percentage) >= 80) {
      pctCell.font = { bold: true, color: { argb: 'FF1E8449' } }; // Green
    } else if (parseFloat(percentage) >= 50) {
      pctCell.font = { bold: true, color: { argb: 'FFB7770D' } }; // Orange/amber
    } else {
      pctCell.font = { bold: true, color: { argb: 'FFC0392B' } }; // Red
    }
  });

  // ── Set Column Widths ──────────────────────────────────────────
  worksheet.columns = [
    { key: 'no',        width: 5  },
    { key: 'name',      width: 25 },
    { key: 'class',     width: 12 },
    { key: 'score',     width: 8  },
    { key: 'outof',     width: 8  },
    { key: 'pct',       width: 16 },
    { key: 'submitted', width: 25 }
  ];

  // ── Summary Section ────────────────────────────────────────────
  worksheet.addRow([]); // blank spacer before summary

  const totalSubmissions = results.length;
  const avgScore = totalSubmissions > 0
    ? (results.reduce((sum, r) => sum + r.score, 0) / totalSubmissions).toFixed(2)
    : 0;
  const avgPct = totalSubmissions > 0
    ? (results.reduce((sum, r) => sum + (r.score / r.totalQuestions) * 100, 0) / totalSubmissions).toFixed(1)
    : 0;
  const highestPct = totalSubmissions > 0
    ? Math.max(...results.map(r => (r.score / r.totalQuestions) * 100)).toFixed(1)
    : 0;
  const lowestPct = totalSubmissions > 0
    ? Math.min(...results.map(r => (r.score / r.totalQuestions) * 100)).toFixed(1)
    : 0;

  const summaryData = [
    ['Summary', ''],
    ['Total Submissions', totalSubmissions],
    ['Average Score',     avgScore],
    ['Average Percentage', `${avgPct}%`],
    ['Highest Score (%)', `${highestPct}%`],
    ['Lowest Score (%)',  `${lowestPct}%`]
  ];

  summaryData.forEach(([label, value], i) => {
    const row = worksheet.addRow([label, value]);
    if (i === 0) {
      // Style "Summary" header
      row.getCell(1).font = { bold: true, size: 12 };
    } else {
      row.getCell(1).font = { bold: true };
      row.getCell(2).font = { bold: false };
    }
  });

  // Return the workbook as a buffer for sending via HTTP
  return await workbook.xlsx.writeBuffer();
}

module.exports = {
  generateResultsExcel
};
