import { Label } from '@/components/ui/label';
import { FixedScheduleInput } from './FixedScheduleInput';
import { AdaptiveScheduleInput } from './AdaptiveScheduleInput';
import { HybridScheduleInput } from './HybridScheduleInput';
import type { RecurrencePattern, ScheduleType } from '@/lib/task-utils';

export interface ScheduleInputProps {
  scheduleType: ScheduleType;
  value: RecurrencePattern | null;
  onChange: (pattern: RecurrencePattern | null) => void;
  onScheduleTypeChange?: (type: ScheduleType) => void;
}

export function ScheduleInput({
  scheduleType,
  value,
  onChange,
  onScheduleTypeChange,
}: ScheduleInputProps) {
  const isNone = !scheduleType || scheduleType === 'none';

  if (isNone) {
    return (
      <div className="p-4 bg-muted rounded-md">
        <p className="text-sm text-muted-foreground">
          This task has no schedule. It will be available as a point-only task.
        </p>
      </div>
    );
  }

  const handlePatternChange = (pattern: RecurrencePattern) => {
    onChange(pattern);
  };

  return (
    <div className="space-y-4">
      {onScheduleTypeChange && (
        <div>
          <Label className="text-sm font-medium mb-3 block">
            Schedule Type
          </Label>
          <div className="grid grid-cols-4 gap-2">
            <button
              type="button"
              onClick={() => {
                onScheduleTypeChange('none');
                onChange(null);
              }}
              className={`
                px-3 py-2 rounded-md border-2 transition-all text-xs font-medium
                ${
                  isNone
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background border-input hover:bg-accent'
                }
              `}
            >
              None
            </button>
            <button
              type="button"
              onClick={() => onScheduleTypeChange('fixed')}
              className={`
                px-3 py-2 rounded-md border-2 transition-all text-xs font-medium
                ${
                  scheduleType === 'fixed'
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background border-input hover:bg-accent'
                }
              `}
            >
              Fixed
            </button>
            <button
              type="button"
              onClick={() => onScheduleTypeChange('adaptive')}
              className={`
                px-3 py-2 rounded-md border-2 transition-all text-xs font-medium
                ${
                  scheduleType === 'adaptive'
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background border-input hover:bg-accent'
                }
              `}
            >
              Adaptive
            </button>
            <button
              type="button"
              onClick={() => onScheduleTypeChange('flexible')}
              className={`
                px-3 py-2 rounded-md border-2 transition-all text-xs font-medium
                ${
                  scheduleType === 'flexible'
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background border-input hover:bg-accent'
                }
              `}
            >
              Hybrid
            </button>
          </div>
        </div>
      )}

      <div className="pt-2">
        {!isNone && scheduleType === 'fixed' && (
          <FixedScheduleInput value={value} onChange={handlePatternChange} />
        )}
        {!isNone && scheduleType === 'adaptive' && (
          <AdaptiveScheduleInput value={value} onChange={handlePatternChange} />
        )}
        {!isNone && scheduleType === 'flexible' && (
          <HybridScheduleInput value={value} onChange={handlePatternChange} />
        )}
      </div>
    </div>
  );
}
