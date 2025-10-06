import type { Chore, ScheduleState } from '../db/schema';

export interface RecurrencePattern {
  type: 'daily' | 'weekly' | 'interval' | 'monthly';
  days?: number[] | number;
  dayOfMonth?: number;
  fromCompletion?: boolean;
}

export type ScheduleType = 'fixed' | 'adaptive' | 'flexible' | 'none';

export function parseRecurrence(recurrenceStr: string | null): RecurrencePattern | null {
  if (!recurrenceStr) return null;
  try {
    return JSON.parse(recurrenceStr);
  } catch {
    return null;
  }
}

export function stringifyRecurrence(pattern: RecurrencePattern | null): string | null {
  if (!pattern) return null;
  return JSON.stringify(pattern);
}

export function getScheduleTypeDisplay(type: ScheduleType): string {
  switch (type) {
    case 'fixed':
      return 'Fixed Schedule';
    case 'adaptive':
      return 'Adaptive';
    case 'flexible':
      return 'Flexible';
    case 'none':
      return 'Point-only';
    default:
      return 'Unknown';
  }
}

export function getScheduleTypeColor(type: ScheduleType): string {
  switch (type) {
    case 'fixed':
      return '#3b82f6';
    case 'adaptive':
      return '#8b5cf6';
    case 'flexible':
      return '#059669';
    case 'none':
      return '#6b7280';
    default:
      return '#6b7280';
  }
}

export function calculateNextDueDate(
  chore: Chore,
  lastCompleted: string | null
): Date | null {
  const recurrence = parseRecurrence(chore.recurrence);
  if (!recurrence) return null;

  const baseDate = lastCompleted && recurrence.fromCompletion
    ? new Date(lastCompleted)
    : new Date();

  switch (recurrence.type) {
    case 'daily':
      return new Date(baseDate.getTime() + 24 * 60 * 60 * 1000);

    case 'interval':
      if (!recurrence.days || typeof recurrence.days !== 'number') return null;
      return new Date(baseDate.getTime() + recurrence.days * 24 * 60 * 60 * 1000);

    case 'weekly':
      if (!recurrence.days || !Array.isArray(recurrence.days) || recurrence.days.length === 0) return null;
      const currentDay = baseDate.getDay();
      const sortedDays = [...recurrence.days].sort((a, b) => a - b);
      const nextDay = sortedDays.find(d => d > currentDay) || sortedDays[0];
      if (!nextDay) return null;
      const daysUntilNext = nextDay > currentDay
        ? nextDay - currentDay
        : 7 - currentDay + nextDay;
      return new Date(baseDate.getTime() + daysUntilNext * 24 * 60 * 60 * 1000);

    case 'monthly':
      if (!recurrence.dayOfMonth) return null;
      const next = new Date(baseDate);
      next.setMonth(next.getMonth() + 1);
      next.setDate(recurrence.dayOfMonth);
      return next;

    default:
      return null;
  }
}

export function isOverdue(nextDueDate: string | null): boolean {
  if (!nextDueDate) return false;
  return new Date(nextDueDate) < new Date();
}

export function getOverdueDays(nextDueDate: string | null): number {
  if (!nextDueDate) return 0;
  const due = new Date(nextDueDate);
  const now = new Date();
  const diff = now.getTime() - due.getTime();
  return Math.max(0, Math.floor(diff / (24 * 60 * 60 * 1000)));
}

export function formatDueDate(nextDueDate: string | null): string {
  if (!nextDueDate) return 'No due date';

  const due = new Date(nextDueDate);
  const now = new Date();
  const diffMs = due.getTime() - now.getTime();
  const diffDays = Math.floor(diffMs / (24 * 60 * 60 * 1000));

  if (diffDays === 0) return 'Due today';
  if (diffDays === 1) return 'Due tomorrow';
  if (diffDays === -1) return 'Due yesterday';
  if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
  if (diffDays < 7) return `Due in ${diffDays} days`;

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric'
  }).format(due);
}

export function getRecurrenceDisplay(recurrence: RecurrencePattern | null): string {
  if (!recurrence) return 'No schedule';

  switch (recurrence.type) {
    case 'daily':
      return 'Daily';

    case 'interval':
      if (!recurrence.days || typeof recurrence.days !== 'number') return 'Custom interval';
      return `Every ${recurrence.days} day${recurrence.days !== 1 ? 's' : ''}`;

    case 'weekly':
      if (!recurrence.days || !Array.isArray(recurrence.days) || recurrence.days.length === 0) return 'Weekly';
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const days = recurrence.days.map(d => dayNames[d]).join(', ');
      return days;

    case 'monthly':
      if (!recurrence.dayOfMonth) return 'Monthly';
      return `Monthly on day ${recurrence.dayOfMonth}`;

    default:
      return 'Custom';
  }
}

