import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import type { RecurrencePattern } from '@/lib/task-utils';

export interface AdaptiveScheduleInputProps {
  value: RecurrencePattern | null;
  onChange: (pattern: RecurrencePattern) => void;
}

export function AdaptiveScheduleInput({ value, onChange }: AdaptiveScheduleInputProps) {
  const initialDays = value?.type === 'interval' && typeof value.days === 'number' ? value.days : 1;
  const [intervalDays, setIntervalDays] = useState<number>(initialDays);
  const [fromCompletion, setFromCompletion] = useState<boolean>(
    value?.type === 'interval' ? value.fromCompletion || false : false
  );

  const handleIntervalChange = (days: number) => {
    if (days < 1) return;

    setIntervalDays(days);
    onChange({
      type: 'interval',
      days,
      fromCompletion,
    });
  };

  const handleFromCompletionToggle = (checked: boolean) => {
    setFromCompletion(checked);
    onChange({
      type: 'interval',
      days: intervalDays,
      fromCompletion: checked,
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="interval-days" className="text-sm font-medium">
          Repeat every
        </Label>
        <div className="flex items-center gap-2 mt-2">
          <Input
            id="interval-days"
            type="number"
            min="1"
            value={intervalDays}
            onChange={(e) => handleIntervalChange(parseInt(e.target.value) || 1)}
            className="w-20"
          />
          <span className="text-sm text-muted-foreground">
            day{intervalDays !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      <div className="flex items-start gap-2">
        <Checkbox
          id="from-completion"
          checked={fromCompletion}
          onCheckedChange={handleFromCompletionToggle}
        />
        <div className="flex-1">
          <Label
            htmlFor="from-completion"
            className="text-sm font-normal cursor-pointer"
          >
            Calculate from completion date
          </Label>
          <p className="text-xs text-muted-foreground mt-1">
            {fromCompletion
              ? 'Next due date will be calculated from when you complete the task'
              : 'Next due date will be calculated from the original due date'}
          </p>
        </div>
      </div>

      <div className="p-3 bg-muted rounded-md">
        <p className="text-sm">
          Task will repeat every{' '}
          <span className="font-medium">{intervalDays}</span> day{intervalDays !== 1 ? 's' : ''}
          {fromCompletion && ' after completion'}
        </p>
      </div>
    </div>
  );
}
