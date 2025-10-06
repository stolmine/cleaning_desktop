import { motion } from 'framer-motion';
import { Check, AlertCircle, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getTaskStatusColor, type ChoreWithCompletion } from '@/lib/calendar-utils';

interface TaskIndicatorProps {
  chore: ChoreWithCompletion;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export function TaskIndicator({
  chore,
  size = 'md',
  showLabel = false,
  className,
}: TaskIndicatorProps) {
  const color = getTaskStatusColor(chore);

  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  };

  const iconSizes = {
    sm: 8,
    md: 10,
    lg: 12,
  };

  const getIcon = () => {
    if (chore.completed) {
      return <Check size={iconSizes[size]} className="text-white" />;
    }
    if (chore.isOverdue) {
      return <AlertCircle size={iconSizes[size]} className="text-white" />;
    }
    if (chore.scheduleType === 'none') {
      return <Star size={iconSizes[size]} className="text-white" />;
    }
    return null;
  };

  if (showLabel) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={cn(
          'flex items-center gap-2 px-2 py-1 rounded text-xs font-medium',
          className
        )}
        style={{ backgroundColor: color }}
      >
        {getIcon()}
        <span className="text-white truncate">{chore.name}</span>
        <span className="text-white/80 ml-auto">{chore.points}pts</span>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.2 }}
      className={cn(
        'rounded-full flex items-center justify-center flex-shrink-0',
        sizeClasses[size],
        className
      )}
      style={{ backgroundColor: color }}
      title={`${chore.name} (${chore.points}pts)`}
    >
      {getIcon()}
    </motion.div>
  );
}
