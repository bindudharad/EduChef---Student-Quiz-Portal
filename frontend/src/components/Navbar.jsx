import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const userName = localStorage.getItem('userName');

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-blue-600">EduChef</Link>
      <div className="space-x-4">
        <Link to="/" className="hover:text-blue-500">Home</Link>
        <Link to="/quizzes" className="hover:text-blue-500">Quizzes</Link>
        <Link to="/leaderboard" className="hover:text-blue-500">Leaderboard</Link>
        <Link to="/profile" className="hover:text-blue-500">{userName || 'Profile'}</Link>
      </div>
    </nav>
  );
}
