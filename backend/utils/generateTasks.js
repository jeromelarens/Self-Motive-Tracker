const Task = require('../models/Task');

const generateDailyTasks = async (goal, userId) => {
  const tasks = [];
  const startDate = new Date(goal.startDate);
  
  // Task templates based on category
  const taskTemplates = {
    learning: [
      'Study core concepts for 30 minutes',
      'Practice with exercises',
      'Review and summarize notes',
      'Build a small project',
      'Watch tutorial videos',
      'Read documentation',
      'Solve practice problems',
      'Teach someone what you learned'
    ],
    fitness: [
      'Morning workout - 30 minutes',
      'Cardio session - 20 minutes',
      'Strength training',
      'Stretching and recovery',
      'Track your meals',
      'Drink 8 glasses of water',
      'Evening walk - 15 minutes',
      'Rest and recover'
    ],
    career: [
      'Update resume/LinkedIn',
      'Network with 2 professionals',
      'Apply to 3 jobs',
      'Learn a new skill',
      'Work on portfolio project',
      'Practice interview questions',
      'Read industry news',
      'Set weekly career goals'
    ],
    personal: [
      'Meditate for 10 minutes',
      'Journal your thoughts',
      'Read 20 pages',
      'Practice gratitude',
      'Declutter one area',
      'Call a friend/family',
      'Learn something new',
      'Self-care activity'
    ],
    creative: [
      'Sketch for 30 minutes',
      'Write 500 words',
      'Practice instrument',
      'Edit photos/videos',
      'Brainstorm new ideas',
      'Study master works',
      'Create something new',
      'Share your work'
    ],
    finance: [
      'Track daily expenses',
      'Review budget',
      'Research investments',
      'Read financial news',
      'Save $X amount',
      'Review subscriptions',
      'Plan weekly spending',
      'Learn about taxes'
    ]
  };

  const templates = taskTemplates[goal.category] || taskTemplates.learning;

  for (let i = 0; i < goal.duration; i++) {
    const taskDate = new Date(startDate);
    taskDate.setDate(taskDate.getDate() + i);
    
    // Skip if task date is in the past (optional)
    // if (taskDate < new Date()) continue;

    const template = templates[i % templates.length];
    
    const task = await Task.create({
      user: userId,
      goal: goal._id,
      title: `Day ${i + 1}: ${template}`,
      description: `Part of ${goal.title}`,
      scheduledDate: taskDate,
      scheduledTime: '09:00',
      duration: 30,
      category: goal.category,
      priority: goal.priority
    });
    
    tasks.push(task);
  }
  
  return tasks;
};

module.exports = {
  generateDailyTasks
};