export function validateChoreForm(data: {
  name: string;
  points?: number;
  scheduleType?: string;
  recurrence?: RecurrencePattern | null;
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!data.name || data.name.trim().length === 0) {
    errors.name = 'Task name is required';
  }

  if (data.name && data.name.length > 100) {
    errors.name = 'Task name must be 100 characters or less';
  }

  if (data.points !== undefined && data.points !== null) {
    if (data.points < 0) {
      errors.points = 'Points must be positive';
    }
    if (!Number.isInteger(data.points)) {
      errors.points = 'Points must be a whole number';
    }
  }

  if (data.scheduleType && data.scheduleType !== 'none' && !data.recurrence) {
    errors.recurrence = 'Schedule configuration is required';
  }

  if (data.recurrence) {
    if (data.recurrence.type === 'interval') {
      if (!data.recurrence.days || typeof data.recurrence.days !== 'number' || data.recurrence.days < 1) {
        errors.recurrence = 'Interval must be at least 1 day';
      }
    }
    if (data.recurrence.type === 'weekly') {
      if (!data.recurrence.days || !Array.isArray(data.recurrence.days) || data.recurrence.days.length === 0) {
        errors.recurrence = 'Select at least one day of the week';
      }
    }
    if (data.recurrence.type === 'monthly' && (!data.recurrence.dayOfMonth || data.recurrence.dayOfMonth < 1 || data.recurrence.dayOfMonth > 31)) {
      errors.recurrence = 'Day of month must be between 1 and 31';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function getDifficultyColor(difficulty: string): string {
  switch (difficulty) {
    case 'easy':
      return '#059669';
    case 'medium':
      return '#f59e0b';
    case 'hard':
      return '#ef4444';
    default:
      return '#6b7280';
  }
}

export function getDifficultyLabel(difficulty: string): string {
  switch (difficulty) {
    case 'easy':
      return 'Easy';
    case 'medium':
      return 'Medium';
    case 'hard':
      return 'Hard';
    default:
      return 'Unknown';
  }
}

export interface TaskFilter {
  category?: string;
  scheduleType?: ScheduleType;
  status?: 'active' | 'completed' | 'overdue';
  search?: string;
}

export interface TaskSort {
  field: 'dueDate' | 'points' | 'name' | 'streak';
  direction: 'asc' | 'desc';
}

export function filterTasks(
  tasks: (Chore & { completed?: boolean; scheduleState?: ScheduleState | null })[],
  filter: TaskFilter
): typeof tasks {
  return tasks.filter(task => {
    if (filter.category && task.category !== filter.category) {
      return false;
    }

    if (filter.scheduleType && task.scheduleType !== filter.scheduleType) {
      return false;
    }

    if (filter.status === 'completed' && !task.completed) {
      return false;
    }

    if (filter.status === 'active' && task.completed) {
      return false;
    }

    if (filter.status === 'overdue' && !task.scheduleState?.isOverdue) {
      return false;
    }

    if (filter.search) {
      const searchLower = filter.search.toLowerCase();
      const nameMatch = task.name.toLowerCase().includes(searchLower);
      const descMatch = task.description?.toLowerCase().includes(searchLower);
      const categoryMatch = task.category?.toLowerCase().includes(searchLower);

      if (!nameMatch && !descMatch && !categoryMatch) {
        return false;
      }
    }

    return true;
  });
}

export function sortTasks(
  tasks: (Chore & { completed?: boolean; scheduleState?: ScheduleState | null })[],
  sort: TaskSort
): typeof tasks {
  const sorted = [...tasks];

  sorted.sort((a, b) => {
    let comparison = 0;

    switch (sort.field) {
      case 'dueDate':
        const aDue = a.scheduleState?.nextDueDate || '';
        const bDue = b.scheduleState?.nextDueDate || '';
        comparison = aDue.localeCompare(bDue);
        break;

      case 'points':
        comparison = a.points - b.points;
        break;

      case 'name':
        comparison = a.name.localeCompare(b.name);
        break;

      case 'streak':
        const aStreak = a.scheduleState?.currentStreak || 0;
        const bStreak = b.scheduleState?.currentStreak || 0;
        comparison = aStreak - bStreak;
        break;
    }

    return sort.direction === 'asc' ? comparison : -comparison;
  });

  return sorted;
}
