import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ViewSwitcher } from './ViewSwitcher';
import {
  formatMonthYear,
  formatWeekRange,
  formatDayDate,
} from '@/lib/calendar-utils';
import type { CalendarView } from '@/hooks/use-calendar';

interface CalendarHeaderProps {
  currentDate: Date;
  view: CalendarView;
  onViewChange: (view: CalendarView) => void;
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
}

export function CalendarHeader({
  currentDate,
  view,
  onViewChange,
  onPrevious,
  onNext,
  onToday,
}: CalendarHeaderProps) {
  const getDateLabel = () => {
    switch (view) {
      case 'month':
        return formatMonthYear(currentDate);
      case 'week':
        return formatWeekRange(currentDate);
      case 'day':
        return formatDayDate(currentDate);
    }
  };

  return (
    <div className="flex items-center justify-between gap-4 pb-4 border-b">
      <div className="flex items-center gap-3">
        <motion.h2
          key={getDateLabel()}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold tracking-tight"
        >
          {getDateLabel()}
        </motion.h2>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onToday}
          className="hidden sm:flex"
        >
          <CalendarIcon size={14} />
          Today
        </Button>

        <div className="flex items-center border rounded-lg">
          <Button
            variant="ghost"
            size="icon"
            onClick={onPrevious}
            className="rounded-r-none"
          >
            <ChevronLeft size={16} />
          </Button>
          <div className="w-px h-6 bg-border" />
          <Button
            variant="ghost"
            size="icon"
            onClick={onNext}
            className="rounded-l-none"
          >
            <ChevronRight size={16} />
          </Button>
        </div>

        <ViewSwitcher currentView={view} onViewChange={onViewChange} />
      </div>
    </div>
  );
}
