const Quiz = require('../models/Quiz');
const Result = require('../models/Result');
const { generateAIHint, generateAIExplanation } = require('../utils/ai');

// Create a new quiz
exports.createQuiz = async (req, res) => {
  try {
    const quiz = new Quiz(req.body);
    await quiz.save();
    res.json({ msg: 'Quiz created successfully', quiz });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
};

// Get all quizzes
exports.getQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find();
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
};

// Submit quiz and calculate score
exports.submitQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.quizId);
    const userAnswers = req.body.answers;
    let score = 0;
    const solutionDetails = [];

    quiz.questions.forEach((q, i) => {
      const selectedIndex = userAnswers[i];
      const isCorrect = q.answerIndex === selectedIndex;
      if (isCorrect) score++;

      const hint = isCorrect ? null : q.hints ? q.hints[0] : null;

      solutionDetails.push({
        question: q.question,
        selected: selectedIndex !== undefined ? q.options[selectedIndex] : null,
        correct: q.options[q.answerIndex],
        isCorrect,
        hint,
        explanation: q.explanation || q.approvedExplanation || ''
      });
    });

    const result = new Result({
      quiz: quiz._id,
      user: req.user.id,
      answers: userAnswers,
      score
    });
    await result.save();

    res.json({ score, total: quiz.questions.length, solutionDetails });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
};

// Generate AI hint
exports.getAIHint = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.quizId);
    const question = quiz.questions[req.params.questionIndex];
    const studentAnswer = req.body.answer || '';

    const hint = await generateAIHint(question.question, studentAnswer);
    res.json({ hint });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
};

// Generate AI explanation
exports.getAIExplanation = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.quizId);
    const question = quiz.questions[req.params.questionIndex];

    if (question.explanation) return res.json({ explanation: question.explanation });

    const explanation = await generateAIExplanation(question.question);
    res.json({ explanation });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
};
