import React, { useState } from 'react';
import { getAIHint } from '../api/api';

export default function AIHintButton({ quizId, questionIndex, setHint }) {
  const [loading, setLoading] = useState(false);

  const fetchHint = async () => {
    setLoading(true);
    try {
      const res = await getAIHint(quizId, questionIndex, '');
      setHint(res.data.hint);
    } catch (err) {
      console.error(err);
      setHint('Error generating hint.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={fetchHint}
      className="mt-2 text-blue-500 text-sm underline hover:text-blue-700"
      disabled={loading}
    >
      {loading ? 'Generating Hint...' : 'Get Hint'}
    </button>
  );
}
