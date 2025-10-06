import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { formatDate } from '@/lib/utils';
import type { ProgressSnapshot } from '@/db/schema';

interface TodaySummaryProps {
  progress: ProgressSnapshot;
  trackingMode: 'point' | 'schedule' | 'hybrid';
}

export function TodaySummary({ progress, trackingMode }: TodaySummaryProps) {
  const percentage = progress.pointsGoal
    ? Math.min(Math.round((progress.pointsEarned / progress.pointsGoal) * 100), 100)
    : 0;

  const completionRate = progress.totalChores
    ? Math.round((progress.completedChores / progress.totalChores) * 100)
    : 0;

  const getMessage = () => {
    if (percentage >= 100) return 'Outstanding work! Goal achieved!';
    if (percentage >= 75) return 'Almost there! Keep going!';
    if (percentage >= 50) return 'Great progress today!';
    if (percentage >= 25) return 'Off to a good start!';
    return 'Time to get started!';
  };

  const getColorClass = () => {
    if (trackingMode === 'point') return 'text-amber-600 dark:text-amber-400';
    if (trackingMode === 'schedule') return 'text-blue-600 dark:text-blue-400';
    return 'text-purple-600 dark:text-purple-400';
  };

  const getProgressColor = () => {
    if (percentage >= 100) return 'bg-green-500';
    if (trackingMode === 'point') return 'bg-amber-500';
    if (trackingMode === 'schedule') return 'bg-blue-500';
    return 'bg-purple-500';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="bg-gradient-to-br from-background to-muted/20">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">
            {formatDate(new Date())}
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            {trackingMode === 'point' && 'Point Tracking Mode'}
            {trackingMode === 'schedule' && 'Schedule Tracking Mode'}
            {trackingMode === 'hybrid' && 'Hybrid Tracking Mode'}
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center justify-center p-6 rounded-lg bg-background/50">
              <div className="relative w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    className="text-muted-foreground/20"
                  />
                  <motion.circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    className={getColorClass()}
                    strokeLinecap="round"
                    initial={{ strokeDasharray: '0 352' }}
                    animate={{
                      strokeDasharray: `${(352 * percentage) / 100} 352`,
                    }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="text-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                  >
                    <div className={`text-3xl font-bold ${getColorClass()}`}>
                      {percentage}%
                    </div>
                  </motion.div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-4 text-center">
                Daily Progress
              </p>
            </div>

            <div className="md:col-span-2 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm font-medium">Points Earned</span>
                  <span className="text-2xl font-bold">
                    {progress.pointsEarned} / {progress.pointsGoal}
                  </span>
                </div>
                <Progress value={percentage} className={`h-3 ${getProgressColor()}`} />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm font-medium">Tasks Completed</span>
                  <span className="text-2xl font-bold">
                    {progress.completedChores} / {progress.totalChores}
                  </span>
                </div>
                <Progress value={completionRate} className="h-3" />
              </div>

              <motion.div
                className="mt-6 p-4 rounded-lg bg-muted/50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <p className={`text-lg font-semibold ${getColorClass()}`}>
                  {getMessage()}
                </p>
              </motion.div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
