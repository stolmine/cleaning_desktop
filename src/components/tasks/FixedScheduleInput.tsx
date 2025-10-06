import { useState } from 'react';
import { Label } from '@/components/ui/label';
import type { RecurrencePattern } from '@/lib/task-utils';

export interface FixedScheduleInputProps {
  value: RecurrencePattern | null;
  onChange: (pattern: RecurrencePattern) => void;
}

const DAYS_OF_WEEK = [
  { value: 0, label: 'Sun' },
  { value: 1, label: 'Mon' },
  { value: 2, label: 'Tue' },
  { value: 3, label: 'Wed' },
  { value: 4, label: 'Thu' },
  { value: 5, label: 'Fri' },
  { value: 6, label: 'Sat' },
];

export function FixedScheduleInput({ value, onChange }: FixedScheduleInputProps) {
  const initialDays = value?.type === 'weekly' && Array.isArray(value.days) ? value.days : [];
  const [selectedDays, setSelectedDays] = useState<number[]>(initialDays);

  const handleDayToggle = (day: number) => {
    const newDays = selectedDays.includes(day)
      ? selectedDays.filter(d => d !== day)
      : [...selectedDays, day].sort((a, b) => a - b);

    setSelectedDays(newDays);

    if (newDays.length > 0) {
      onChange({
        type: 'weekly',
        days: newDays,
      });
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-sm font-medium mb-3 block">
          Days of the week
        </Label>
        <div className="grid grid-cols-7 gap-2">
          {DAYS_OF_WEEK.map((day) => (
            <button
              key={day.value}
              type="button"
              onClick={() => handleDayToggle(day.value)}
              className={`
                flex flex-col items-center justify-center
                h-12 rounded-md border-2 transition-all
                hover:bg-accent hover:border-primary/50
                ${
                  selectedDays.includes(day.value)
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background border-input'
                }
              `}
            >
              <span className="text-xs font-medium">{day.label}</span>
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          Select one or more days for this task to repeat
        </p>
      </div>

      {selectedDays.length > 0 && (
        <div className="p-3 bg-muted rounded-md">
          <p className="text-sm">
            Task will repeat on:{' '}
            <span className="font-medium">
              {selectedDays.map(d => DAYS_OF_WEEK[d]?.label || '').filter(Boolean).join(', ')}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}
