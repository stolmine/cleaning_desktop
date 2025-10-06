import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { TrendingUp, Award, Calendar, Star } from 'lucide-react';

interface QuickStatsProps {
  totalCompletions: number;
  totalPoints: number;
  avgDailyCompletions: number;
  mostConsistentTask: string;
  favoriteCategory?: string;
  bestDayOfWeek?: string;
}

export function QuickStats({
  totalCompletions,
  totalPoints,
  avgDailyCompletions,
  mostConsistentTask,
  favoriteCategory,
  bestDayOfWeek,
}: QuickStatsProps) {
  const stats = [
    {
      label: 'Total Tasks',
      value: totalCompletions.toLocaleString(),
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'text-blue-600 dark:text-blue-400',
    },
    {
      label: 'Total Points',
      value: totalPoints.toLocaleString(),
      icon: <Award className="w-5 h-5" />,
      color: 'text-amber-600 dark:text-amber-400',
    },
    {
      label: 'Daily Average',
      value: avgDailyCompletions.toFixed(1),
      icon: <Calendar className="w-5 h-5" />,
      color: 'text-green-600 dark:text-green-400',
    },
    {
      label: 'Most Consistent',
      value: mostConsistentTask,
      icon: <Star className="w-5 h-5" />,
      color: 'text-purple-600 dark:text-purple-400',
      isText: true,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.7 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>All-Time Stats</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
                className="text-center p-4 rounded-lg bg-muted/50"
              >
                <div className={`mx-auto mb-2 ${stat.color}`}>{stat.icon}</div>
                <div
                  className={`text-2xl font-bold mb-1 ${
                    stat.isText ? 'text-sm truncate' : ''
                  }`}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {(favoriteCategory || bestDayOfWeek) && (
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              {favoriteCategory && (
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">
                    Favorite Category
                  </div>
                  <div className="font-medium">{favoriteCategory}</div>
                </div>
              )}
              {bestDayOfWeek && (
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">Best Day</div>
                  <div className="font-medium">{bestDayOfWeek}</div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
