const express = require('express');
const router = express.Router();
const {
  getDashboardAnalytics,
  getWeeklyProgress,
  getCategoryStats,
  getProductivityTrends
} = require('../controllers/analyticsController');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/dashboard', getDashboardAnalytics);
router.get('/weekly', getWeeklyProgress);
router.get('/categories', getCategoryStats);
router.get('/trends', getProductivityTrends);

module.exports = router;