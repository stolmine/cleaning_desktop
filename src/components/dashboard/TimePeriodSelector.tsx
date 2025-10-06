import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export type TimePeriod = 'today' | 'week' | 'month' | 'all';

interface TimePeriodSelectorProps {
  selected: TimePeriod;
  onChange: (period: TimePeriod) => void;
}

const periods = [
  { value: 'today' as const, label: 'Today' },
  { value: 'week' as const, label: 'Week' },
  { value: 'month' as const, label: 'Month' },
  { value: 'all' as const, label: 'All Time' },
];

export function TimePeriodSelector({ selected, onChange }: TimePeriodSelectorProps) {
  return (
    <div className="inline-flex items-center p-1 bg-muted rounded-lg">
      {periods.map((period) => (
        <button
          key={period.value}
          onClick={() => onChange(period.value)}
          className={cn(
            'relative px-4 py-2 text-sm font-medium transition-colors rounded-md',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            selected === period.value
              ? 'text-foreground'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {selected === period.value && (
            <motion.div
              layoutId="period-selector"
              className="absolute inset-0 bg-background rounded-md shadow-sm"
              transition={{
                type: 'spring',
                stiffness: 400,
                damping: 30,
              }}
            />
          )}
          <span className="relative z-10">{period.label}</span>
        </button>
      ))}
    </div>
  );
}
