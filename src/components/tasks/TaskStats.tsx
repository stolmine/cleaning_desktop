import { CheckCircle2, Circle, Flame, Trophy } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Chore, ScheduleState } from '@/db/schema';

export interface TaskStatsProps {
  tasks: (Chore & {
    completed?: boolean;
    scheduleState?: ScheduleState | null;
  })[];
}

export function TaskStats({ tasks }: TaskStatsProps) {
  const totalTasks = tasks.length;
  const completedToday = tasks.filter((t) => t.completed).length;
  const totalPoints = tasks.reduce((sum, t) => sum + t.points, 0);
  const pointsEarned = tasks
    .filter((t) => t.completed)
    .reduce((sum, t) => sum + t.points, 0);
  const activeStreaks = tasks.filter(
    (t) => t.scheduleState && (t.scheduleState.currentStreak ?? 0) > 0
  ).length;
  const longestStreak = Math.max(
    0,
    ...tasks.map((t) => t.scheduleState?.currentStreak ?? 0)
  );

  const completionRate =
    totalTasks > 0 ? Math.round((completedToday / totalTasks) * 100) : 0;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Completed</CardTitle>
          <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {completedToday}/{totalTasks}
          </div>
          <p className="text-xs text-muted-foreground">
            {completionRate}% completion rate
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Points</CardTitle>
          <Circle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {pointsEarned}/{totalPoints}
          </div>
          <p className="text-xs text-muted-foreground">Points earned today</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Streaks</CardTitle>
          <Flame className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{activeStreaks}</div>
          <p className="text-xs text-muted-foreground">
            Tasks with ongoing streaks
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Best Streak</CardTitle>
          <Trophy className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{longestStreak}</div>
          <p className="text-xs text-muted-foreground">
            {longestStreak === 1 ? 'day' : 'days'}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
