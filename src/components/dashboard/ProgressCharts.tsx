import { WeeklyBarChart } from './WeeklyBarChart';
import { MonthlyHeatmap } from './MonthlyHeatmap';
import { CompletionLineChart } from './CompletionLineChart';
import type { DailyStats } from '@/lib/statistics';

interface ProgressChartsProps {
  weeklyData: DailyStats[];
  monthlyData: DailyStats[];
  heatmapData: Array<{
    date: string;
    count: number;
    points: number;
    intensity: number;
  }>;
  dailyGoal?: number;
}

export function ProgressCharts({
  weeklyData,
  monthlyData,
  heatmapData,
  dailyGoal = 60,
}: ProgressChartsProps) {
  return (
    <div className="space-y-6">
      <WeeklyBarChart data={weeklyData} goal={dailyGoal} title="Last 7 Days" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MonthlyHeatmap data={heatmapData} />
        <CompletionLineChart data={monthlyData} title="30-Day Completion Rate" />
      </div>
    </div>
  );
}
