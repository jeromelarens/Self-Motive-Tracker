const express = require('express');
const router = express.Router();
const {
  getTasksByGoal,
  getTodayTasks,
  getAllTasks,
  updateTask,
  deleteTask
} = require('../controllers/taskController');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/', getAllTasks);
router.get('/today', getTodayTasks);
router.get('/goal/:goalId', getTasksByGoal);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

module.exports = router;