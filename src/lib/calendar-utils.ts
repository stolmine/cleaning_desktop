import type { Chore } from '../db/schema';

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  dayNumber: number;
}

export interface ChoreWithCompletion extends Chore {
  completed?: boolean;
  completionId?: string;
  isOverdue?: boolean;
  isScheduled?: boolean;
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

export function generateCalendarDays(
  year: number,
  month: number,
  selectedDate?: Date | null
): CalendarDay[] {
  const days: CalendarDay[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const daysInMonth = getDaysInMonth(year, month);
  const firstDayOfWeek = getFirstDayOfMonth(year, month);

  const prevMonth = month === 0 ? 11 : month - 1;
  const prevYear = month === 0 ? year - 1 : year;
  const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);

  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    const date = new Date(prevYear, prevMonth, daysInPrevMonth - i);
    days.push({
      date,
      isCurrentMonth: false,
      isToday: isSameDay(date, today),
      isSelected: selectedDate ? isSameDay(date, selectedDate) : false,
      dayNumber: daysInPrevMonth - i,
    });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    days.push({
      date,
      isCurrentMonth: true,
      isToday: isSameDay(date, today),
      isSelected: selectedDate ? isSameDay(date, selectedDate) : false,
      dayNumber: day,
    });
  }

  const remainingDays = 42 - days.length;
  const nextMonth = month === 11 ? 0 : month + 1;
  const nextYear = month === 11 ? year + 1 : year;

  for (let day = 1; day <= remainingDays; day++) {
    const date = new Date(nextYear, nextMonth, day);
    days.push({
      date,
      isCurrentMonth: false,
      isToday: isSameDay(date, today),
      isSelected: selectedDate ? isSameDay(date, selectedDate) : false,
      dayNumber: day,
    });
  }

  return days;
}

export function generateWeekDays(startDate: Date): CalendarDay[] {
  const days: CalendarDay[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const weekStart = startOfWeek(startDate);

  for (let i = 0; i < 7; i++) {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + i);

    days.push({
      date,
      isCurrentMonth: true,
      isToday: isSameDay(date, today),
      isSelected: isSameDay(date, startDate),
      dayNumber: date.getDate(),
    });
  }

  return days;
}

export function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

export function isToday(date: Date): boolean {
  const today = new Date();
  return isSameDay(date, today);
}

export function isOverdue(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const checkDate = new Date(date);
  checkDate.setHours(0, 0, 0, 0);
  return checkDate < today;
}

export function startOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day;
  return new Date(d.setDate(diff));
}

export function endOfWeek(date: Date): Date {
  const d = startOfWeek(date);
  d.setDate(d.getDate() + 6);
  return d;
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function endOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function addWeeks(date: Date, weeks: number): Date {
  return addDays(date, weeks * 7);
}

export function addMonths(date: Date, months: number): Date {
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
}

export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatMonthYear(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatWeekRange(startDate: Date): string {
  const endDate = endOfWeek(startDate);

  if (startDate.getMonth() === endDate.getMonth()) {
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(startDate) + ' - ' + endDate.getDate();
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(startDate) + ' - ' + new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(endDate);
}

export function formatDayDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatShortDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function getChoresForDate(
  chores: ChoreWithCompletion[]
): ChoreWithCompletion[] {
  return chores;
}

export function calculateDayProgress(chores: ChoreWithCompletion[]): {
  total: number;
  completed: number;
  percentage: number;
  points: number;
  totalPoints: number;
} {
  const total = chores.length;
  const completed = chores.filter((c) => c.completed).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  const points = chores
    .filter((c) => c.completed)
    .reduce((sum, c) => sum + c.points, 0);
  const totalPoints = chores.reduce((sum, c) => sum + c.points, 0);

  return { total, completed, percentage, points, totalPoints };
}

export function calculateMonthProgress(
  choresByDate: Map<string, ChoreWithCompletion[]>
): {
  totalChores: number;
  completedChores: number;
  percentage: number;
  totalPoints: number;
  earnedPoints: number;
} {
  let totalChores = 0;
  let completedChores = 0;
  let totalPoints = 0;
  let earnedPoints = 0;

  choresByDate.forEach((chores) => {
    totalChores += chores.length;
    const completed = chores.filter((c) => c.completed);
    completedChores += completed.length;
    totalPoints += chores.reduce((sum, c) => sum + c.points, 0);
    earnedPoints += completed.reduce((sum, c) => sum + c.points, 0);
  });

  const percentage = totalChores > 0 ? Math.round((completedChores / totalChores) * 100) : 0;

  return { totalChores, completedChores, percentage, totalPoints, earnedPoints };
}

export function getTaskStatusColor(chore: ChoreWithCompletion): string {
  if (chore.completed) return 'hsl(var(--task-completed))';
  if (chore.isOverdue) return 'hsl(var(--task-overdue))';
  if (chore.scheduleType === 'none') return 'hsl(var(--task-bonus))';
  return 'hsl(var(--task-scheduled))';
}

export function getTaskStatusLabel(chore: ChoreWithCompletion): string {
  if (chore.completed) return 'Completed';
  if (chore.isOverdue) return 'Overdue';
  if (chore.scheduleType === 'none') return 'Optional';
  return 'Scheduled';
}

export const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const WEEKDAY_LABELS_SHORT = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
