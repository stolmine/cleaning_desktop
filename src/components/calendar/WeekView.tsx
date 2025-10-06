import { motion } from 'framer-motion';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { TaskIndicator } from './TaskIndicator';
import { useCompleteChore, useDeleteCompletion } from '@/hooks/use-completions';
import {
  WEEKDAY_LABELS,
  formatDateKey,
  calculateDayProgress,
  type CalendarDay,
  type ChoreWithCompletion,
} from '@/lib/calendar-utils';
import { viewSwitchVariants } from '@/lib/animations';

interface WeekViewProps {
  days: CalendarDay[];
  choresByDate: Map<string, ChoreWithCompletion[]>;
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
}

export function WeekView({
  days,
  choresByDate,
  selectedDate,
  onDateSelect,
}: WeekViewProps) {
  const completeChore = useCompleteChore();
  const deleteCompletion = useDeleteCompletion();

  const handleToggleChore = async (chore: ChoreWithCompletion, date: Date) => {
    if (chore.completed && chore.completionId) {
      await deleteCompletion.mutateAsync(chore.completionId);
    } else {
      await completeChore.mutateAsync({
        choreId: chore.id,
        pointsEarned: chore.points,
        completedAt: date.toISOString(),
      } as any);
    }
  };

  return (
    <motion.div
      variants={viewSwitchVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-4"
    >
      <div className="grid grid-cols-7 gap-3">
        {days.map((day, index) => {
          const dateKey = formatDateKey(day.date);
          const chores = choresByDate.get(dateKey) || [];
          const { completed, total, points } = calculateDayProgress(chores);
          const isSelected = selectedDate
            ? day.date.toDateString() === selectedDate.toDateString()
            : false;

          return (
            <motion.div
              key={dateKey}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                'rounded-lg border p-3 space-y-3',
                day.isToday && 'ring-2 ring-primary bg-primary/5',
                isSelected && 'border-primary bg-primary/10'
              )}
            >
              <button
                onClick={() => onDateSelect(day.date)}
                className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="text-xs text-muted-foreground">
                      {WEEKDAY_LABELS[day.date.getDay()]}
                    </div>
                    <div className={cn(
                      'text-lg font-bold',
                      day.isToday && 'text-primary'
                    )}>
                      {day.dayNumber}
                    </div>
                  </div>
                  {total > 0 && (
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">
                        {completed}/{total}
                      </div>
                      <div className="text-sm font-medium">
                        {points}pts
                      </div>
                    </div>
                  )}
                </div>

                {total > 0 && (
                  <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(completed / total) * 100}%` }}
                      transition={{ duration: 0.3 }}
                      className={cn(
                        'h-full',
                        completed === total ? 'bg-success' : 'bg-primary'
                      )}
                    />
                  </div>
                )}
              </button>

              <div className="space-y-2">
                {chores.map((chore, choreIndex) => (
                  <motion.div
                    key={`${dateKey}-${chore.id}-${choreIndex}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-start gap-2 p-2 rounded-md hover:bg-accent/50 transition-colors group"
                  >
                    <Checkbox
                      checked={chore.completed || false}
                      onCheckedChange={() => handleToggleChore(chore, day.date)}
                      className="mt-0.5"
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center gap-1.5">
                        <TaskIndicator chore={chore} size="sm" />
                        <span className={cn(
                          'text-xs font-medium truncate',
                          chore.completed && 'line-through text-muted-foreground'
                        )}>
                          {chore.name}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {chore.points}pts
                      </div>
                    </div>
                  </motion.div>
                ))}

                {chores.length === 0 && (
                  <div className="text-xs text-muted-foreground text-center py-4">
                    No tasks
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
