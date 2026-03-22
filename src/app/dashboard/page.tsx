'use client';

import { useState, useEffect } from 'react';
import { GardenVisualization } from '../../components/GardenVisualization';
import Link from 'next/link';
import { format } from 'date-fns';
import {
  DatedHabit,
  HabitCategory,
  CATEGORY_COLORS,
  CATEGORY_EMOJIS,
  calculateStreak,
  calculateProgress,
  isGardenWilted,
  generateId,
  validateHabit,
  groupHabitsByDate,
  calculateStats,
} from '@/utils/habitManager';

export default function Dashboard() {
  const [habits, setHabits] = useState<DatedHabit[]>([]);
  const [newHabit, setNewHabit] = useState('');
  const [newCategory, setNewCategory] = useState<HabitCategory>('health');
  const [progress, setProgress] = useState(0);
  const [aiInsight, setAiInsight] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [streak, setStreak] = useState(0);
  const [wilted, setWilted] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [editCategory, setEditCategory] = useState<HabitCategory>('health');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [stats, setStats] = useState({ total: 0, uniqueDays: 0, byCategory: {}, last7days: 0, avgPerDay: '0' });
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [showStats, setShowStats] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('bloomHabits');
    if (saved) {
      try {
        const parsed: DatedHabit[] = JSON.parse(saved);
        // Ensure all habits have IDs
        const withIds = parsed.map(h => 
          h.id ? h : { ...h, id: generateId() }
        );
        setHabits(withIds);
        updateCalculations(withIds);
      } catch {
        console.error('Failed to load habits');
      }
    }
  }, []);

  // Save and recalculate on habits change
  useEffect(() => {
    localStorage.setItem('bloomHabits', JSON.stringify(habits));
    updateCalculations(habits);
  }, [habits]);

  const updateCalculations = (habitsList: DatedHabit[]) => {
    const sorted = [...habitsList].sort((a, b) => b.date.localeCompare(a.date));
    setProgress(calculateProgress(habitsList));
    setStreak(calculateStreak(sorted));
    setWilted(isGardenWilted(habitsList));
    setStats(calculateStats(habitsList));
  };

  const addHabit = () => {
    const validation = validateHabit({ text: newHabit, date: new Date().toISOString().split('T')[0] });
    if (!validation.valid) {
      alert(validation.error);
      return;
    }

    const today = new Date().toISOString().split('T')[0];
    const habit: DatedHabit = {
      id: generateId(),
      text: newHabit.trim(),
      date: today,
      category: newCategory,
      completed: false,
    };

    setHabits([habit, ...habits]);
    setNewHabit('');
    setNewCategory('health');
    setAiInsight('');
  };

  const deleteHabit = (id: string) => {
    setHabits(habits.filter(h => h.id !== id));
    setDeleteConfirm(null);
  };

  const startEdit = (habit: DatedHabit) => {
    setEditingId(habit.id);
    setEditText(habit.text);
    setEditCategory(habit.category || 'health');
  };

  const saveEdit = () => {
    if (!editingId) return;
    const validation = validateHabit({ text: editText, date: '2024-01-01' });
    if (!validation.valid) {
      alert(validation.error);
      return;
    }

    setHabits(
      habits.map(h =>
        h.id === editingId ? { ...h, text: editText.trim(), category: editCategory } : h
      )
    );
    setEditingId(null);
  };

  const getAIInsight = async () => {
    if (habits.length === 0) return;
    setAiLoading(true);
    setAiInsight('');

    try {
      const habitTexts = habits.map(h => `${CATEGORY_EMOJIS[h.category || 'other']} ${h.text}`);
      const res = await fetch('/api/ai-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ habits: habitTexts }),
      });

      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      setAiInsight(data.insight);
    } catch (err) {
      setAiInsight('AI connection issue — check your API key or network. Try again!');
    } finally {
      setAiLoading(false);
    }
  };

  const exportData = () => {
    const dataStr = JSON.stringify({ habits, exportedAt: new Date().toISOString() }, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bloomtracker-backup-${format(new Date(), 'yyyy-MM-dd')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredHabits = selectedDate
    ? habits.filter(h => h.date === selectedDate)
    : habits;

  const sorted = [...filteredHabits].sort((a, b) => b.date.localeCompare(a.date));
  const grouped = groupHabitsByDate(sorted);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-green-800">Your Blooming Garden</h1>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-700">Streak: {streak} 🔥</p>
              {wilted && <p className="text-red-600 text-sm font-semibold mt-1">Log today to revive!</p>}
            </div>
            <button
              onClick={() => setShowStats(!showStats)}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold text-sm transition"
            >
              {showStats ? 'Hide' : 'View'} Stats 📊
            </button>
            <button
              onClick={exportData}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold text-sm transition"
            >
              Export 📥
            </button>
            <Link href="/">
              <button className="px-6 py-3 text-white bg-green-600 rounded-lg hover:bg-green-700 font-semibold text-sm">
                Home
              </button>
            </Link>
          </div>
        </div>

        {/* Stats Panel */}
        {showStats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <p className="text-gray-600 text-sm font-semibold mb-2">Total Habits</p>
              <p className="text-4xl font-bold text-green-700">{stats.total}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <p className="text-gray-600 text-sm font-semibold mb-2">Unique Days</p>
              <p className="text-4xl font-bold text-blue-700">{stats.uniqueDays}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <p className="text-gray-600 text-sm font-semibold mb-2">Last 7 Days</p>
              <p className="text-4xl font-bold text-purple-700">{(stats as any).last7days}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <p className="text-gray-600 text-sm font-semibold mb-2">Avg per Day</p>
              <p className="text-4xl font-bold text-pink-700">{(stats as any).avgPerDay}</p>
            </div>
          </div>
        )}

        {/* Garden Visualization */}
        <GardenVisualization progress={progress} isWilted={wilted} />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          {/* Log Habit */}
          <div className="bg-white p-8 rounded-2xl shadow-xl lg:col-span-1">
            <h2 className="text-2xl font-semibold mb-6 text-green-800">Log New Habit</h2>
            <textarea
              value={newHabit}
              onChange={(e) => setNewHabit(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && e.ctrlKey && addHabit()}
              placeholder="Describe your habit..."
              className="w-full p-4 border-2 border-green-300 rounded-xl focus:border-green-500 outline-none mb-4 h-32 resize-none"
            />
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as HabitCategory)}
              className="w-full p-3 border-2 border-green-300 rounded-xl focus:border-green-500 outline-none mb-4"
            >
              {Object.entries(CATEGORY_EMOJIS).map(([cat, emoji]) => (
                <option key={cat} value={cat}>
                  {emoji} {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
            <button
              onClick={addHabit}
              disabled={!newHabit.trim()}
              className="w-full py-4 text-lg font-semibold text-white bg-green-600 rounded-xl hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Plant 🌱
            </button>
          </div>

          {/* AI Insights */}
          <div className="bg-white p-8 rounded-2xl shadow-xl lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-6 text-green-800">AI Insights</h2>
            <button
              onClick={getAIInsight}
              disabled={aiLoading || habits.length === 0}
              className="w-full py-4 text-lg font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition mb-6 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {aiLoading ? 'Thinking...' : 'Generate Insight ✨'}
            </button>
            {aiInsight && (
              <div className="p-6 bg-blue-50 rounded-xl border-2 border-blue-200">
                <p className="text-lg text-blue-900 leading-relaxed">{aiInsight}</p>
              </div>
            )}
          </div>
        </div>

        {/* Date Filter */}
        <div className="mt-12 bg-white p-8 rounded-2xl shadow-xl">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-6">
            <h2 className="text-2xl font-semibold text-green-800">Your Habits</h2>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-4 py-2 border-2 border-green-300 rounded-lg focus:border-green-500 outline-none"
            />
            {selectedDate && (
              <button
                onClick={() => setSelectedDate('')}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 font-semibold text-sm"
              >
                Clear Filter
              </button>
            )}
          </div>

          {filteredHabits.length === 0 ? (
            <p className="text-gray-500 text-lg">No habits yet — start planting!</p>
          ) : (
            <div className="space-y-4">
              {Array.from(grouped.entries())
                .sort((a, b) => b[0].localeCompare(a[0]))
                .map(([date, dateHabits]) => (
                  <div key={date}>
                    <p className="text-sm font-semibold text-gray-600 mb-3 px-4">
                      {format(new Date(date), 'EEE, MMM d, yyyy')}
                    </p>
                    <div className="space-y-3">
                      {dateHabits.map((habit) => (
                        <div key={habit.id}>
                          <div
                            className={`p-5 rounded-xl border-2 flex items-center justify-between transition ${
                              CATEGORY_COLORS[habit.category || 'other'].bg
                            } ${CATEGORY_COLORS[habit.category || 'other'].border}`}
                          >
                            <div className="flex items-center gap-3 flex-1">
                              <span className="text-2xl">
                                {CATEGORY_EMOJIS[habit.category || 'other']}
                              </span>
                              {editingId === habit.id ? (
                                <div className="flex-1 flex gap-2">
                                  <textarea
                                    value={editText}
                                    onChange={(e) => setEditText(e.target.value)}
                                    className="flex-1 p-2 border rounded-lg resize-none text-sm"
                                    rows={2}
                                  />
                                  <select
                                    value={editCategory}
                                    onChange={(e) => setEditCategory(e.target.value as HabitCategory)}
                                    className="p-2 border rounded-lg text-sm"
                                  >
                                    {Object.entries(CATEGORY_EMOJIS).map(([cat]) => (
                                      <option key={cat} value={cat}>
                                        {cat}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              ) : (
                                <div>
                                  <p className={`text-lg font-semibold ${CATEGORY_COLORS[habit.category || 'other'].text}`}>
                                    {habit.text}
                                  </p>
                                </div>
                              )}
                            </div>
                            <div className="flex gap-2 ml-4">
                              {editingId === habit.id ? (
                                <>
                                  <button
                                    onClick={saveEdit}
                                    className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-semibold"
                                  >
                                    Save
                                  </button>
                                  <button
                                    onClick={() => setEditingId(null)}
                                    className="px-3 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 text-sm font-semibold"
                                  >
                                    Cancel
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    onClick={() => startEdit(habit)}
                                    className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-semibold"
                                  >
                                    ✏️
                                  </button>
                                  <button
                                    onClick={() => setDeleteConfirm(habit.id)}
                                    className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm font-semibold"
                                  >
                                    🗑️
                                  </button>
                                </>
                              )}
                            </div>
                          </div>

                          {/* Delete Confirmation */}
                          {deleteConfirm === habit.id && (
                            <div className="p-4 bg-red-100 border-2 border-red-400 rounded-lg flex items-center justify-between mt-2">
                              <p className="text-red-700 font-semibold">Delete this habit?</p>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => deleteHabit(habit.id)}
                                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold text-sm"
                                >
                                  Yes, Delete
                                </button>
                                <button
                                  onClick={() => setDeleteConfirm(null)}
                                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 font-semibold text-sm"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}