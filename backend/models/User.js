const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  age: { type: Number },
  verified: { type: Boolean, default: false },
  otp: { type: String },
  otpExpiry: { type: Date },
});
module.exports = mongoose.model('User', userSchema);
