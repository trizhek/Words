"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    router.push('/login');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="text-xl font-bold">WordsApp</Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/cards" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">Cards</Link>
            <Link href="/training-cards" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">Training Cards</Link>
            <Link href="/assemble-word" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">Assemble Word</Link>
            {isAuthenticated ? (
              <button onClick={handleLogout} className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">Logout</button>
            ) : (
              <>
                <Link href="/login" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">Login</Link>
                <Link href="/register" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
