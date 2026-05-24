import React, { useEffect, useState } from 'react';
import { getProfile, getUserResults } from '../api/api';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [results, setResults] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const userRes = await getProfile();
      const resultsRes = await getUserResults();
      setProfile(userRes.data);
      setResults(resultsRes.data);
    };
    fetchData();
  }, []);

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">{profile.name}'s Profile</h1>
      <p>Email: {profile.email}</p>
      <h2 className="text-2xl font-semibold mt-4 mb-2">Quiz Results</h2>
      <ul>
        {results.map(r => (
          <li key={r._id}>
            {r.quiz.title}: {r.score} points
          </li>
        ))}
      </ul>
    </div>
  );
}
