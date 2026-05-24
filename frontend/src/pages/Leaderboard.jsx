import React, { useEffect, useState } from 'react';
import { getQuizResults } from '../api/api';
import { useParams } from 'react-router-dom';

export default function Leaderboard() {
  const { quizId } = useParams();
  const [results, setResults] = useState([]);

  useEffect(() => {
    const fetchResults = async () => {
      const res = await getQuizResults(quizId);
      setResults(res.data);
    };
    fetchResults();
  }, [quizId]);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Leaderboard</h1>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Rank</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Score</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r, i) => (
            <tr key={r._id} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border p-2">{i + 1}</td>
              <td className="border p-2">{r.user.name}</td>
              <td className="border p-2">{r.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
