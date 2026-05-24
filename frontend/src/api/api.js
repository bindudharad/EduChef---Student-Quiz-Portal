import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create an Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to headers if exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers['x-auth-token'] = token;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// User APIs
export const registerUser = (data) => api.post('/users/register', data);
export const loginUser = (data) => api.post('/users/login', data);
export const getProfile = () => api.get('/users/profile');

// Quiz APIs
export const getQuizzes = () => api.get('/quiz');
export const submitQuiz = (quizId, answers) => api.post(`/quiz/submit/${quizId}`, { answers });
export const getAIHint = (quizId, questionIndex, answer) =>
  api.post(`/quiz/hint/${quizId}/${questionIndex}`, { answer });
export const getAIExplanation = (quizId, questionIndex) =>
  api.post(`/quiz/explanation/${quizId}/${questionIndex}`);

// Result APIs
export const getQuizResults = (quizId) => api.get(`/results/quiz/${quizId}`);
export const getUserResults = () => api.get('/results/user');

export default api;
