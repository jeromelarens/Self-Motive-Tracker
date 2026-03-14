const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'your-secret-key', {
    expiresIn: '30d'
  });
};

// @desc    Register new user
// @route   POST /api/auth/signup
// @access  Public
const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check for user email
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Update streak
    await updateStreak(user);

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      streak: user.streak,
      stats: user.stats,
      token: generateToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      streak: user.streak,
      stats: user.stats
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Helper function to update streak
const updateStreak = async (user) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const lastActive = user.streak.lastActiveDate ? new Date(user.streak.lastActiveDate) : null;
  
  if (lastActive) {
    lastActive.setHours(0, 0, 0, 0);
    const diffDays = Math.floor((today - lastActive) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      // Continue streak
      user.streak.current += 1;
      if (user.streak.current > user.streak.best) {
        user.streak.best = user.streak.current;
      }
    } else if (diffDays > 1) {
      // Break streak
      user.streak.current = 1;
    }
    // If same day, don't change streak
  } else {
    // First activity
    user.streak.current = 1;
  }
  
  user.streak.lastActiveDate = new Date();
  await user.save();
};

module.exports = {
  signup,
  login,
  getMe
};