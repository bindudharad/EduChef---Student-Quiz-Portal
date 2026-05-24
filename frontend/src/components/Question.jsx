import React, { useState } from 'react';
import AIHintButton from './AIHintButton';

export default function Question({ question, index, selected, setSelected, quizId }) {
  const [hint, setHint] = useState('');

  const handleOptionSelect = (optionIndex) => {
    setSelected(index, optionIndex);
  };

  return (
    <div className="p-4 border rounded mb-4 bg-gray-50">
      <h4 className="font-semibold mb-2">{index + 1}. {question.question}</h4>
      <div className="space-y-2">
        {question.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleOptionSelect(i)}
            className={`w-full text-left p-2 border rounded hover:bg-blue-100 ${
              selected === i ? 'bg-blue-200' : ''
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
      <AIHintButton quizId={quizId} questionIndex={index} setHint={setHint} />
      {hint && <p className="mt-2 text-sm text-blue-700">Hint: {hint}</p>}
    </div>
  );
}
