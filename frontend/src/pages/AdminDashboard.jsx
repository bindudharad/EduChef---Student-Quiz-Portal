import React, { useEffect, useState } from 'react';
import { getQuizzes } from '../api/api';
import QuizCard from '../components/QuizCard';

export default function AdminDashboard() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    const fetchQuizzes = async () => {
      const res = await getQuizzes();
      setQuizzes(res.data);
    };
    fetchQuizzes();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {quizzes.map((quiz) => (
          <QuizCard key={quiz._id} quiz={quiz} />
        ))}
      </div>
    </div>
  );
}
