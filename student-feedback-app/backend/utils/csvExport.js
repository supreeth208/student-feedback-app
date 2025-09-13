const { parse } = require('json2csv');

function exportFeedbackToCSV(feedbacks){
  const rows = feedbacks.map(f => ({
    id: f._id,
    studentName: f.student?.name || '',
    studentEmail: f.student?.email || '',
    courseName: f.course?.name || '',
    courseCode: f.course?.code || '',
    rating: f.rating,
    message: f.message || '',
    createdAt: f.createdAt
  }));
  return parse(rows);
}
module.exports = exportFeedbackToCSV;
