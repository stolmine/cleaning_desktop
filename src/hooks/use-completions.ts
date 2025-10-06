/**
 * React hooks for Completion operations
 * Uses TanStack Query for data fetching and caching
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { completionApi } from '../lib/api';
import type { NewCompletion } from '../db/schema';
import { choreKeys } from './use-chores';

/**
 * Query key factory for completions
 */
export const completionKeys = {
  all: ['completions'] as const,
  forDate: (date: Date) => [...completionKeys.all, 'forDate', date.toISOString()] as const,
  forChore: (choreId: string) => [...completionKeys.all, 'forChore', choreId] as const,
};

/**
 * Get completions for a specific date
 */
export function useCompletionsForDate(date: Date) {
  return useQuery({
    queryKey: completionKeys.forDate(date),
    queryFn: () => completionApi.getForDate(date),
  });
}

/**
 * Get completions for a specific chore
 */
export function useCompletionsForChore(choreId: string, limit?: number) {
  return useQuery({
    queryKey: completionKeys.forChore(choreId),
    queryFn: () => completionApi.getForChore(choreId, limit),
    enabled: !!choreId,
  });
}

/**
 * Create a completion (mark chore as complete)
 */
export function useCompleteChore() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (completion: NewCompletion) => completionApi.create(completion),
    onMutate: async (newCompletion) => {
      // Cancel outgoing refetches
      const date = newCompletion.completedAt
        ? new Date(newCompletion.completedAt)
        : new Date();

      await queryClient.cancelQueries({ queryKey: choreKeys.forDate(date) });

      // Snapshot the previous value
      const previousChores = queryClient.getQueryData(choreKeys.forDate(date));

      // Optimistically update to the new value
      queryClient.setQueryData(choreKeys.forDate(date), (old: any) => {
        if (!old) return old;
        return old.map((chore: any) =>
          chore.id === newCompletion.choreId
            ? { ...chore, completed: true }
            : chore
        );
      });

      return { previousChores, date };
    },
    onError: (_err, _newCompletion, context) => {
      // Rollback on error
      if (context?.previousChores && context?.date) {
        queryClient.setQueryData(
          choreKeys.forDate(context.date),
          context.previousChores
        );
      }
    },
    onSuccess: (_data, variables, context) => {
      // Invalidate and refetch
      if (context?.date) {
        queryClient.invalidateQueries({ queryKey: choreKeys.forDate(context.date) });
        queryClient.invalidateQueries({ queryKey: completionKeys.forDate(context.date) });
      }
      queryClient.invalidateQueries({
        queryKey: completionKeys.forChore(variables.choreId),
      });
      // Invalidate progress queries as well
      queryClient.invalidateQueries({ queryKey: ['progress'] });
    },
  });
}

/**
 * Delete a completion (undo)
 */
export function useDeleteCompletion() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => completionApi.delete(id),
    onSuccess: () => {
      // Invalidate all completion queries
      queryClient.invalidateQueries({ queryKey: completionKeys.all });
      // Invalidate chore queries to update completion status
      queryClient.invalidateQueries({ queryKey: choreKeys.all });
      // Invalidate progress queries
      queryClient.invalidateQueries({ queryKey: ['progress'] });
    },
  });
}
