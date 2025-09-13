const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student','admin'], default: 'student' },
  blocked: { type: Boolean, default: false },
  phone: { type: String },
  dob: { type: Date },
  address: { type: String },
  avatar: { type: String }
},{ timestamps:true });
module.exports = mongoose.model('User', userSchema);
