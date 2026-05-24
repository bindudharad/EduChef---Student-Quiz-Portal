import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getQuizzes, submitQuiz, getAIExplanation } from '../api/api';
import Question from '../components/Question';

export default function QuizPage() {
  const { quizId } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  useEffect(() => {
    const fetchQuiz = async () => {
      const res = await getQuizzes();
      const selectedQuiz = res.data.find(q => q._id === quizId);
      setQuiz(selectedQuiz);
    };
    fetchQuiz();
  }, [quizId]);

  const setSelected = (questionIndex, optionIndex) => {
    setAnswers(prev => ({ ...prev, [questionIndex]: optionIndex }));
  };

  const handleSubmit = async () => {
    const answersArray = quiz.questions.map((_, i) => answers[i]);
    const res = await submitQuiz(quizId, answersArray);
    setResult(res.data);
  };

  if (!quiz) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">{quiz.title}</h1>
      {quiz.questions.map((q, i) => (
        <Question
          key={i}
          question={q}
          index={i}
          selected={answers[i]}
          setSelected={setSelected}
          quizId={quizId}
        />
      ))}
      {!result ? (
        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 py-2 rounded mt-4"
        >
          Submit Quiz
        </button>
      ) : (
        <div className="mt-4 p-4 border rounded bg-green-50">
          <h2 className="text-xl font-bold mb-2">Your Score: {result.score}/{result.total}</h2>
          {result.solutionDetails.map((s, i) => (
            <div key={i} className="mb-2 p-2 border rounded">
              <p><strong>Q{i + 1}:</strong> {s.question}</p>
              <p><strong>Your Answer:</strong> {s.selected || 'No answer'}</p>
              <p><strong>Correct Answer:</strong> {s.correct}</p>
              <p><strong>Explanation:</strong> {s.explanation}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
