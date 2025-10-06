import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { getHeatmapColor } from '@/lib/chart-utils';
import { format } from 'date-fns';

interface HeatmapDay {
  date: string;
  count: number;
  points: number;
  intensity: number;
}

interface MonthlyHeatmapProps {
  data: HeatmapDay[];
  title?: string;
}

export function MonthlyHeatmap({ data, title = 'Activity Heatmap' }: MonthlyHeatmapProps) {
  const maxCount = Math.max(...data.map((d) => d.count), 1);
  const today = new Date().toISOString().split('T')[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.4 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <p className="text-sm text-muted-foreground">Last 30 days</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2 mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="text-xs text-muted-foreground text-center font-medium">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {data.map((day, index) => {
              const date = new Date(day.date);
              const isToday = day.date === today;
              const intensity = day.count / maxCount;

              return (
                <motion.div
                  key={day.date}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.2,
                    delay: index * 0.01,
                    type: 'spring',
                    stiffness: 400,
                  }}
                  whileHover={{ scale: 1.15, zIndex: 10 }}
                  className="group relative"
                >
                  <div
                    className={`
                      aspect-square rounded-md cursor-pointer transition-all
                      ${isToday ? 'ring-2 ring-primary ring-offset-2' : ''}
                    `}
                    style={{
                      backgroundColor: getHeatmapColor(intensity),
                    }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-background border border-border rounded-lg shadow-lg p-2 whitespace-nowrap z-20">
                        <p className="text-xs font-semibold mb-1">
                          {format(date, 'MMM d, yyyy')}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {day.count} task{day.count !== 1 ? 's' : ''}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {day.points} pts
                        </p>
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-background border-r border-b border-border" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="flex items-center justify-between mt-6 text-sm text-muted-foreground">
            <span>Less</span>
            <div className="flex gap-1">
              {[0, 0.25, 0.5, 0.75, 1].map((intensity, index) => (
                <div
                  key={index}
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: getHeatmapColor(intensity) }}
                />
              ))}
            </div>
            <span>More</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
