"use client";

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';

interface Word {
    id: number;
    english_word: string;
    russian_word: string;
    transcription: string;
    image_url: string;
    audio_url: string;
}

export default function TrainingCardsPage() {
    const [words, setWords] = useState<Word[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isRevealed, setIsRevealed] = useState(false);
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

    const audio = useMemo(() => {
        if (currentWord?.audio_url) {
            return new Audio(currentWord.audio_url);
        }
        return null;
    }, [currentWord]);

    useEffect(() => {
        if (audio) {
            audio.play();
        }
    }, [audio]);

    const handleNext = () => {
        setIsRevealed(false);
        setCurrentIndex((prevIndex) => (prevIndex + 1) % words.length);
    };

    const handleReveal = () => {
        setIsRevealed(true);
    };

    const playAudio = () => {
        if (audio) {
            audio.play();
        }
    };

    if (error) {
        return <p className="text-red-500">{error}</p>;
    }

    if (!currentWord) {
        return <p>Loading...</p>;
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <div
                className="w-full max-w-sm bg-white rounded-lg shadow-md p-6 cursor-pointer"
                onClick={handleReveal}
            >
                <img src={currentWord.image_url} alt={currentWord.english_word} className="w-full h-48 object-cover rounded-md mb-4" />
                <h2 className="text-3xl font-bold text-center">{currentWord.english_word}</h2>
                <p className="text-lg text-gray-500 text-center mb-2">[{currentWord.transcription}]</p>
                <div className="text-xl text-center text-gray-700 mb-4 h-8">
                    {isRevealed && <p>{currentWord.russian_word}</p>}
                </div>

                <div className="flex justify-center space-x-4">
                   <button onClick={playAudio} className="px-4 py-2 font-bold text-white bg-green-500 rounded-md">
                        Play Sound
                    </button>
                    <button onClick={handleNext} className="px-4 py-2 font-bold text-white bg-blue-500 rounded-md">
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}
