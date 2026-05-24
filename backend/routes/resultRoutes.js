const express = require('express');
const router = express.Router();
const resultController = require('../controllers/resultController');
const auth = require('../middleware/auth');
const authAdmin = require('../middleware/authAdmin');

// Get all results for a quiz (leaderboard)
router.get('/quiz/:quizId', auth, resultController.getQuizResults);

// Get results for a logged-in student
router.get('/user', auth, resultController.getUserResults);

module.exports = router;
