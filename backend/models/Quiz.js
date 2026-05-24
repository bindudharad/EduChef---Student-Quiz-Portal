const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [String],
  answerIndex: Number,
  explanation: String,           // teacher pre-written explanation
  aiExplanation: String,         // AI-generated explanation
  approvedExplanation: String,   // teacher-approved final explanation
  hints: [String],
  explanationHistory: [          // track all edits/versions
    {
      editor: String,           // 'AI' or admin name
      timestamp: { type: Date, default: Date.now },
      content: String
    }
  ]
});

const quizSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true }, // Physics, Chemistry, Biology, Math
  description: String,
  questions: [questionSchema],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Quiz', quizSchema);
