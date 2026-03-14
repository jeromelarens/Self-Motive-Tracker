const Task = require('../models/Task');
const Goal = require('../models/Goal');
const Activity = require('../models/Activity');

// @desc    Get comprehensive analytics
// @route   GET /api/analytics/dashboard
// @access  Private
const getDashboardAnalytics = async (req, res) => {
  try {
    const userId = req.user._id;
    
    // Get date ranges
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);
    
    const monthAgo = new Date(today);
    monthAgo.setDate(monthAgo.getDate() - 30);
    
    // Overall stats
    const totalGoals = await Goal.countDocuments({ user: userId });
    const activeGoals = await Goal.countDocuments({ user: userId, status: 'active' });
    const completedGoals = await Goal.countDocuments({ user: userId, status: 'completed' });
    
    const totalTasks = await Task.countDocuments({ user: userId });
    const completedTasks = await Task.countDocuments({ user: userId, completed: true });
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    
    // Weekly data for chart
    const weeklyData = await getWeeklyData(userId, weekAgo, today);
    
    // Category breakdown
    const categoryData = await getCategoryBreakdown(userId);
    
    // Recent activity
    const recentActivity = await Activity.find({ user: userId })
      .sort({ date: -1 })
      .limit(10)
      .populate('goal', 'title')
      .populate('task', 'title');
    
    // Streak info (from user)
    const streak = req.user.streak;
    
    // Daily average
    const dailyAverage = await getDailyAverage(userId, monthAgo, today);
    
    res.json({
      overview: {
        totalGoals,
        activeGoals,
        completedGoals,
        totalTasks,
        completedTasks,
        completionRate,
        currentStreak: streak.current,
        bestStreak: streak.best
      },
      weeklyData,
      categoryData,
      recentActivity,
      dailyAverage
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get weekly progress data
// @route   GET /api/analytics/weekly
// @access  Private
const getWeeklyProgress = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);
    
    const weeklyData = await getWeeklyData(req.user._id, weekAgo, today);
    res.json(weeklyData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get category statistics
// @route   GET /api/analytics/categories
// @access  Private
const getCategoryStats = async (req, res) => {
  try {
    const categoryData = await getCategoryBreakdown(req.user._id);
    res.json(categoryData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get productivity trends
// @route   GET /api/analytics/trends
// @access  Private
const getProductivityTrends = async (req, res) => {
  try {
    const { period = 'month' } = req.query;
    const today = new Date();
    const startDate = new Date(today);
    
    if (period === 'week') {
      startDate.setDate(startDate.getDate() - 7);
    } else if (period === 'month') {
      startDate.setDate(startDate.getDate() - 30);
    } else if (period === 'year') {
      startDate.setFullYear(startDate.getFullYear() - 1);
    }
    
    const trends = await Activity.aggregate([
      {
        $match: {
          user: req.user._id,
          date: { $gte: startDate, $lte: today },
          type: 'task_completed'
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$date' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);
    
    res.json(trends);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Helper functions
async function getWeeklyData(userId, startDate, endDate) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weeklyData = [];
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    
    const nextDate = new Date(date);
    nextDate.setDate(nextDate.getDate() + 1);
    
    const total = await Task.countDocuments({
      user: userId,
      scheduledDate: { $gte: date, $lt: nextDate }
    });
    
    const completed = await Task.countDocuments({
      user: userId,
      scheduledDate: { $gte: date, $lt: nextDate },
      completed: true
    });
    
    weeklyData.push({
      day: days[date.getDay()],
      date: date.toISOString().split('T')[0],
      total,
      completed
    });
  }
  
  return weeklyData;
}

async function getCategoryBreakdown(userId) {
  const categories = ['learning', 'fitness', 'career', 'personal', 'creative', 'finance'];
  const categoryData = [];
  
  for (const category of categories) {
    const total = await Task.countDocuments({ user: userId, category });
    const completed = await Task.countDocuments({ user: userId, category, completed: true });
    
    if (total > 0) {
      categoryData.push({
        name: category,
        total,
        completed,
        percentage: Math.round((completed / total) * 100)
      });
    }
  }
  
  // Sort by total tasks descending
  categoryData.sort((a, b) => b.total - a.total);
  
  return categoryData;
}

async function getDailyAverage(userId, startDate, endDate) {
  const daysDiff = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
  
  const completedTasks = await Task.countDocuments({
    user: userId,
    completed: true,
    completedAt: { $gte: startDate, $lte: endDate }
  });
  
  return daysDiff > 0 ? (completedTasks / daysDiff).toFixed(1) : 0;
}

module.exports = {
  getDashboardAnalytics,
  getWeeklyProgress,
  getCategoryStats,
  getProductivityTrends
};