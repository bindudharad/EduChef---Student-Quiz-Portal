const Result = require('../models/Result');
const Quiz = require('../models/Quiz');

// Get all results for a quiz (leaderboard)
exports.getQuizResults = async (req, res) => {
  try {
    const results = await Result.find({ quiz: req.params.quizId })
      .populate('user', 'name')
      .sort({ score: -1 });
    res.json(results);
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
};

// Get results for a student
exports.getUserResults = async (req, res) => {
  try {
    const results = await Result.find({ user: req.user.id }).populate('quiz', 'title');
    res.json(results);
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
};
