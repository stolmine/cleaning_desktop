/**
 * React hooks for Completion operations
 * Uses TanStack Query for data fetching and caching
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { completionApi } from '../lib/api';
import type { NewCompletion } from '../db/schema';
import { choreKeys } from './use-chores';
import { progressKeys } from './use-progress';
import { getSqlite } from '../db/client';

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
      const date = context?.date || new Date();

      // Invalidate chore queries
      queryClient.invalidateQueries({ queryKey: choreKeys.forDate(date) });
      queryClient.invalidateQueries({ queryKey: choreKeys.all });
      queryClient.invalidateQueries({ queryKey: choreKeys.lists() }); // Explicit invalidation for Dashboard/Tasks

      // Invalidate completion queries
      queryClient.invalidateQueries({ queryKey: completionKeys.forDate(date) });
      queryClient.invalidateQueries({ queryKey: completionKeys.forChore(variables.choreId) });

      // Invalidate calendar queries (critical for calendar updates)
      queryClient.invalidateQueries({ queryKey: ['chores-calendar'] });

      // Invalidate progress queries with specific snapshot AND all progress
      queryClient.invalidateQueries({ queryKey: progressKeys.snapshot(date) });
      queryClient.invalidateQueries({ queryKey: progressKeys.all });
    },
  });
}

/**
 * Delete a completion (undo)
 */
export function useDeleteCompletion() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      // Get completion details before deletion for proper cache invalidation
      const sqlite = getSqlite();
      const rows = await sqlite.select<any[]>(
        'SELECT chore_id, completed_at FROM completions WHERE id = ?',
        [id]
      );
      const completion = rows[0];

      // Delete the completion
      await completionApi.delete(id);

      // Return context for invalidation
      return {
        choreId: completion?.chore_id,
        completedAt: completion?.completed_at
      };
    },
    onSuccess: (result) => {
      const date = result?.completedAt
        ? new Date(result.completedAt)
        : new Date();

      // Invalidate all completion queries
      queryClient.invalidateQueries({ queryKey: completionKeys.all });
      queryClient.invalidateQueries({ queryKey: completionKeys.forDate(date) });

      if (result?.choreId) {
        queryClient.invalidateQueries({
          queryKey: completionKeys.forChore(result.choreId)
        });
      }

      // Invalidate chore queries to update completion status
      queryClient.invalidateQueries({ queryKey: choreKeys.all });
      queryClient.invalidateQueries({ queryKey: choreKeys.lists() }); // Explicit invalidation for Dashboard/Tasks
      queryClient.invalidateQueries({ queryKey: choreKeys.forDate(date) });

      // Invalidate calendar
      queryClient.invalidateQueries({ queryKey: ['chores-calendar'] });

      // Invalidate progress queries
      queryClient.invalidateQueries({ queryKey: progressKeys.all });
      queryClient.invalidateQueries({ queryKey: progressKeys.snapshot(date) });
    },
  });
}
