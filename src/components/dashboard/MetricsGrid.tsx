import { MetricCard } from './MetricCard';
import { TrendingUp, CheckCircle2, Flame, Calendar } from 'lucide-react';

interface MetricsGridProps {
  todayPoints: number;
  weeklyPoints: number;
  tasksCompleted: number;
  weeklyTasks: number;
  currentStreak: number;
  upcomingTasks: number;
  overdueTasks?: number;
  trends?: {
    points: { value: number; direction: 'up' | 'down' | 'neutral'; percentage: number };
    tasks: { value: number; direction: 'up' | 'down' | 'neutral'; percentage: number };
  };
}

export function MetricsGrid({
  todayPoints,
  weeklyPoints,
  tasksCompleted,
  weeklyTasks,
  currentStreak,
  upcomingTasks,
  overdueTasks = 0,
  trends,
}: MetricsGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard
        title="Total Points"
        value={todayPoints}
        subtitle={`${weeklyPoints} this week`}
        icon={<TrendingUp className="w-5 h-5" />}
        trend={trends?.points}
        delay={0}
      />

      <MetricCard
        title="Tasks Completed"
        value={tasksCompleted}
        subtitle={`${weeklyTasks} this week`}
        icon={<CheckCircle2 className="w-5 h-5" />}
        trend={trends?.tasks}
        delay={0.1}
      />

      <MetricCard
        title="Current Streak"
        value={`${currentStreak} days`}
        subtitle={currentStreak > 0 ? 'Keep it going!' : 'Start today!'}
        icon={<Flame className="w-5 h-5" />}
        delay={0.2}
        className={currentStreak > 0 ? 'border-amber-500/30 bg-amber-50/5' : ''}
      />

      <MetricCard
        title="Upcoming Tasks"
        value={upcomingTasks}
        subtitle={overdueTasks > 0 ? `${overdueTasks} overdue` : 'All on track'}
        icon={<Calendar className="w-5 h-5" />}
        delay={0.3}
        className={overdueTasks > 0 ? 'border-red-500/30 bg-red-50/5' : ''}
      />
    </div>
  );
}
