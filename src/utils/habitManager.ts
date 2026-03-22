import { differenceInDays, startOfDay, format } from 'date-fns';

export type HabitCategory = 'health' | 'learning' | 'productivity' | 'mindfulness' | 'social' | 'creative' | 'other';

export interface DatedHabit {
  id: string; // UUID for unique identification
  text: string;
  date: string; // ISO date string (YYYY-MM-DD)
  category?: HabitCategory;
  notes?: string;
  completed?: boolean;
  createdAt?: string; // ISO timestamp
}

export const CATEGORY_COLORS: Record<HabitCategory, { bg: string; text: string; border: string }> = {
  health: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
  learning: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  productivity: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  mindfulness: { bg: 'bg-pink-50', text: 'text-pink-700', border: 'border-pink-200' },
  social: { bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-200' },
  creative: { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
  other: { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200' },
};

export const CATEGORY_EMOJIS: Record<HabitCategory, string> = {
  health: '💪',
  learning: '📚',
  productivity: '⚡',
  mindfulness: '🧘',
  social: '👥',
  creative: '🎨',
  other: '🌟',
};

/**
 * Calculate current streak from sorted habits (newest first)
 * Streak counts consecutive days from today going backward
 */
export function calculateStreak(sortedHabits: DatedHabit[]): number {
  if (sortedHabits.length === 0) return 0;

  const today = startOfDay(new Date());
  const firstDate = startOfDay(new Date(sortedHabits[0].date));
  
  // If the first (newest) habit is not today or yesterday, streak is 0
  const daysDiff = differenceInDays(today, firstDate);
  if (daysDiff > 1) return 0;

  let streak = 1;
  let expectedDate = firstDate;

  for (let i = 1; i < sortedHabits.length; i++) {
    const currentDate = startOfDay(new Date(sortedHabits[i].date));
    expectedDate = new Date(expectedDate);
    expectedDate.setDate(expectedDate.getDate() - 1);
    const prevDayDate = startOfDay(expectedDate);

    if (currentDate.getTime() === prevDayDate.getTime()) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

/**
 * Calculate total progress (15% per unique day, max 100%)
 */
export function calculateProgress(habits: DatedHabit[]): number {
  const uniqueDays = new Set(habits.map(h => h.date));
  return Math.min(100, uniqueDays.size * 15);
}

/**
 * Check if garden should be wilted (last log not today)
 */
export function isGardenWilted(habits: DatedHabit[]): boolean {
  if (habits.length === 0) return false;

  const sorted = [...habits].sort((a, b) => b.date.localeCompare(a.date));
  const lastDate = startOfDay(new Date(sorted[0].date));
  const today = startOfDay(new Date());

  return differenceInDays(today, lastDate) > 0;
}

/**
 * Group habits by date
 */
export function groupHabitsByDate(habits: DatedHabit[]): Map<string, DatedHabit[]> {
  const grouped = new Map<string, DatedHabit[]>();
  
  habits.forEach(habit => {
    if (!grouped.has(habit.date)) {
      grouped.set(habit.date, []);
    }
    grouped.get(habit.date)!.push(habit);
  });

  return grouped;
}

/**
 * Get habits for a specific date
 */
export function getHabitsForDate(habits: DatedHabit[], date: string): DatedHabit[] {
  return habits.filter(h => h.date === date);
}

/**
 * Get habits from last N days
 */
export function getRecentHabits(habits: DatedHabit[], days: number = 7): DatedHabit[] {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  
  return habits.filter(h => new Date(h.date) >= cutoffDate);
}

/**
 * Calculate statistics for habits
 */
export function calculateStats(habits: DatedHabit[]) {
  const total = habits.length;
  const uniqueDays = new Set(habits.map(h => h.date)).size;
  const byCategory = habits.reduce((acc, h) => {
    const cat = h.category || 'other';
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {} as Record<HabitCategory, number>);

  const last7days = getRecentHabits(habits, 7).length;
  const avgPerDay = uniqueDays > 0 ? (total / uniqueDays).toFixed(2) : '0';

  return {
    total,
    uniqueDays,
    byCategory,
    last7days,
    avgPerDay,
  };
}

/**
 * Generate UUID for habit
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Validate habit data
 */
export function validateHabit(habit: Partial<DatedHabit>): { valid: boolean; error?: string } {
  if (!habit.text || habit.text.trim().length === 0) {
    return { valid: false, error: 'Habit description cannot be empty' };
  }

  if (!habit.date || !/^\d{4}-\d{2}-\d{2}$/.test(habit.date)) {
    return { valid: false, error: 'Invalid date format' };
  }

  return { valid: true };
}
