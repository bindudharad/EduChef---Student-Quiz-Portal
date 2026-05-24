const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  answers: [Number], // selected option indices
  score: Number,
  attemptCount: [Number], // tracks wrong attempts per question
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Result', resultSchema);
