const Task = require('../models/Task');
const Goal = require('../models/Goal');
const Activity = require('../models/Activity');

// @desc    Get tasks for a goal
// @route   GET /api/tasks/goal/:goalId
// @access  Private
const getTasksByGoal = async (req, res) => {
  try {
    const tasks = await Task.find({ 
      goal: req.params.goalId, 
      user: req.user._id 
    }).sort({ scheduledDate: 1 });
    
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get today's tasks
// @route   GET /api/tasks/today
// @access  Private
const getTodayTasks = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const tasks = await Task.find({
      user: req.user._id,
      scheduledDate: {
        $gte: today,
        $lt: tomorrow
      }
    }).populate('goal', 'title category');

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all user tasks
// @route   GET /api/tasks
// @access  Private
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id })
      .populate('goal', 'title')
      .sort({ scheduledDate: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update task (complete/incomplete)
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const wasCompleted = task.completed;
    task.completed = req.body.completed;
    
    if (req.body.completed && !wasCompleted) {
      task.completedAt = new Date();
      
      // Update goal progress
      const goal = await Goal.findById(task.goal);
      if (goal) {
        goal.completedTasks += 1;
        await goal.save();
      }

      // Update user stats
      req.user.stats.completedTasks += 1;
      await req.user.save();

      // Log activity
      await Activity.create({
        user: req.user._id,
        type: 'task_completed',
        goal: task.goal,
        task: task._id,
        date: new Date()
      });
    } else if (!req.body.completed && wasCompleted) {
      // Task marked as incomplete
      const goal = await Goal.findById(task.goal);
      if (goal) {
        goal.completedTasks = Math.max(0, goal.completedTasks - 1);
        await goal.save();
      }

      req.user.stats.completedTasks = Math.max(0, req.user.stats.completedTasks - 1);
      await req.user.save();
    }

    await task.save();
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Update goal task count
    const goal = await Goal.findById(task.goal);
    if (goal) {
      goal.totalTasks = Math.max(0, goal.totalTasks - 1);
      if (task.completed) {
        goal.completedTasks = Math.max(0, goal.completedTasks - 1);
      }
      await goal.save();
    }

    res.json({ message: 'Task removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTasksByGoal,
  getTodayTasks,
  getAllTasks,
  updateTask,
  deleteTask
};