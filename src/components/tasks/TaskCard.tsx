import { motion } from 'framer-motion';
import { Edit2, Trash2, Calendar, Flame, Circle, MoreVertical } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { taskCardVariants } from '@/lib/animations';
import {
  formatDueDate,
  getRecurrenceDisplay,
  getScheduleTypeColor,
  parseRecurrence,
  isOverdue,
  getOverdueDays,
} from '@/lib/task-utils';
import type { Chore, ScheduleState } from '@/db/schema';

export interface TaskCardProps {
  task: Chore & {
    completed?: boolean;
    scheduleState?: ScheduleState | null;
  };
  onComplete?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  disabled?: boolean;
}

export function TaskCard({
  task,
  onComplete,
  onEdit,
  onDelete,
  disabled = false,
}: TaskCardProps) {
  const recurrence = parseRecurrence(task.recurrence);
  const scheduleTypeColor = getScheduleTypeColor(task.scheduleType || 'none');
  const dueDate = task.scheduleState?.nextDueDate;
  const isTaskOverdue = isOverdue(dueDate || null);
  const overdueDays = getOverdueDays(dueDate || null);

  return (
    <motion.div
      variants={taskCardVariants}
      initial="initial"
      whileHover={disabled ? undefined : "hover"}
      whileTap={disabled ? undefined : "tap"}
      animate={task.completed ? "completed" : "initial"}
    >
      <Card
        className={cn(
          "relative overflow-hidden transition-all",
          task.completed && "opacity-70",
          isTaskOverdue && !task.completed && "border-destructive",
          disabled && "pointer-events-none opacity-50"
        )}
        style={{
          borderLeftWidth: '4px',
          borderLeftColor: task.color || scheduleTypeColor,
        }}
      >
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="flex items-start pt-0.5">
              <Checkbox
                checked={task.completed}
                onCheckedChange={onComplete}
                disabled={disabled}
                className="h-5 w-5"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <h3
                    className={cn(
                      "font-semibold text-base leading-tight",
                      task.completed && "line-through text-muted-foreground"
                    )}
                  >
                    {task.name}
                  </h3>
                  {task.description && (
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {task.description}
                    </p>
                  )}
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 -mr-2 shrink-0"
                    >
                      <MoreVertical className="h-4 w-4" />
                      <span className="sr-only">Open menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {onEdit && (
                      <DropdownMenuItem onClick={onEdit}>
                        <Edit2 className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                    )}
                    {onDelete && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={onDelete}
                          className="text-destructive"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-3">
                {task.points > 0 && (
                  <div className="flex items-center gap-1.5 text-xs font-medium text-primary">
                    <Circle className="h-3 w-3 fill-current" />
                    <span>{task.points} pts</span>
                  </div>
                )}

                {task.scheduleType !== 'none' && recurrence && (
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>{getRecurrenceDisplay(recurrence)}</span>
                  </div>
                )}

                {dueDate && (
                  <div
                    className={cn(
                      "flex items-center gap-1.5 text-xs font-medium",
                      isTaskOverdue && !task.completed
                        ? "text-destructive"
                        : "text-muted-foreground"
                    )}
                  >
                    {isTaskOverdue && !task.completed ? (
                      <Circle className="h-3 w-3 fill-destructive" />
                    ) : (
                      <Circle className="h-3 w-3" />
                    )}
                    <span>{formatDueDate(dueDate)}</span>
                  </div>
                )}

                {task.scheduleState && (task.scheduleState.currentStreak ?? 0) > 0 && (
                  <div className="flex items-center gap-1.5 text-xs font-medium text-orange-500">
                    <Flame className="h-3 w-3 fill-current" />
                    <span>{task.scheduleState.currentStreak} day streak</span>
                  </div>
                )}

                {task.category && (
                  <div className="text-xs text-muted-foreground px-2 py-0.5 bg-muted rounded">
                    {task.category}
                  </div>
                )}
              </div>

              {task.scheduleState?.lastCompletedAt && (
                <div className="text-xs text-muted-foreground mt-2">
                  Last completed{' '}
                  {new Date(task.scheduleState.lastCompletedAt).toLocaleDateString()}
                </div>
              )}

              {isTaskOverdue && !task.completed && overdueDays > 0 && (
                <div className="mt-2 text-xs font-medium text-destructive bg-destructive/10 px-2 py-1 rounded inline-block">
                  Overdue by {overdueDays} day{overdueDays !== 1 ? 's' : ''}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
