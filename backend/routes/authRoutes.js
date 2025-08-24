const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const validator = require('validator');
const User = require('../models/User');
const router = express.Router();
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

router.post('/send-otp', async (req, res) => {
    const { email } = req.body;
  
    try {
      if (!validator.isEmail(email)) {
        return res.status(400).json({ message: 'Invalid email format' });
      }
  
      let user = await User.findOne({ email });
      if (user && user.verified) {
        return res.status(400).json({ message: 'Email already registered' });
      }
  
      const otp = generateOTP();
      const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
  
      if (user) {
        user.otp = otp;
        user.otpExpiry = otpExpiry;
        await user.save();
      } else {
        user = new User({ email, otp, otpExpiry });
        await user.save();
      }
  
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Your OTP for FunLearn Signup',
        text: `Your OTP is: ${otp}`,
      };
  
      await transporter.sendMail(mailOptions);
      res.status(200).json({ message: 'OTP sent successfully' });
    } catch (error) {
      console.error("❌ OTP Send Error:", error);
      res.status(500).json({ message: 'Failed to send OTP' });
    }
  });

  router.post('/verify-otp', async (req, res) => {
    const { email, otp, name, password, age } = req.body;
  
    try {
      if (!name || !email || !password || !age || !otp) {
        return res.status(400).json({ message: 'All fields are required' });
      }
  
      if (!validator.isEmail(email)) {
        return res.status(400).json({ message: 'Invalid email format' });
      }
  
      if (password.length < 8) {
        return res.status(400).json({ message: 'Password must be at least 8 characters long' });
      }
  
      // Find user and verify OTP
      const user = await User.findOne({ email, otp, otpExpiry: { $gt: new Date() } });
      if (!user) {
        return res.status(400).json({ message: 'Invalid or expired OTP' });
      }
  
      const hashedPassword = await bcrypt.hash(password, 10);
      user.name = name;
      user.password = hashedPassword;
      user.age = age;
      user.verified = true;
      user.otp = undefined;
      user.otpExpiry = undefined;
      await user.save();
  
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  
      res.status(201).json({ token, user });
    } catch (error) {
      console.error("❌ OTP Verification Error:", error);
      res.status(500).json({ message: 'Server error' });
    }
  });

// Signin route
router.post('/signin', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate inputs
    if (!email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Email not registered' });
    }

    // Verify password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Incorrect password' });
    }

    // Generate JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.json({ token, user });
  } catch (error) {
    console.error("❌ Signin Error:", error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;