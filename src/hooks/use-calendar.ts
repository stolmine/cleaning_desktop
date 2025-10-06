import { useState, useMemo, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { choreApi } from '../lib/api';
import {
  generateCalendarDays,
  generateWeekDays,
  addMonths,
  addWeeks,
  addDays,
  formatDateKey,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  type CalendarDay,
  type ChoreWithCompletion,
} from '../lib/calendar-utils';

export type CalendarView = 'month' | 'week' | 'day';

interface UseCalendarOptions {
  initialDate?: Date;
  initialView?: CalendarView;
}

interface UseCalendarReturn {
  currentDate: Date;
  selectedDate: Date | null;
  view: CalendarView;
  calendarDays: CalendarDay[];
  choresByDate: Map<string, ChoreWithCompletion[]>;
  isLoading: boolean;
  setView: (view: CalendarView) => void;
  setSelectedDate: (date: Date | null) => void;
  goToToday: () => void;
  goToNextPeriod: () => void;
  goToPreviousPeriod: () => void;
  goToDate: (date: Date) => void;
  getChoresForDate: (date: Date) => ChoreWithCompletion[];
}

export function useCalendar(options: UseCalendarOptions = {}): UseCalendarReturn {
  const { initialDate = new Date(), initialView = 'month' } = options;

  const [currentDate, setCurrentDate] = useState(initialDate);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [view, setView] = useState<CalendarView>(initialView);

  const dateRange = useMemo(() => {
    switch (view) {
      case 'month':
        return {
          start: startOfMonth(currentDate),
          end: endOfMonth(currentDate),
        };
      case 'week':
        return {
          start: startOfWeek(currentDate),
          end: endOfWeek(currentDate),
        };
      case 'day':
        return {
          start: currentDate,
          end: currentDate,
        };
    }
  }, [currentDate, view]);

  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    switch (view) {
      case 'month':
        return generateCalendarDays(year, month, selectedDate);
      case 'week':
        return generateWeekDays(currentDate);
      case 'day':
        return [{
          date: currentDate,
          isCurrentMonth: true,
          isToday: false,
          isSelected: true,
          dayNumber: currentDate.getDate(),
        }];
    }
  }, [currentDate, selectedDate, view]);

  const visibleDates = useMemo(() => {
    const dates: Date[] = [];

    if (view === 'month') {
      const start = new Date(dateRange.start);
      start.setDate(start.getDate() - start.getDay());

      for (let i = 0; i < 42; i++) {
        const date = new Date(start);
        date.setDate(start.getDate() + i);
        dates.push(date);
      }
    } else if (view === 'week') {
      const start = startOfWeek(currentDate);
      for (let i = 0; i < 7; i++) {
        const date = new Date(start);
        date.setDate(start.getDate() + i);
        dates.push(date);
      }
    } else {
      dates.push(currentDate);
    }

    return dates;
  }, [currentDate, view, dateRange]);

  const { data: choresByDateArray = [], isLoading } = useQuery({
    queryKey: ['chores-calendar', visibleDates.map(d => formatDateKey(d))],
    queryFn: async () => {
      const results = await Promise.all(
        visibleDates.map(async (date) => ({
          date: formatDateKey(date),
          chores: await choreApi.getForDate(date),
        }))
      );
      return results;
    },
    staleTime: 1000 * 60,
  });

  const choresByDate = useMemo(() => {
    const map = new Map<string, ChoreWithCompletion[]>();
    choresByDateArray.forEach(({ date, chores }) => {
      map.set(date, chores);
    });
    return map;
  }, [choresByDateArray]);

  const goToToday = useCallback(() => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  }, []);

  const goToNextPeriod = useCallback(() => {
    switch (view) {
      case 'month':
        setCurrentDate((prev) => addMonths(prev, 1));
        break;
      case 'week':
        setCurrentDate((prev) => addWeeks(prev, 1));
        break;
      case 'day':
        setCurrentDate((prev) => addDays(prev, 1));
        break;
    }
  }, [view]);

  const goToPreviousPeriod = useCallback(() => {
    switch (view) {
      case 'month':
        setCurrentDate((prev) => addMonths(prev, -1));
        break;
      case 'week':
        setCurrentDate((prev) => addWeeks(prev, -1));
        break;
      case 'day':
        setCurrentDate((prev) => addDays(prev, -1));
        break;
    }
  }, [view]);

  const goToDate = useCallback((date: Date) => {
    setCurrentDate(date);
    setSelectedDate(date);
  }, []);

  const getChoresForDate = useCallback(
    (date: Date): ChoreWithCompletion[] => {
      return choresByDate.get(formatDateKey(date)) || [];
    },
    [choresByDate]
  );

  return {
    currentDate,
    selectedDate,
    view,
    calendarDays,
    choresByDate,
    isLoading,
    setView,
    setSelectedDate,
    goToToday,
    goToNextPeriod,
    goToPreviousPeriod,
    goToDate,
    getChoresForDate,
  };
}
