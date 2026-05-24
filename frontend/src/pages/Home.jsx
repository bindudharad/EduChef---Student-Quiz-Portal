import React, { useEffect, useState } from 'react';
import { getQuizzes } from '../api/api';
import QuizCard from '../components/QuizCard';

export default function Home() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    const fetchQuizzes = async () => {
      const res = await getQuizzes();
      setQuizzes(res.data);
    };
    fetchQuizzes();
  }, []);

  const subjects = ['Physics', 'Chemistry', 'Biology', 'Math'];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">EduChef Quizzes</h1>
      {subjects.map((subj) => (
        <div key={subj} className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">{subj}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quizzes.filter(q => q.subject === subj).map((quiz) => (
              <QuizCard key={quiz._id} quiz={quiz} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
