const Course = require('../models/Course');

exports.listCourses = async (req,res) => {
  try{
    const courses = await Course.find().sort('name');
    res.json(courses);
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
}

exports.createCourse = async (req,res) => {
  try{
    const { code, name, description } = req.body;
    if(!code || !name) return res.status(400).json({ message: 'Code and name required' });
    let c = await Course.findOne({ code });
    if(c) return res.status(400).json({ message: 'Course code exists' });
    c = new Course({ code, name, description });
    await c.save();
    res.json(c);
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
}

exports.updateCourse = async (req,res) => {
  try{
    const c = await Course.findById(req.params.id);
    if(!c) return res.status(404).json({ message: 'Not found' });
    Object.assign(c, req.body);
    await c.save();
    res.json(c);
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
}

exports.deleteCourse = async (req,res) => {
  try{
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
}
