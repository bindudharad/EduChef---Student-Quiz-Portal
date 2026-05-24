import React from 'react';
import { Link } from 'react-router-dom';

export default function QuizCard({ quiz }) {
  return (
    <div className="border rounded p-4 bg-white shadow hover:shadow-lg transition">
      <h3 className="font-bold text-xl mb-2">{quiz.title}</h3>
      <p className="text-gray-600 mb-2">{quiz.subject}</p>
      <p className="text-gray-500 mb-2">{quiz.description}</p>
      <Link to={`/quiz/${quiz._id}`} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
        Start Quiz
      </Link>
    </div>
  );
}
