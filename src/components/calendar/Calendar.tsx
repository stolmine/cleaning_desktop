import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarHeader } from './CalendarHeader';
import { MonthView } from './MonthView';
import { WeekView } from './WeekView';
import { DayView } from './DayView';
import { useCalendar } from '@/hooks/use-calendar';
import { Card } from '@/components/ui/card';
import { useDebug } from '@/hooks/use-debug';

interface CalendarProps {
  initialDate?: Date;
  onDateSelect?: (date: Date) => void;
}

export function Calendar({ initialDate, onDateSelect }: CalendarProps) {
  const debugRef = useDebug({
    componentName: 'Calendar',
    borderColor: 'purple',
  });
  const {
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
    getChoresForDate,
  } = useCalendar({ initialDate });

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    if (onDateSelect) {
      onDateSelect(date);
    }
    if (view === 'month') {
      setView('day');
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToPreviousPeriod();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToNextPeriod();
      } else if (event.key === 't' && event.metaKey) {
        event.preventDefault();
        goToToday();
      } else if (event.key === 'm' && event.metaKey) {
        event.preventDefault();
        setView('month');
      } else if (event.key === 'w' && event.metaKey) {
        event.preventDefault();
        setView('week');
      } else if (event.key === 'd' && event.metaKey) {
        event.preventDefault();
        setView('day');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNextPeriod, goToPreviousPeriod, goToToday, setView]);

  return (
    <div ref={debugRef} className="space-y-6">
      <CalendarHeader
        currentDate={currentDate}
        view={view}
        onViewChange={setView}
        onPrevious={goToPreviousPeriod}
        onNext={goToNextPeriod}
        onToday={goToToday}
      />

      {isLoading ? (
        <Card className="p-12">
          <div className="flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full"
            />
          </div>
        </Card>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {view === 'month' && (
              <MonthView
                days={calendarDays}
                choresByDate={choresByDate}
                selectedDate={selectedDate}
                onDateSelect={handleDateSelect}
              />
            )}

            {view === 'week' && (
              <WeekView
                days={calendarDays}
                choresByDate={choresByDate}
                selectedDate={selectedDate}
                onDateSelect={handleDateSelect}
              />
            )}

            {view === 'day' && (
              <DayView
                date={selectedDate || currentDate}
                chores={getChoresForDate(selectedDate || currentDate)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      )}

      <div className="text-xs text-muted-foreground text-center pt-4 border-t">
        <p>
          Keyboard shortcuts: ← → to navigate, Cmd+T for today, Cmd+M/W/D to
          switch views
        </p>
      </div>
    </div>
  );
}
