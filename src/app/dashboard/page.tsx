'use client';

import { useState, useEffect } from 'react';
import { GardenVisualization } from '../../components/GardenVisualization';
import Link from 'next/link';
import { format, differenceInDays, startOfDay } from 'date-fns';

interface DatedHabit {
  text: string;
  date: string; // ISO date string (YYYY-MM-DD)
}

export default function Dashboard() {
  const [habits, setHabits] = useState<DatedHabit[]>([]);
  const [newHabit, setNewHabit] = useState('');
  const [progress, setProgress] = useState(0);
  const [aiInsight, setAiInsight] = useState('');
  const [loading, setLoading] = useState(false);
  const [streak, setStreak] = useState(0);
  const [isWilted, setIsWilted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('bloomHabits');
    if (saved) {
      const parsed: DatedHabit[] = JSON.parse(saved);
      setHabits(parsed);
      calculateProgressAndStreak(parsed);
    }
  }, []);

  // Recalculate progress, streak, and wilt whenever habits change
  const calculateProgressAndStreak = (habitsList: DatedHabit[]) => {
    if (habitsList.length === 0) {
      setProgress(0);
      setStreak(0);
      setIsWilted(false);
      return;
    }

    // Sort newest first
    const sorted = [...habitsList].sort((a, b) => b.date.localeCompare(a.date));

    // Unique days for progress (15% per unique day)
    const uniqueDays = new Set(sorted.map(h => h.date));
    setProgress(Math.min(100, uniqueDays.size * 15));

    // Current streak calculation
    let currentStreak = 1;
    let prevDate = startOfDay(new Date(sorted[0].date));
    for (let i = 1; i < sorted.length; i++) {
      const thisDate = startOfDay(new Date(sorted[i].date));
      if (differenceInDays(prevDate, thisDate) === 1) {
        currentStreak++;
        prevDate = thisDate;
      } else {
        break;
      }
    }
    setStreak(currentStreak);

    // Wilt if last log was not today
    const lastDate = startOfDay(new Date(sorted[0].date));
    const today = startOfDay(new Date());
    setIsWilted(differenceInDays(today, lastDate) > 0);
  };

  // Save + recalculate on every habits change
  useEffect(() => {
    localStorage.setItem('bloomHabits', JSON.stringify(habits));
    calculateProgressAndStreak(habits);
  }, [habits]);

  const addHabit = () => {
    if (newHabit.trim()) {
      const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
      setHabits([{ text: newHabit.trim(), date: today }, ...habits]);
      setNewHabit('');
      setAiInsight('');
    }
  };

  const getAIInsight = async () => {
    if (habits.length === 0) return;

    setLoading(true);
    setAiInsight('');

    try {
      const res = await fetch('/api/ai-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ habits: habits.map(h => h.text) }),
      });

      const data = await res.json();
      setAiInsight(data.insight);
    } catch (err) {
      setAiInsight('AI connection issue — check your API key or network.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-green-800">Your Blooming Garden</h1>
          <div className="text-center sm:text-right">
            <p className="text-2xl font-bold text-green-700">Streak: {streak} days 🔥</p>
            {isWilted && <p className="text-red-600 font-semibold">Garden wilting — log today!</p>}
          </div>
          <Link href="/">
            <button className="px-8 py-4 text-white bg-green-600 rounded-xl hover:bg-green-700 font-semibold">
              Back to Home
            </button>
          </Link>
        </div>

        <GardenVisualization progress={progress} isWilted={isWilted} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
          {/* Log Habit */}
          <div className="bg-white p-10 rounded-2xl shadow-xl">
            <h2 className="text-3xl font-semibold mb-6 text-green-800">Log a New Habit</h2>
            <textarea
              value={newHabit}
              onChange={(e) => setNewHabit(e.target.value)}
              placeholder="e.g., Exercised 30 mins, Read a chapter, Meditated..."
              className="w-full p-5 border-2 border-green-300 rounded-xl focus:border-green-500 outline-none mb-6 h-40 resize-none text-lg"
            />
            <button
              onClick={addHabit}
              className="w-full py-5 text-xl font-semibold text-white bg-green-600 rounded-xl hover:bg-green-700 transition"
            >
              Plant This Habit 🌱
            </button>
          </div>

          {/* AI Insights */}
          <div className="bg-white p-10 rounded-2xl shadow-xl">
            <h2 className="text-3xl font-semibold mb-6 text-green-800">AI Insights (Powered by Groq)</h2>
            <button
              onClick={getAIInsight}
              disabled={loading || habits.length === 0}
              className="w-full py-5 text-xl font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition mb-6 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Thinking...' : 'Generate Insight ✨'}
            </button>
            {aiInsight && (
              <div className="p-8 bg-blue-50 rounded-xl border-2 border-blue-200">
                <p className="text-xl italic text-blue-900">{aiInsight}</p>
              </div>
            )}
          </div>
        </div>

        {/* Planted Habits List */}
        <div className="mt-12 bg-white p-10 rounded-2xl shadow-xl">
          <h2 className="text-3xl font-semibold mb-6 text-green-800">Your Planted Habits</h2>
          {habits.length === 0 ? (
            <p className="text-gray-500 text-lg">No habits yet — start planting!</p>
          ) : (
            <ul className="space-y-4">
              {habits.map((habit, i) => (
                <li key={i} className="p-6 bg-green-50 rounded-xl border-2 border-green-200 flex justify-between items-center text-lg">
                  <span>{habit.text} <span className="text-sm text-gray-600">({habit.date})</span></span>
                  <span className="text-green-700 font-bold">#{i + 1}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}