import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { subDays, format } from 'date-fns';
import { TodaySummary } from './TodaySummary';
import { MetricsGrid } from './MetricsGrid';
import { ProgressCharts } from './ProgressCharts';
import { StreakDisplay } from './StreakDisplay';
import { ActivityFeed } from './ActivityFeed';
import { QuickStats } from './QuickStats';
import { TimePeriodSelector, TimePeriod } from './TimePeriodSelector';
import { useTodayProgress } from '@/hooks/use-progress';
import { useChores } from '@/hooks/use-chores';
import { useCompletionsForDate } from '@/hooks/use-completions';
import { useSettings } from '@/hooks/use-settings';
import {
  calculateWeeklyStats,
  calculateStreak,
  getTopChores,
  generateHeatmapData,
  getRecentActivity,
  calculateCompletionRateTimeSeries,
  calculateTrend,
} from '@/lib/statistics';
import { useDebug } from '@/hooks/use-debug';

export function Dashboard() {
  const debugRef = useDebug({
    componentName: 'Dashboard',
    borderColor: 'purple',
  });
  const [timePeriod, setTimePeriod] = useState<TimePeriod>('today');

  // Use useMemo to prevent creating new Date on every render
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0); // Normalize to start of day
    return d;
  }, []);
  const { data: todayProgress, isLoading: progressLoading } = useTodayProgress();
  const { data: chores = [], isLoading: choresLoading } = useChores();
  const { data: todayCompletions = [] } = useCompletionsForDate(today);
  const { data: settings } = useSettings();

  const trackingMode =
    (settings?.tracking_mode as 'point' | 'schedule' | 'hybrid') || 'hybrid';
  const dailyGoal = settings?.daily_point_goal || 60;

  const allCompletions = useMemo(() => {
    const days = timePeriod === 'week' ? 7 : timePeriod === 'month' ? 30 : 365;
    return Array.from({ length: days }, (_, i) => {
      const date = subDays(today, i);
      return { date: format(date, 'yyyy-MM-dd'), completions: [] };
    }).flatMap((d) => d.completions);
  }, [timePeriod, today]);

  const weeklyStats = useMemo(
    () => calculateWeeklyStats(todayCompletions, chores, today),
    [todayCompletions, chores, today]
  );

  const streakInfo = useMemo(() => {
    const streak = calculateStreak(todayCompletions);
    return {
      current: streak.current,
      longest: streak.longest,
      nextMilestone: 7,
      milestoneProgress: 0,
    };
  }, [todayCompletions]);

  const topChores = useMemo(
    () => getTopChores(todayCompletions, chores, 5),
    [todayCompletions, chores]
  );

  const heatmapData = useMemo(
    () => generateHeatmapData(todayCompletions, 30),
    [todayCompletions]
  );

  const recentActivity = useMemo(
    () => getRecentActivity(todayCompletions, chores, 10),
    [todayCompletions, chores]
  );

  const weeklyData = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const date = subDays(today, 6 - i);
      const dateStr = format(date, 'yyyy-MM-dd');
      return {
        date: dateStr,
        pointsEarned: 0,
        tasksCompleted: 0,
        completionRate: 0,
      };
    });
  }, [today]);

  const monthlyData = useMemo(
    () => calculateCompletionRateTimeSeries(todayCompletions, chores, 30),
    [todayCompletions, chores]
  );

  const yesterdayPoints = 0;
  const lastWeekPoints = 0;

  const trends = {
    points: calculateTrend(todayProgress?.pointsEarned || 0, yesterdayPoints),
    tasks: calculateTrend(todayProgress?.completedChores || 0, 0),
  };

  const totalCompletions = todayCompletions.length;
  const totalPoints = todayCompletions.reduce((sum, c) => sum + c.pointsEarned, 0);
  const avgDailyCompletions = totalCompletions / 30;
  const mostConsistentTask =
    topChores[0]?.choreName || 'No tasks completed yet';

  const upcomingTasks = chores.length - (todayProgress?.completedChores || 0);
  const overdueTasks = 0;

  if (progressLoading || choresLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!todayProgress) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <p className="text-muted-foreground">No progress data available</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={debugRef} className="flex-1 flex flex-col">
      <div className="container mx-auto p-6 space-y-6 overflow-auto">
        <div className="flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h1 className="text-4xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Track your progress and achievements
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <TimePeriodSelector selected={timePeriod} onChange={setTimePeriod} />
        </motion.div>
      </div>

      <TodaySummary progress={todayProgress} trackingMode={trackingMode} />

      <MetricsGrid
        todayPoints={todayProgress.pointsEarned}
        weeklyPoints={weeklyStats.totalPoints}
        tasksCompleted={todayProgress.completedChores}
        weeklyTasks={weeklyStats.totalTasks}
        currentStreak={streakInfo.current}
        upcomingTasks={upcomingTasks}
        overdueTasks={overdueTasks}
        trends={trends}
      />

      <ProgressCharts
        weeklyData={weeklyData}
        monthlyData={monthlyData}
        heatmapData={heatmapData}
        dailyGoal={dailyGoal}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StreakDisplay streak={streakInfo} />
        <ActivityFeed activities={recentActivity} limit={10} />
      </div>

      <QuickStats
        totalCompletions={totalCompletions}
        totalPoints={totalPoints}
        avgDailyCompletions={avgDailyCompletions}
        mostConsistentTask={mostConsistentTask}
      />
      </div>
    </div>
  );
}
