import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const loginUser = (credentials) => api.post('/auth/login', credentials);
export const signupUser = (userData) => api.post('/auth/signup', userData);

// Goal APIs
export const getGoals = () => api.get('/goals');
export const createGoal = (goalData) => api.post('/goals', goalData);
export const updateGoal = (id, goalData) => api.put(`/goals/${id}`, goalData);
export const deleteGoal = (id) => api.delete(`/goals/${id}`);

// Task APIs
export const getTasks = (goalId) => api.get(`/tasks/goal/${goalId}`);
export const getTodayTasks = () => api.get('/tasks/today');
export const updateTask = (taskId, data) => api.put(`/tasks/${taskId}`, data);

// Analytics APIs
export const getAnalytics = () => api.get('/analytics/dashboard');

export default api;