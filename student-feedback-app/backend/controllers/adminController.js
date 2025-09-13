const User = require('../models/User');
const Feedback = require('../models/Feedback');
const exportFeedbackToCSV = require('../utils/csvExport');

exports.dashboard = async (req,res) => {
  try{
    const totalFeedback = await Feedback.countDocuments();
    const totalStudents = await User.countDocuments({ role: 'student' });
    const ratings = await Feedback.aggregate([
      { $group: { _id: '$course', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
      { $lookup: { from: 'courses', localField: '_id', foreignField: '_id', as: 'course' } },
      { $unwind: '$course' },
      { $project: { courseName: '$course.name', avgRating: 1, count: 1 } }
    ]);
    res.json({ totalFeedback, totalStudents, ratings });
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
}

exports.listStudents = async (req,res) => {
  try{
    const students = await User.find({ role: 'student' }).select('-password');
    res.json(students);
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
}

exports.toggleBlockStudent = async (req,res) => {
  try{
    const u = await User.findById(req.params.id);
    if(!u) return res.status(404).json({ message: 'User not found' });
    u.blocked = !u.blocked;
    await u.save();
    res.json({ id: u._id, blocked: u.blocked });
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
}

exports.deleteStudent = async (req,res) => {
  try{
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
}

exports.exportFeedback = async (req,res) => {
  try{
    const { course, rating, student } = req.query;
    const filter = {};
    if(course) filter.course = course;
    if(rating) filter.rating = Number(rating);
    if(student) filter.student = student;
    const feedbacks = await Feedback.find(filter).populate('student', 'name email').populate('course', 'name code');
    const csv = exportFeedbackToCSV(feedbacks);
    res.header('Content-Type', 'text/csv');
    res.attachment('feedbacks.csv');
    return res.send(csv);
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
}
