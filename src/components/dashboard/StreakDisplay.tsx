import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Flame, Trophy, Target } from 'lucide-react';
import { Progress } from '../ui/progress';

interface StreakInfo {
  current: number;
  longest: number;
  nextMilestone: number;
  milestoneProgress: number;
}

interface StreakDisplayProps {
  streak: StreakInfo;
}

const MILESTONES = [3, 7, 14, 30, 60, 90, 180, 365];

export function StreakDisplay({ streak }: StreakDisplayProps) {
  const nextMilestone =
    MILESTONES.find((m) => m > streak.current) || MILESTONES[MILESTONES.length - 1];
  const previousMilestone =
    MILESTONES.filter((m) => m <= streak.current).pop() || 0;

  const milestoneProgress = previousMilestone === 0
    ? (streak.current / nextMilestone) * 100
    : ((streak.current - previousMilestone) / (nextMilestone - previousMilestone)) * 100;

  const daysToNext = nextMilestone - streak.current;

  const getStreakEmoji = () => {
    if (streak.current >= 365) return '🏆';
    if (streak.current >= 90) return '🔥';
    if (streak.current >= 30) return '⭐';
    if (streak.current >= 7) return '💪';
    if (streak.current >= 3) return '✨';
    return '🌱';
  };

  const getStreakMessage = () => {
    if (streak.current === 0) return 'Start your streak today!';
    if (streak.current === 1) return 'Great start! Keep going!';
    if (streak.current < 7) return 'Building momentum!';
    if (streak.current < 30) return 'Strong habit forming!';
    if (streak.current < 90) return 'Incredible consistency!';
    return 'You are a champion!';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.5 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-500" />
            Streak Tracker
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              className="text-center p-6 rounded-lg bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="text-6xl mb-2"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, -10, 10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3,
                }}
              >
                {getStreakEmoji()}
              </motion.div>
              <div className="text-4xl font-bold text-amber-600 dark:text-amber-400 mb-1">
                {streak.current}
              </div>
              <div className="text-sm text-muted-foreground">Current Streak</div>
              <div className="text-xs text-amber-600 dark:text-amber-400 mt-2 font-medium">
                {getStreakMessage()}
              </div>
            </motion.div>

            <motion.div
              className="text-center p-6 rounded-lg bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950/30 dark:to-indigo-950/30"
              whileHover={{ scale: 1.05 }}
            >
              <Trophy className="w-12 h-12 mx-auto mb-2 text-purple-600 dark:text-purple-400" />
              <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-1">
                {streak.longest}
              </div>
              <div className="text-sm text-muted-foreground">Best Streak</div>
              {streak.current === streak.longest && streak.current > 0 && (
                <div className="text-xs text-purple-600 dark:text-purple-400 mt-2 font-medium">
                  Personal record!
                </div>
              )}
            </motion.div>
          </div>

          {streak.current > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium">Next Milestone</span>
                </div>
                <span className="text-muted-foreground">
                  {daysToNext} day{daysToNext !== 1 ? 's' : ''} to go
                </span>
              </div>
              <Progress value={milestoneProgress} className="h-3" />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{previousMilestone} days</span>
                <span className="font-medium">{nextMilestone} days</span>
              </div>
            </motion.div>
          )}

          <div className="pt-4 border-t border-border">
            <div className="flex flex-wrap gap-2 justify-center">
              {MILESTONES.map((milestone) => (
                <motion.div
                  key={milestone}
                  className={`
                    px-3 py-1 rounded-full text-xs font-medium
                    ${
                      streak.current >= milestone
                        ? 'bg-amber-500 text-white'
                        : 'bg-muted text-muted-foreground'
                    }
                  `}
                  whileHover={{ scale: 1.1 }}
                  animate={
                    streak.current >= milestone
                      ? {
                          scale: [1, 1.05, 1],
                        }
                      : {}
                  }
                  transition={{
                    duration: 0.5,
                    delay: MILESTONES.indexOf(milestone) * 0.1,
                  }}
                >
                  {milestone}d
                </motion.div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
