const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');
const auth = require('../middleware/auth');
const authAdmin = require('../middleware/authAdmin');

// Admin creates a quiz
router.post('/', auth, authAdmin, quizController.createQuiz);

// Get all quizzes (students + admin)
router.get('/', auth, quizController.getQuizzes);

// Submit quiz (student)
router.post('/submit/:quizId', auth, quizController.submitQuiz);

// Generate AI hint for a question
router.post('/hint/:quizId/:questionIndex', auth, quizController.getAIHint);

// Generate AI explanation for a question
router.post('/explanation/:quizId/:questionIndex', auth, quizController.getAIExplanation);

module.exports = router;
