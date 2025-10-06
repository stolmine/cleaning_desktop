import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { CheckCircle2, Clock, Star } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';

interface ActivityItem {
  id: string;
  choreName: string;
  choreColor: string;
  pointsEarned: number;
  completedAt: string;
  relativeTime: string;
  qualityRating?: number;
  notes?: string;
}

interface ActivityFeedProps {
  activities: ActivityItem[];
  limit?: number;
}

export function ActivityFeed({ activities, limit = 10 }: ActivityFeedProps) {
  const displayedActivities = activities.slice(0, limit);

  if (displayedActivities.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Clock className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No activity yet</p>
            <p className="text-sm mt-1">Complete your first task to see it here</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.6 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <p className="text-sm text-muted-foreground">
            Last {displayedActivities.length} completion{displayedActivities.length !== 1 ? 's' : ''}
          </p>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-3">
              {displayedActivities.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors group"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: `${activity.choreColor}20` }}
                  >
                    <CheckCircle2
                      className="w-5 h-5"
                      style={{ color: activity.choreColor }}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-medium truncate">{activity.choreName}</h4>
                      <div className="shrink-0 flex items-center gap-1 text-sm font-semibold">
                        <span className="text-amber-600 dark:text-amber-400">
                          +{activity.pointsEarned}
                        </span>
                        <span className="text-xs text-muted-foreground">pts</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>{activity.relativeTime}</span>
                      {activity.qualityRating && (
                        <>
                          <span className="mx-1">•</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                            <span>{activity.qualityRating}/5</span>
                          </div>
                        </>
                      )}
                    </div>

                    {activity.notes && (
                      <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                        {activity.notes}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </motion.div>
  );
}
