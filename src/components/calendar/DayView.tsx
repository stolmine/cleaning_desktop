import { motion } from 'framer-motion';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Clock, Trophy, Target } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TaskIndicator } from './TaskIndicator';
import { useCompleteChore, useDeleteCompletion } from '@/hooks/use-completions';
import {
  formatDayDate,
  calculateDayProgress,
  getTaskStatusLabel,
  type ChoreWithCompletion,
} from '@/lib/calendar-utils';
import { viewSwitchVariants, listItemVariants } from '@/lib/animations';

interface DayViewProps {
  date: Date;
  chores: ChoreWithCompletion[];
}

export function DayView({ date, chores }: DayViewProps) {
  const completeChore = useCompleteChore();
  const deleteCompletion = useDeleteCompletion();

  const { completed, total, points, percentage } =
    calculateDayProgress(chores);

  const handleToggleChore = async (chore: ChoreWithCompletion) => {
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

  const scheduledChores = chores.filter(
    (c) => c.scheduleType !== 'none' && !c.completed
  );
  const completedChores = chores.filter((c) => c.completed);
  const optionalChores = chores.filter(
    (c) => c.scheduleType === 'none' && !c.completed
  );

  return (
    <motion.div
      variants={viewSwitchVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-6"
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">{formatDayDate(date)}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted">
              <div className="p-2 rounded-full bg-primary/10">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {completed}/{total}
                </div>
                <div className="text-xs text-muted-foreground">
                  Tasks Completed
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted">
              <div className="p-2 rounded-full bg-success/10">
                <Trophy className="w-5 h-5 text-success" />
              </div>
              <div>
                <div className="text-2xl font-bold">{points}</div>
                <div className="text-xs text-muted-foreground">
                  Points Earned
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted">
              <div className="p-2 rounded-full bg-primary/10">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">{percentage}%</div>
                <div className="text-xs text-muted-foreground">Progress</div>
              </div>
            </div>
          </div>

          {total > 0 && (
            <div className="mt-4">
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 0.5 }}
                  className={cn(
                    'h-full',
                    percentage === 100 ? 'bg-success' : 'bg-primary'
                  )}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {scheduledChores.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center justify-between">
                <span>Scheduled Tasks</span>
                <span className="text-sm font-normal text-muted-foreground">
                  {scheduledChores.length}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {scheduledChores.map((chore, index) => (
                <motion.div
                  key={`scheduled-${chore.id}-${index}`}
                  custom={index}
                  variants={listItemVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex items-start gap-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors"
                >
                  <Checkbox
                    checked={false}
                    onCheckedChange={() => handleToggleChore(chore)}
                    className="mt-1"
                  />
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-center gap-2">
                      <TaskIndicator chore={chore} size="md" />
                      <span className="font-medium">{chore.name}</span>
                    </div>
                    {chore.description && (
                      <p className="text-sm text-muted-foreground">
                        {chore.description}
                      </p>
                    )}
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{chore.points} points</span>
                      {chore.estimatedDuration && (
                        <>
                          <span>•</span>
                          <span>{chore.estimatedDuration} min</span>
                        </>
                      )}
                      <span>•</span>
                      <span>{getTaskStatusLabel(chore)}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        )}

        {completedChores.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center justify-between">
                <span>Completed</span>
                <span className="text-sm font-normal text-muted-foreground">
                  {completedChores.length}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {completedChores.map((chore, index) => (
                <motion.div
                  key={`completed-${chore.id}-${index}`}
                  custom={index}
                  variants={listItemVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex items-start gap-3 p-3 rounded-lg border bg-success/5"
                >
                  <Checkbox
                    checked={true}
                    onCheckedChange={() => handleToggleChore(chore)}
                    className="mt-1"
                  />
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-center gap-2">
                      <TaskIndicator chore={chore} size="md" />
                      <span className="font-medium line-through text-muted-foreground">
                        {chore.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{chore.points} points</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        )}

        {optionalChores.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center justify-between">
                <span>Optional Tasks</span>
                <span className="text-sm font-normal text-muted-foreground">
                  {optionalChores.length}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {optionalChores.map((chore, index) => (
                <motion.div
                  key={`optional-${chore.id}-${index}`}
                  custom={index}
                  variants={listItemVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex items-start gap-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors"
                >
                  <Checkbox
                    checked={false}
                    onCheckedChange={() => handleToggleChore(chore)}
                    className="mt-1"
                  />
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-center gap-2">
                      <TaskIndicator chore={chore} size="md" />
                      <span className="font-medium">{chore.name}</span>
                    </div>
                    {chore.description && (
                      <p className="text-sm text-muted-foreground">
                        {chore.description}
                      </p>
                    )}
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{chore.points} points</span>
                      {chore.estimatedDuration && (
                        <>
                          <span>•</span>
                          <span>{chore.estimatedDuration} min</span>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>

      {chores.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="p-4 rounded-full bg-muted mb-4">
              <Clock className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No tasks for this day</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Add a task to get started
            </p>
            <Button>
              <Plus size={16} />
              Add Task
            </Button>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
}
