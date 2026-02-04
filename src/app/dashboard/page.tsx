'use client';

import { useState, useEffect } from 'react';
import { GardenVisualization } from '../../components/GardenVisualization';
import Link from 'next/link';

export default function Dashboard() {
  const [habits, setHabits] = useState<string[]>([]);
  const [newHabit, setNewHabit] = useState('');
  const [progress, setProgress] = useState(0);
  const [aiInsight, setAiInsight] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('bloomHabits');
    if (saved) {
      const parsed = JSON.parse(saved);
      setHabits(parsed);
      setProgress(Math.min(100, parsed.length * 15));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('bloomHabits', JSON.stringify(habits));
    setProgress(Math.min(100, habits.length * 15));
  }, [habits]);

  const addHabit = () => {
    if (newHabit.trim()) {
      setHabits([...habits, newHabit.trim()]);
      setNewHabit('');
      setAiInsight('');
    }
  };

  const getAIInsight = async () => {
    setLoading(true);
    setAiInsight('');

    try {
      const res = await fetch('/api/ai-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ habits }),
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
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-green-800">Your Blooming Garden</h1>
          <Link href="/">
            <button className="px-8 py-4 text-white bg-green-600 rounded-xl hover:bg-green-700 font-semibold">
              Back to Home
            </button>
          </Link>
        </div>

        <GardenVisualization progress={progress} habitsCount={habits.length} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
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

          <div className="bg-white p-10 rounded-2xl shadow-xl">
            <h2 className="text-3xl font-semibold mb-6 text-green-800">AI Insights (Powered by Groq)</h2>
            <button
              onClick={getAIInsight}
              disabled={loading || habits.length === 0}
              className="w-full py-5 text-xl font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition mb-6 disabled:bg-gray-400"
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

        <div className="mt-12 bg-white p-10 rounded-2xl shadow-xl">
          <h2 className="text-3xl font-semibold mb-6 text-green-800">Your Planted Habits</h2>
          {habits.length === 0 ? (
            <p className="text-gray-500 text-lg">No habits yet — start planting!</p>
          ) : (
            <ul className="space-y-4">
              {habits.map((habit, i) => (
                <li key={i} className="p-6 bg-green-50 rounded-xl border-2 border-green-200 flex justify-between items-center text-lg">
                  <span>{habit}</span>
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