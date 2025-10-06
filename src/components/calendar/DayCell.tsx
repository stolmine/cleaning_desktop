import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { TaskIndicator } from './TaskIndicator';
import {
  calculateDayProgress,
  type CalendarDay,
  type ChoreWithCompletion,
} from '@/lib/calendar-utils';

interface DayCellProps {
  day: CalendarDay;
  chores: ChoreWithCompletion[];
  isSelected: boolean;
  onSelect: (date: Date) => void;
  showPoints?: boolean;
}

export function DayCell({
  day,
  chores,
  isSelected,
  onSelect,
  showPoints = true,
}: DayCellProps) {
  const { completed, total, points } = calculateDayProgress(chores);
  const hasChores = chores.length > 0;
  const allCompleted = hasChores && completed === total;

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(day.date)}
      className={cn(
        'min-h-[80px] p-2 border flex flex-col gap-1 rounded-lg transition-all',
        'hover:border-primary/50 hover:shadow-sm',
        day.isCurrentMonth ? 'bg-card' : 'bg-muted/30',
        day.isToday && 'ring-2 ring-primary bg-primary/5',
        isSelected && 'border-primary bg-primary/10',
        !day.isCurrentMonth && 'text-muted-foreground',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
      )}
    >
      <div className="flex items-center justify-between">
        <span
          className={cn(
            'text-sm font-medium',
            day.isToday && 'text-primary font-bold',
            allCompleted && 'text-success'
          )}
        >
          {day.dayNumber}
        </span>
        {showPoints && hasChores && (
          <span className="text-xs text-muted-foreground">
            {points}pts
          </span>
        )}
      </div>

      {hasChores && (
        <div className="flex flex-wrap gap-1 mt-auto">
          {chores.slice(0, 3).map((chore) => (
            <TaskIndicator
              key={chore.id}
              chore={chore}
              size="sm"
            />
          ))}
          {chores.length > 3 && (
            <div className="w-2 h-2 rounded-full bg-muted-foreground/50 flex items-center justify-center">
              <span className="text-[8px] text-white font-bold">
                +{chores.length - 3}
              </span>
            </div>
          )}
        </div>
      )}

      {hasChores && (
        <div className="mt-1">
          <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(completed / total) * 100}%` }}
              transition={{ duration: 0.3 }}
              className={cn(
                'h-full',
                allCompleted ? 'bg-success' : 'bg-primary'
              )}
            />
          </div>
        </div>
      )}
    </motion.button>
  );
}
