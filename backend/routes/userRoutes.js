const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const auth = require('../middleware/auth');

// Register new user
router.post('/register', userController.registerUser);

// Login
router.post('/login', userController.loginUser);

// Get logged-in user profile
router.get('/profile', auth, userController.getProfile);

module.exports = router;
