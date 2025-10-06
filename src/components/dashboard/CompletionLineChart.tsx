import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  ComposedChart,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { CHART_COLORS, CHART_CONFIG, formatAxisDate } from '@/lib/chart-utils';
import type { DailyStats } from '@/lib/statistics';

interface CompletionLineChartProps {
  data: DailyStats[];
  title?: string;
  showArea?: boolean;
}

export function CompletionLineChart({
  data,
  title = 'Completion Rate Trend',
  showArea = true,
}: CompletionLineChartProps) {
  const chartData = data.map((day) => ({
    date: formatAxisDate(day.date, 'short'),
    fullDate: day.date,
    rate: day.completionRate,
    points: day.pointsEarned,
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
              style={{ backgroundColor: CHART_COLORS.purple }}
            />
            <span className="text-muted-foreground">Completion:</span>
            <span className="font-medium">{payload[0].value}%</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 rounded-full bg-muted" />
            <span className="text-muted-foreground">Points:</span>
            <span className="font-medium">{payload[0].payload.points}</span>
          </div>
        </div>
      </motion.div>
    );
  };

  const avgRate =
    data.reduce((sum, d) => sum + d.completionRate, 0) / (data.length || 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
    >
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>{title}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Average: {avgRate.toFixed(1)}%
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={chartData} margin={CHART_CONFIG.margin}>
              <defs>
                <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_COLORS.purple} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={CHART_COLORS.purple} stopOpacity={0} />
                </linearGradient>
              </defs>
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
                domain={[0, 100]}
                ticks={[0, 25, 50, 75, 100]}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip content={<CustomTooltip />} />
              {showArea && (
                <Area
                  type="monotone"
                  dataKey="rate"
                  stroke="none"
                  fill="url(#colorRate)"
                  animationDuration={CHART_CONFIG.animationDuration}
                />
              )}
              <Line
                type="monotone"
                dataKey="rate"
                stroke={CHART_COLORS.purple}
                strokeWidth={3}
                dot={{ r: 4, fill: CHART_COLORS.purple }}
                activeDot={{ r: 6 }}
                animationDuration={CHART_CONFIG.animationDuration}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </motion.div>
  );
}
