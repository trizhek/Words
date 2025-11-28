"use client";

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';

interface Word {
    id: number;
    english_word: string;
    russian_word: string;
}

// Helper function to shuffle an array
function shuffleArray<T>(array: T[]): T[] {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

export default function AssembleWordPage() {
    const [words, setWords] = useState<Word[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [userInput, setUserInput] = useState('');
    const [isEasyMode, setIsEasyMode] = useState(true);
    const [checkStatus, setCheckStatus] = useState<'correct' | 'incorrect' | 'unchecked'>('unchecked');
    const [error, setError] = useState('');
    const router = useRouter();

    useEffect(() => {
        const fetchWords = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                router.push('/login');
                return;
            }

            try {
                const res = await fetch('/api/words', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });

                if (res.ok) {
                    const data = await res.json();
                    setWords(data);
                } else {
                    setError('Failed to fetch words. Please log in again.');
                    router.push('/login');
                }
            } catch (error) {
                setError('An unexpected error occurred.');
            }
        };

        fetchWords();
    }, [router]);

    const currentWord = useMemo(() => {
        if (words.length > 0) {
            return words[currentIndex];
        }
        return null;
    }, [words, currentIndex]);

    const shuffledLetters = useMemo(() => {
        if (currentWord) {
            return shuffleArray(currentWord.english_word.toLowerCase().split(''));
        }
        return [];
    }, [currentWord]);

    useEffect(() => {
        setCheckStatus('unchecked');
    }, [userInput]);

    const handleNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % words.length);
        setUserInput('');
        setCheckStatus('unchecked');
    };

    const handleCheck = () => {
        if (userInput.toLowerCase() === currentWord?.english_word.toLowerCase()) {
            setCheckStatus('correct');
        } else {
            setCheckStatus('incorrect');
        }
    };

    const handleReset = () => {
        setUserInput('');
        setCheckStatus('unchecked');
    };

    const handleLetterClick = (letter: string) => {
        setUserInput(prev => prev + letter);
    };

    const handleBackspace = () => {
        setUserInput(prev => prev.slice(0, -1));
    }

    const toggleMode = () => {
        setIsEasyMode(!isEasyMode);
        setUserInput('');
        setCheckStatus('unchecked');
    }

    if (error) {
        return <p className="text-red-500">{error}</p>;
    }

    if (!currentWord) {
        return <p>Loading...</p>;
    }

    const inputBgColor = checkStatus === 'correct' ? 'bg-green-200' : checkStatus === 'incorrect' ? 'bg-red-200' : 'bg-gray-100';

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">

                <div className="flex justify-center mb-4">
                    <button
                        onClick={toggleMode}
                        className={`px-4 py-2 rounded-md ${isEasyMode ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                    >
                        {isEasyMode ? 'Easy Mode' : 'Hard Mode'}
                    </button>
                </div>

                <h2 className="text-3xl font-bold text-center mb-4">{currentWord.russian_word}</h2>

                <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    className={`w-full p-2 border rounded-md text-center text-2xl ${inputBgColor}`}
                    readOnly={isEasyMode}
                />

                {isEasyMode && (
                    <div className="flex justify-center flex-wrap gap-2 mt-4">
                        {shuffledLetters.map((letter, index) => (
                            <button
                                key={index}
                                onClick={() => handleLetterClick(letter)}
                                className="w-10 h-10 bg-gray-200 rounded-md text-xl"
                            >
                                {letter}
                            </button>
                        ))}
                        <button
                            onClick={handleBackspace}
                            className="w-10 h-10 bg-gray-300 rounded-md text-xl"
                        >
                            &larr;
                        </button>
                    </div>
                )}

                <div className="flex justify-center space-x-4 mt-4">
                    <button onClick={handleCheck} className="px-4 py-2 font-bold text-white bg-green-500 rounded-md">
                        Check
                    </button>
                    <button onClick={handleReset} className="px-4 py-2 font-bold text-white bg-yellow-500 rounded-md">
                        Reset
                    </button>
                    <button onClick={handleNext} className="px-4 py-2 font-bold text-white bg-blue-500 rounded-md">
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}
