/**
 * Habit Statistics Chart Example
 * Stack: React + Recharts + Framer Motion
 *
 * Shows various chart types for habit tracking analytics:
 * - Line chart: Progress over time
 * - Bar chart: Weekly completion counts
 * - Pie chart: Habit distribution
 * - Area chart: Cumulative progress
 */

import { useMemo } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { motion } from 'framer-motion';
import { format, subDays, eachDayOfInterval, startOfWeek, endOfWeek } from 'date-fns';

interface Habit {
  id: number;
  name: string;
  color: string;
}

interface Completion {
  id: number;
  habitId: number;
  date: string;
}

interface HabitStatisticsProps {
  habits: Habit[];
  completions: Completion[];
  days?: number; // Number of days to show (default 30)
}

export function HabitStatistics({
  habits,
  completions,
  days = 30,
}: HabitStatisticsProps) {
  // Generate date range
  const dateRange = useMemo(() => {
    const end = new Date();
    const start = subDays(end, days - 1);
    return eachDayOfInterval({ start, end });
  }, [days]);

  // Line chart data: Daily completions per habit
  const lineChartData = useMemo(() => {
    return dateRange.map((date) => {
      const dateStr = format(date, 'yyyy-MM-dd');
      const dayCompletions = completions.filter((c) => c.date === dateStr);

      const dataPoint: any = {
        date: format(date, 'MMM d'),
        fullDate: dateStr,
      };

      habits.forEach((habit) => {
        dataPoint[habit.name] = dayCompletions.filter(
          (c) => c.habitId === habit.id
        ).length;
      });

      return dataPoint;
    });
  }, [dateRange, completions, habits]);

  // Bar chart data: Weekly totals
  const weeklyData = useMemo(() => {
    const weeks: { [key: string]: any } = {};

    completions.forEach((completion) => {
      const date = new Date(completion.date);
      const weekStart = startOfWeek(date);
      const weekKey = format(weekStart, 'MMM d');

      if (!weeks[weekKey]) {
        weeks[weekKey] = { week: weekKey };
        habits.forEach((habit) => {
          weeks[weekKey][habit.name] = 0;
        });
      }

      const habit = habits.find((h) => h.id === completion.habitId);
      if (habit) {
        weeks[weekKey][habit.name]++;
      }
    });

    return Object.values(weeks).slice(-8); // Last 8 weeks
  }, [completions, habits]);

  // Pie chart data: Total completions per habit
  const pieData = useMemo(() => {
    return habits.map((habit) => ({
      name: habit.name,
      value: completions.filter((c) => c.habitId === habit.id).length,
      color: habit.color,
    }));
  }, [habits, completions]);

  // Area chart data: Cumulative progress
  const cumulativeData = useMemo(() => {
    const cumulative: { [habitId: number]: number } = {};
    habits.forEach((h) => (cumulative[h.id] = 0));

    return dateRange.map((date) => {
      const dateStr = format(date, 'yyyy-MM-dd');
      const dayCompletions = completions.filter((c) => c.date === dateStr);

      dayCompletions.forEach((c) => {
        cumulative[c.habitId]++;
      });

      const dataPoint: any = {
        date: format(date, 'MMM d'),
      };

      habits.forEach((habit) => {
        dataPoint[habit.name] = cumulative[habit.id];
      });

      return dataPoint;
    });
  }, [dateRange, completions, habits]);

  // Calculate statistics
  const stats = useMemo(() => {
    const total = completions.length;
    const thisWeek = completions.filter((c) => {
      const date = new Date(c.date);
      const weekStart = startOfWeek(new Date());
      return date >= weekStart;
    }).length;

    const bestStreak = calculateBestStreak(completions);
    const currentStreak = calculateCurrentStreak(completions);

    return {
      total,
      thisWeek,
      bestStreak,
      currentStreak,
      average: (total / days).toFixed(1),
    };
  }, [completions, days]);

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload) return null;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border border-gray-200 rounded-lg shadow-lg p-3"
      >
        <p className="font-semibold text-gray-900 mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-gray-600">{entry.name}:</span>
            <span className="font-medium">{entry.value}</span>
          </div>
        ))}
      </motion.div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Total', value: stats.total, icon: '📊' },
          { label: 'This Week', value: stats.thisWeek, icon: '📅' },
          { label: 'Current Streak', value: `${stats.currentStreak}d`, icon: '🔥' },
          { label: 'Best Streak', value: `${stats.bestStreak}d`, icon: '⭐' },
          { label: 'Daily Avg', value: stats.average, icon: '📈' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-4 shadow-sm"
          >
            <div className="text-2xl mb-1">{stat.icon}</div>
            <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Line Chart: Daily Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          Daily Progress ({days} days)
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={lineChartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="date"
              stroke="#9ca3af"
              style={{ fontSize: 12 }}
            />
            <YAxis stroke="#9ca3af" style={{ fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            {habits.map((habit) => (
              <Line
                key={habit.id}
                type="monotone"
                dataKey={habit.name}
                stroke={habit.color}
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Two column layout for remaining charts */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Bar Chart: Weekly Totals */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Weekly Totals
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="week"
                stroke="#9ca3af"
                style={{ fontSize: 12 }}
              />
              <YAxis stroke="#9ca3af" style={{ fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              {habits.map((habit) => (
                <Bar
                  key={habit.id}
                  dataKey={habit.name}
                  fill={habit.color}
                  radius={[8, 8, 0, 0]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie Chart: Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Habit Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomLabel}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Area Chart: Cumulative Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          Cumulative Progress
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={cumulativeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="date"
              stroke="#9ca3af"
              style={{ fontSize: 12 }}
            />
            <YAxis stroke="#9ca3af" style={{ fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            {habits.map((habit, index) => (
              <Area
                key={habit.id}
                type="monotone"
                dataKey={habit.name}
                stackId="1"
                stroke={habit.color}
                fill={habit.color}
                fillOpacity={0.6}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Heatmap-style Calendar View */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          Activity Heatmap
        </h3>
        <div className="grid grid-cols-7 gap-2">
          {dateRange.map((date, index) => {
            const dateStr = format(date, 'yyyy-MM-dd');
            const count = completions.filter((c) => c.date === dateStr).length;
            const intensity = Math.min(count / 3, 1); // Max 3 for full intensity

            return (
              <motion.div
                key={dateStr}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.01 }}
                whileHover={{ scale: 1.2, zIndex: 10 }}
                className="aspect-square rounded-lg cursor-pointer relative group"
                style={{
                  backgroundColor:
                    count === 0
                      ? '#f3f4f6'
                      : `rgba(59, 130, 246, ${0.2 + intensity * 0.8})`,
                }}
                title={`${format(date, 'MMM d')}: ${count} completions`}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-black text-white text-xs px-2 py-1 rounded shadow-lg">
                    {count}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        <div className="flex items-center justify-between mt-4 text-sm text-gray-600">
          <span>Less</span>
          <div className="flex gap-1">
            {[0, 0.25, 0.5, 0.75, 1].map((intensity, index) => (
              <div
                key={index}
                className="w-4 h-4 rounded"
                style={{
                  backgroundColor:
                    intensity === 0
                      ? '#f3f4f6'
                      : `rgba(59, 130, 246, ${0.2 + intensity * 0.8})`,
                }}
              />
            ))}
          </div>
          <span>More</span>
        </div>
      </motion.div>
    </div>
  );
}

// Helper function: Custom pie chart label
function renderCustomLabel({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}: any) {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  if (percent < 0.05) return null; // Hide small labels

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? 'start' : 'end'}
      dominantBaseline="central"
      className="text-sm font-semibold"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

// Helper function: Calculate best streak
function calculateBestStreak(completions: Completion[]): number {
  if (completions.length === 0) return 0;

  const dates = completions
    .map((c) => c.date)
    .sort()
    .filter((date, index, self) => self.indexOf(date) === index);

  let maxStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < dates.length; i++) {
    const prevDate = new Date(dates[i - 1]);
    const currDate = new Date(dates[i]);
    const diffDays = Math.round(
      (currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === 1) {
      currentStreak++;
      maxStreak = Math.max(maxStreak, currentStreak);
    } else {
      currentStreak = 1;
    }
  }

  return maxStreak;
}

// Helper function: Calculate current streak
function calculateCurrentStreak(completions: Completion[]): number {
  if (completions.length === 0) return 0;

  const dates = completions
    .map((c) => c.date)
    .sort()
    .filter((date, index, self) => self.indexOf(date) === index);

  const today = format(new Date(), 'yyyy-MM-dd');
  const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');

  if (dates[dates.length - 1] !== today && dates[dates.length - 1] !== yesterday) {
    return 0;
  }

  let streak = 1;
  for (let i = dates.length - 2; i >= 0; i--) {
    const prevDate = new Date(dates[i]);
    const currDate = new Date(dates[i + 1]);
    const diffDays = Math.round(
      (currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === 1) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

// Export usage example
export function HabitStatisticsExample() {
  // Example data
  const habits: Habit[] = [
    { id: 1, name: 'Exercise', color: '#3b82f6' },
    { id: 2, name: 'Meditation', color: '#8b5cf6' },
    { id: 3, name: 'Reading', color: '#10b981' },
    { id: 4, name: 'Cleaning', color: '#f59e0b' },
  ];

  const completions: Completion[] = generateMockCompletions(habits, 30);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Habit Statistics
        </h1>
        <HabitStatistics habits={habits} completions={completions} days={30} />
      </div>
    </div>
  );
}

// Generate mock data
function generateMockCompletions(habits: Habit[], days: number): Completion[] {
  const completions: Completion[] = [];
  let id = 1;

  for (let i = 0; i < days; i++) {
    const date = format(subDays(new Date(), i), 'yyyy-MM-dd');

    habits.forEach((habit) => {
      // Random completion (70% chance)
      if (Math.random() > 0.3) {
        completions.push({
          id: id++,
          habitId: habit.id,
          date,
        });
      }
    });
  }

  return completions;
}
