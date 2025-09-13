const Feedback = require('../models/Feedback');
const Course = require('../models/Course');

exports.createFeedback = async (req,res) => {
  try{
    const { courseId, rating, message } = req.body;
    if(!courseId) return res.status(400).json({ message: 'Course required' });
    const course = await Course.findById(courseId);
    if(!course) return res.status(400).json({ message: 'Invalid course' });
    if(!(Number.isInteger(Number(rating)) && rating>=1 && rating<=5)) return res.status(400).json({ message: 'Rating must be 1-5' });
    const fb = new Feedback({ student: req.user._id, course: course._id, rating, message });
    await fb.save();
    res.json(fb);
  }catch(err){
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

exports.getMyFeedback = async (req,res) => {
  try{
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page-1)*limit;
    const total = await Feedback.countDocuments({ student: req.user._id });
    const feedbacks = await Feedback.find({ student: req.user._id }).populate('course').sort({ createdAt:-1 }).skip(skip).limit(limit);
    res.json({ total, page, limit, feedbacks });
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
}

exports.updateFeedback = async (req,res) => {
  try{
    const fb = await Feedback.findById(req.params.id);
    if(!fb) return res.status(404).json({ message: 'Not found' });
    if(!fb.student.equals(req.user._id)) return res.status(403).json({ message: 'Not allowed' });
    const { rating, message } = req.body;
    if(rating !== undefined){
      if(!(Number.isInteger(Number(rating)) && rating>=1 && rating<=5)) return res.status(400).json({ message: 'Rating must be 1-5' });
      fb.rating = rating;
    }
    if(message !== undefined) fb.message = message;
    await fb.save();
    res.json(fb);
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
}

exports.deleteFeedback = async (req,res) => {
  try{
    const fb = await Feedback.findById(req.params.id);
    if(!fb) return res.status(404).json({ message: 'Not found' });
    if(!fb.student.equals(req.user._id)) return res.status(403).json({ message: 'Not allowed' });
    await fb.remove();
    res.json({ message: 'Deleted' });
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
}
