import { motion, AnimatePresence } from 'framer-motion';
import { DayCell } from './DayCell';
import { WEEKDAY_LABELS, formatDateKey, type CalendarDay, type ChoreWithCompletion } from '@/lib/calendar-utils';
import { viewSwitchVariants } from '@/lib/animations';

interface MonthViewProps {
  days: CalendarDay[];
  choresByDate: Map<string, ChoreWithCompletion[]>;
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
  showPoints?: boolean;
}

export function MonthView({
  days,
  choresByDate,
  selectedDate,
  onDateSelect,
  showPoints = true,
}: MonthViewProps) {
  return (
    <motion.div
      variants={viewSwitchVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-2"
    >
      <div className="grid grid-cols-7 gap-2 mb-2">
        {WEEKDAY_LABELS.map((day) => (
          <div
            key={day}
            className="text-center text-sm font-semibold text-muted-foreground py-2"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        <AnimatePresence mode="popLayout">
          {days.map((day, index) => {
            const dateKey = formatDateKey(day.date);
            const chores = choresByDate.get(dateKey) || [];
            const isSelected = selectedDate
              ? day.date.toDateString() === selectedDate.toDateString()
              : false;

            return (
              <motion.div
                key={`${dateKey}-${index}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.01 }}
              >
                <DayCell
                  day={day}
                  chores={chores}
                  isSelected={isSelected}
                  onSelect={onDateSelect}
                  showPoints={showPoints}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
