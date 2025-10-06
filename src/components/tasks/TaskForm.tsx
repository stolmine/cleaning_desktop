import { useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScheduleInput } from './ScheduleInput';
import { CategoryPicker } from './CategoryPicker';
import { useTaskForm } from '@/hooks/use-task-form';
import type { Chore } from '@/db/schema';

export interface TaskFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task?: Chore;
  onSubmit: (data: any) => Promise<void>;
}

const DIFFICULTY_OPTIONS = [
  { value: 'easy', label: 'Easy', color: '#059669' },
  { value: 'medium', label: 'Medium', color: '#f59e0b' },
  { value: 'hard', label: 'Hard', color: '#ef4444' },
];

const COLOR_OPTIONS = [
  '#3b82f6',
  '#8b5cf6',
  '#059669',
  '#f59e0b',
  '#ef4444',
  '#ec4899',
  '#06b6d4',
  '#6366f1',
];

export function TaskForm({ open, onOpenChange, task, onSubmit }: TaskFormProps) {
  const {
    formData,
    errors,
    isSubmitting,
    isDirty,
    updateField,
    setRecurrence,
    handleSubmit,
    reset,
  } = useTaskForm({
    initialData: task,
    onSubmit: async (data) => {
      await onSubmit(data);
      onOpenChange(false);
    },
  });

  useEffect(() => {
    if (!open) {
      reset();
    }
  }, [open, reset]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && open) {
        e.preventDefault();
        handleSubmit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, handleSubmit, onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{task ? 'Edit Task' : 'Create New Task'}</DialogTitle>
          <DialogDescription>
            {task
              ? 'Update the details of your cleaning task'
              : 'Add a new cleaning task to your list'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          <div>
            <Label htmlFor="name" className="text-sm font-medium">
              Task Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="e.g., Clean kitchen counters"
              className="mt-2"
              autoFocus
            />
            {errors.name && (
              <p className="text-xs text-destructive mt-1">{errors.name}</p>
            )}
          </div>

          <div>
            <Label htmlFor="description" className="text-sm font-medium">
              Description (optional)
            </Label>
            <Input
              id="description"
              value={formData.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="Add more details about this task..."
              className="mt-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="points" className="text-sm font-medium">
                Points
              </Label>
              <Input
                id="points"
                type="number"
                min="0"
                value={formData.points}
                onChange={(e) => updateField('points', parseInt(e.target.value) || 0)}
                className="mt-2"
              />
              {errors.points && (
                <p className="text-xs text-destructive mt-1">{errors.points}</p>
              )}
            </div>

            <div>
              <Label htmlFor="estimated-duration" className="text-sm font-medium">
                Est. Duration (min)
              </Label>
              <Input
                id="estimated-duration"
                type="number"
                min="0"
                value={formData.estimatedDuration || ''}
                onChange={(e) =>
                  updateField('estimatedDuration', parseInt(e.target.value) || null)
                }
                placeholder="Optional"
                className="mt-2"
              />
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium mb-3 block">Difficulty</Label>
            <div className="grid grid-cols-3 gap-2">
              {DIFFICULTY_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateField('difficulty', option.value as any)}
                  className={`
                    px-4 py-2 rounded-md border-2 transition-all text-sm font-medium
                    ${
                      formData.difficulty === option.value
                        ? 'border-current'
                        : 'border-input hover:bg-accent'
                    }
                  `}
                  style={{
                    color:
                      formData.difficulty === option.value
                        ? option.color
                        : undefined,
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <CategoryPicker
            value={formData.category}
            onChange={(category) => updateField('category', category)}
          />

          <div>
            <Label className="text-sm font-medium mb-3 block">Color</Label>
            <div className="flex gap-2">
              {COLOR_OPTIONS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => updateField('color', color)}
                  className={`
                    h-10 w-10 rounded-full border-2 transition-all
                    ${
                      formData.color === color
                        ? 'border-foreground scale-110'
                        : 'border-transparent hover:scale-105'
                    }
                  `}
                  style={{ backgroundColor: color }}
                >
                  <span className="sr-only">{color}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t pt-6">
            <ScheduleInput
              scheduleType={formData.scheduleType}
              value={formData.recurrence}
              onChange={setRecurrence}
              onScheduleTypeChange={(type) => {
                updateField('scheduleType', type);
                if (type === 'none') {
                  setRecurrence(null);
                }
              }}
            />
            {errors.recurrence && (
              <p className="text-xs text-destructive mt-2">{errors.recurrence}</p>
            )}
          </div>

          <div>
            <Label htmlFor="notes" className="text-sm font-medium">
              Notes (optional)
            </Label>
            <Input
              id="notes"
              value={formData.notes}
              onChange={(e) => updateField('notes', e.target.value)}
              placeholder="Any additional notes..."
              className="mt-2"
            />
          </div>
        </form>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting
              ? task
                ? 'Updating...'
                : 'Creating...'
              : task
              ? 'Update Task'
              : 'Create Task'}
          </Button>
        </DialogFooter>

        {isDirty && (
          <div className="text-xs text-muted-foreground text-center pb-2">
            Press <kbd className="px-1 py-0.5 bg-muted rounded">Cmd+Enter</kbd> to
            save or <kbd className="px-1 py-0.5 bg-muted rounded">Esc</kbd> to cancel
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
