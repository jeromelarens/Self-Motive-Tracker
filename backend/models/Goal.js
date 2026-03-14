const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Please provide a goal title'],
    trim: true,
    maxlength: [200, 'Title cannot be more than 200 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  category: {
    type: String,
    enum: ['learning', 'fitness', 'career', 'personal', 'creative', 'finance'],
    default: 'learning'
  },
  duration: {
    type: Number,
    required: [true, 'Please provide duration in days'],
    min: [1, 'Duration must be at least 1 day'],
    max: [365, 'Duration cannot exceed 365 days']
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  startDate: {
    type: Date,
    default: Date.now
  },
  endDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['active', 'completed', 'paused', 'abandoned'],
    default: 'active'
  },
  totalTasks: {
    type: Number,
    default: 0
  },
  completedTasks: {
    type: Number,
    default: 0
  },
  progress: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Calculate end date before saving
goalSchema.pre('save', function(next) {
  if (this.isModified('duration') || this.isModified('startDate')) {
    this.endDate = new Date(this.startDate);
    this.endDate.setDate(this.endDate.getDate() + parseInt(this.duration));
  }
  
  // Calculate progress
  if (this.totalTasks > 0) {
    this.progress = Math.round((this.completedTasks / this.totalTasks) * 100);
  }
  
  next();
});

module.exports = mongoose.model('Goal', goalSchema);