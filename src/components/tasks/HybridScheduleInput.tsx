import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { FixedScheduleInput } from './FixedScheduleInput';
import { AdaptiveScheduleInput } from './AdaptiveScheduleInput';
import type { RecurrencePattern } from '@/lib/task-utils';

export interface HybridScheduleInputProps {
  value: RecurrencePattern | null;
  onChange: (pattern: RecurrencePattern) => void;
}

export function HybridScheduleInput({ value, onChange }: HybridScheduleInputProps) {
  const [scheduleMode, setScheduleMode] = useState<'fixed' | 'adaptive'>(
    value?.type === 'weekly' ? 'fixed' : 'adaptive'
  );

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-sm font-medium mb-3 block">
          Schedule Mode
        </Label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setScheduleMode('fixed')}
            className={`
              px-4 py-2 rounded-md border-2 transition-all text-sm font-medium
              ${
                scheduleMode === 'fixed'
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background border-input hover:bg-accent'
              }
            `}
          >
            Fixed Days
          </button>
          <button
            type="button"
            onClick={() => setScheduleMode('adaptive')}
            className={`
              px-4 py-2 rounded-md border-2 transition-all text-sm font-medium
              ${
                scheduleMode === 'adaptive'
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background border-input hover:bg-accent'
              }
            `}
          >
            Adaptive
          </button>
        </div>
      </div>

      <div className="pt-2">
        {scheduleMode === 'fixed' ? (
          <FixedScheduleInput value={value} onChange={onChange} />
        ) : (
          <AdaptiveScheduleInput value={value} onChange={onChange} />
        )}
      </div>
    </div>
  );
}
