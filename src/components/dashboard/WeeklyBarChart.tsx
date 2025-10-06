import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { CHART_COLORS, CHART_CONFIG, formatAxisDate } from '@/lib/chart-utils';
import type { DailyStats } from '@/lib/statistics';

interface WeeklyBarChartProps {
  data: DailyStats[];
  goal?: number;
  title?: string;
}

export function WeeklyBarChart({ data, goal = 60, title = 'Weekly Progress' }: WeeklyBarChartProps) {
  const chartData = data.map((day) => ({
    date: formatAxisDate(day.date, 'short'),
    fullDate: day.date,
    points: day.pointsEarned,
    tasks: day.tasksCompleted,
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload || !payload.length) return null;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-background border border-border rounded-lg shadow-lg p-3"
      >
        <p className="font-semibold text-sm mb-2">{label}</p>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: CHART_COLORS.primary }}
            />
            <span className="text-muted-foreground">Points:</span>
            <span className="font-medium">{payload[0].value}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 rounded-full bg-muted" />
            <span className="text-muted-foreground">Tasks:</span>
            <span className="font-medium">{payload[0].payload.tasks}</span>
          </div>
        </div>
      </motion.div>
    );
  };

  const todayIndex = data.findIndex((d) => {
    const today = new Date().toISOString().split('T')[0];
    return d.date === today;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} margin={CHART_CONFIG.margin}>
              <CartesianGrid
                strokeDasharray={CHART_CONFIG.grid.strokeDasharray}
                stroke={CHART_CONFIG.grid.stroke}
                vertical={false}
              />
              <XAxis
                dataKey="date"
                stroke={CHART_CONFIG.axis.stroke}
                style={{ fontSize: CHART_CONFIG.axis.fontSize }}
                tickLine={false}
              />
              <YAxis
                stroke={CHART_CONFIG.axis.stroke}
                style={{ fontSize: CHART_CONFIG.axis.fontSize }}
                tickLine={false}
              />
              {goal > 0 && (
                <ReferenceLine
                  y={goal}
                  stroke={CHART_COLORS.warning}
                  strokeDasharray="5 5"
                  label={{
                    value: `Goal: ${goal}`,
                    position: 'right',
                    fill: CHART_COLORS.warning,
                    fontSize: 12,
                  }}
                />
              )}
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.05)' }} />
              <Bar
                dataKey="points"
                fill={CHART_COLORS.primary}
                radius={[8, 8, 0, 0]}
                animationDuration={CHART_CONFIG.animationDuration}
              >
                {chartData.map((entry, index) => (
                  <motion.rect
                    key={`bar-${index}`}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.1,
                      ease: 'easeOut',
                    }}
                    fill={
                      index === todayIndex
                        ? CHART_COLORS.amber
                        : entry.points >= goal
                        ? CHART_COLORS.success
                        : CHART_COLORS.primary
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: CHART_COLORS.primary }} />
              <span>Regular</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: CHART_COLORS.success }} />
              <span>Goal Met</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: CHART_COLORS.amber }} />
              <span>Today</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
