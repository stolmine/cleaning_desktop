import { format, subDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';
import type { Completion, Chore, ProgressSnapshot } from '../db/schema';

export interface DailyStats {
  date: string;
  pointsEarned: number;
  tasksCompleted: number;
  completionRate: number;
}

export interface WeeklyStats {
  weekStart: string;
  totalPoints: number;
  totalTasks: number;
  completionRate: number;
  days: DailyStats[];
}

export interface StreakInfo {
  current: number;
  longest: number;
  lastCompletionDate: string | null;
}

export interface ChoreStats {
  choreId: string;
  choreName: string;
  completionCount: number;
  totalPoints: number;
  averageTimeSpent: number | null;
  averageQuality: number | null;
}

export function calculateDailyStats(
  completions: Completion[],
  chores: Chore[],
  date: Date
): DailyStats {
  const dateStr = format(date, 'yyyy-MM-dd');
  const dayCompletions = completions.filter(
    (c) => format(new Date(c.completedAt), 'yyyy-MM-dd') === dateStr
  );

  const pointsEarned = dayCompletions.reduce((sum, c) => sum + c.pointsEarned, 0);
  const tasksCompleted = dayCompletions.length;
  const totalScheduled = chores.length;
  const completionRate = totalScheduled > 0 ? (tasksCompleted / totalScheduled) * 100 : 0;

  return {
    date: dateStr,
    pointsEarned,
    tasksCompleted,
    completionRate: Math.round(completionRate),
  };
}

export function calculateWeeklyStats(
  completions: Completion[],
  chores: Chore[],
  date: Date
): WeeklyStats {
  const weekStart = startOfWeek(date, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(date, { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const dailyStats = days.map((day) => calculateDailyStats(completions, chores, day));

  const totalPoints = dailyStats.reduce((sum, d) => sum + d.pointsEarned, 0);
  const totalTasks = dailyStats.reduce((sum, d) => sum + d.tasksCompleted, 0);
  const avgCompletionRate =
    dailyStats.reduce((sum, d) => sum + d.completionRate, 0) / dailyStats.length;

  return {
    weekStart: format(weekStart, 'yyyy-MM-dd'),
    totalPoints,
    totalTasks,
    completionRate: Math.round(avgCompletionRate),
    days: dailyStats,
  };
}

export function calculateStreak(completions: Completion[]): StreakInfo {
  if (completions.length === 0) {
    return { current: 0, longest: 0, lastCompletionDate: null };
  }

  const sortedDates = completions
    .map((c) => format(new Date(c.completedAt), 'yyyy-MM-dd'))
    .filter((date, index, self) => self.indexOf(date) === index)
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

  const today = format(new Date(), 'yyyy-MM-dd');
  const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');

  let current = 0;
  let longest = 0;
  let tempStreak = 0;
  let expectedDate = new Date();

  if (sortedDates[0] === today || sortedDates[0] === yesterday) {
    expectedDate = new Date(sortedDates[0]);

    for (const dateStr of sortedDates) {
      const currentDate = format(expectedDate, 'yyyy-MM-dd');

      if (dateStr === currentDate) {
        tempStreak++;
        current = tempStreak;
        longest = Math.max(longest, tempStreak);
        expectedDate = subDays(expectedDate, 1);
      } else {
        break;
      }
    }
  }

  let allTimeStreak = 0;
  let checkDate = new Date(sortedDates[0]);

  for (const dateStr of sortedDates) {
    const expectedDateStr = format(checkDate, 'yyyy-MM-dd');

    if (dateStr === expectedDateStr) {
      allTimeStreak++;
      longest = Math.max(longest, allTimeStreak);
      checkDate = subDays(checkDate, 1);
    } else {
      allTimeStreak = 1;
      checkDate = subDays(new Date(dateStr), 1);
    }
  }

  return {
    current,
    longest,
    lastCompletionDate: sortedDates[0] || null,
  };
}

export function getTopChores(
  completions: Completion[],
  chores: Chore[],
  limit = 5
): ChoreStats[] {
  const choreMap = new Map<string, ChoreStats>();

  completions.forEach((completion) => {
    const chore = chores.find((c) => c.id === completion.choreId);
    if (!chore) return;

    const existing = choreMap.get(completion.choreId);

    if (existing) {
      existing.completionCount++;
      existing.totalPoints += completion.pointsEarned;

      if (completion.timeSpent) {
        const prevTotal = (existing.averageTimeSpent || 0) * (existing.completionCount - 1);
        existing.averageTimeSpent = (prevTotal + completion.timeSpent) / existing.completionCount;
      }

      if (completion.qualityRating) {
        const prevTotal = (existing.averageQuality || 0) * (existing.completionCount - 1);
        existing.averageQuality = (prevTotal + completion.qualityRating) / existing.completionCount;
      }
    } else {
      choreMap.set(completion.choreId, {
        choreId: completion.choreId,
        choreName: chore.name,
        completionCount: 1,
        totalPoints: completion.pointsEarned,
        averageTimeSpent: completion.timeSpent || null,
        averageQuality: completion.qualityRating || null,
      });
    }
  });

  return Array.from(choreMap.values())
    .sort((a, b) => b.completionCount - a.completionCount)
    .slice(0, limit);
}

export function calculateCompletionRateTimeSeries(
  completions: Completion[],
  chores: Chore[],
  days = 30
): DailyStats[] {
  const dateRange = Array.from({ length: days }, (_, i) => subDays(new Date(), days - 1 - i));

  return dateRange.map((date) => calculateDailyStats(completions, chores, date));
}

export function generateHeatmapData(completions: Completion[], days = 30) {
  const dateRange = Array.from({ length: days }, (_, i) => subDays(new Date(), days - 1 - i));

  return dateRange.map((date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const dayCompletions = completions.filter(
      (c) => format(new Date(c.completedAt), 'yyyy-MM-dd') === dateStr
    );

    const count = dayCompletions.length;
    const points = dayCompletions.reduce((sum, c) => sum + c.pointsEarned, 0);

    return {
      date: dateStr,
      count,
      points,
      intensity: Math.min(count / 5, 1),
    };
  });
}

export function getRecentActivity(
  completions: Completion[],
  chores: Chore[],
  limit = 10
) {
  return completions
    .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
    .slice(0, limit)
    .map((completion) => {
      const chore = chores.find((c) => c.id === completion.choreId);
      return {
        ...completion,
        choreName: chore?.name || 'Unknown Task',
        choreColor: chore?.color || '#3b82f6',
        relativeTime: getRelativeTime(new Date(completion.completedAt)),
      };
    });
}

function getRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;

  return format(date, 'MMM d, yyyy');
}

export function calculateTrend(current: number, previous: number): {
  value: number;
  direction: 'up' | 'down' | 'neutral';
  percentage: number;
} {
  if (previous === 0) {
    return { value: current, direction: 'neutral', percentage: 0 };
  }

  const diff = current - previous;
  const percentage = Math.abs((diff / previous) * 100);
  const direction = diff > 0 ? 'up' : diff < 0 ? 'down' : 'neutral';

  return {
    value: diff,
    direction,
    percentage: Math.round(percentage),
  };
}
