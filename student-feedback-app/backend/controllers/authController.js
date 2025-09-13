const { validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.signup = async (req,res) => {
  const errors = validationResult(req);
  if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { name, email, password } = req.body;
  try{
    let user = await User.findOne({ email });
    if(user) return res.status(400).json({ message: 'Email already registered' });
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    user = new User({ name, email, password: hashed });
    await user.save();
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  }catch(err){
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

exports.login = async (req,res) => {
  const { email, password } = req.body;
  try{
    const user = await User.findOne({ email });
    if(!user) return res.status(400).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password);
    if(!match) return res.status(400).json({ message: 'Invalid credentials' });
    if(user.blocked) return res.status(403).json({ message: 'Account blocked' });
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
    res.json({ token, user: { id:user._id, name:user.name, email:user.email, role:user.role } });
  }catch(err){
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

exports.getMe = async (req,res) => {
  try{
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
}

exports.updateProfile = async (req,res) => {
  try{
    const updates = {};
    const allowed = ['name','phone','dob','address','avatar'];
    allowed.forEach(k => { if(req.body[k] !== undefined) updates[k]=req.body[k]; });
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new:true }).select('-password');
    res.json(user);
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
}

exports.changePassword = async (req,res) => {
  try{
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id);
    const match = await bcrypt.compare(currentPassword, user.password);
    if(!match) return res.status(400).json({ message: 'Current password incorrect' });
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();
    res.json({ message: 'Password updated' });
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
}
