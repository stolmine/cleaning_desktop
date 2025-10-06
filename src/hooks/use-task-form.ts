import { useState, useCallback } from 'react';
import type { NewChore, Chore } from '../db/schema';
import type { RecurrencePattern, ScheduleType } from '../lib/task-utils';
import { validateChoreForm, stringifyRecurrence, parseRecurrence } from '../lib/task-utils';

export interface TaskFormData {
  name: string;
  description: string;
  points: number;
  scheduleType: ScheduleType;
  recurrence: RecurrencePattern | null;
  category: string;
  icon: string;
  color: string;
  notes: string;
  estimatedDuration: number | null;
  difficulty: 'easy' | 'medium' | 'hard';
  priority: number;
}

export interface TaskFormErrors {
  [key: string]: string;
}

export interface UseTaskFormOptions {
  initialData?: Partial<Chore>;
  onSubmit: (data: NewChore) => Promise<void>;
}

export function useTaskForm({ initialData, onSubmit }: UseTaskFormOptions) {
  const [formData, setFormData] = useState<TaskFormData>({
    name: initialData?.name || '',
    description: initialData?.description || '',
    points: initialData?.points || 10,
    scheduleType: (initialData?.scheduleType as ScheduleType) || 'none',
    recurrence: parseRecurrence(initialData?.recurrence || null),
    category: initialData?.category || '',
    icon: initialData?.icon || '',
    color: initialData?.color || '#3b82f6',
    notes: initialData?.notes || '',
    estimatedDuration: initialData?.estimatedDuration || null,
    difficulty: (initialData?.difficulty as 'easy' | 'medium' | 'hard') || 'medium',
    priority: initialData?.priority || 0,
  });

  const [errors, setErrors] = useState<TaskFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  const updateField = useCallback(<K extends keyof TaskFormData>(
    field: K,
    value: TaskFormData[K]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setIsDirty(true);
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[field];
      return newErrors;
    });
  }, []);

  const setRecurrence = useCallback((pattern: RecurrencePattern | null) => {
    updateField('recurrence', pattern);
  }, [updateField]);

  const validate = useCallback((): boolean => {
    const validation = validateChoreForm({
      name: formData.name,
      points: formData.points,
      scheduleType: formData.scheduleType,
      recurrence: formData.recurrence,
    });

    setErrors(validation.errors);
    return validation.valid;
  }, [formData]);

  const handleSubmit = useCallback(async (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const choreData = {
        name: formData.name.trim(),
        description: formData.description.trim() || null,
        points: formData.points,
        scheduleType: formData.scheduleType,
        recurrence: stringifyRecurrence(formData.recurrence),
        category: formData.category.trim() || null,
        icon: formData.icon || null,
        color: formData.color,
        notes: formData.notes.trim() || null,
        estimatedDuration: formData.estimatedDuration,
        difficulty: formData.difficulty,
        priority: formData.priority,
      };

      await onSubmit(choreData as NewChore);
      setIsDirty(false);
    } catch (error) {
      console.error('Form submission error:', error);
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, validate, onSubmit]);

  const reset = useCallback(() => {
    setFormData({
      name: initialData?.name || '',
      description: initialData?.description || '',
      points: initialData?.points || 10,
      scheduleType: (initialData?.scheduleType as ScheduleType) || 'none',
      recurrence: parseRecurrence(initialData?.recurrence || null),
      category: initialData?.category || '',
      icon: initialData?.icon || '',
      color: initialData?.color || '#3b82f6',
      notes: initialData?.notes || '',
      estimatedDuration: initialData?.estimatedDuration || null,
      difficulty: (initialData?.difficulty as 'easy' | 'medium' | 'hard') || 'medium',
      priority: initialData?.priority || 0,
    });
    setErrors({});
    setIsDirty(false);
  }, [initialData]);

  return {
    formData,
    errors,
    isSubmitting,
    isDirty,
    updateField,
    setRecurrence,
    handleSubmit,
    validate,
    reset,
  };
}
