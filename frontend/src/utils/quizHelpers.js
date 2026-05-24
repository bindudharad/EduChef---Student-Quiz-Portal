// Calculate score for a quiz based on answers
export const calculateScore = (quiz, answers) => {
  let score = 0;
  quiz.questions.forEach((q, i) => {
    if (answers[i] === q.answerIndex) score++;
  });
  return score;
};

// Check if a question was answered correctly
export const isCorrect = (question, selectedIndex) => {
  return question.answerIndex === selectedIndex;
};

// Format solution details for display after submission
export const formatSolutionDetails = (quiz, answers) => {
  return quiz.questions.map((q, i) => ({
    question: q.question,
    selected: answers[i] !== undefined ? q.options[answers[i]] : null,
    correct: q.options[q.answerIndex],
    isCorrect: isCorrect(q, answers[i]),
    explanation: q.explanation || ''
  }));
};
