/**
 * React hooks for Chore operations
 * Uses TanStack Query for data fetching and caching
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { choreApi } from '../lib/api';
import type { NewChore } from '../db/schema';

/**
 * Query key factory for chores
 */
export const choreKeys = {
  all: ['chores'] as const,
  lists: () => [...choreKeys.all, 'list'] as const,
  list: (includeArchived: boolean) => [...choreKeys.lists(), { includeArchived }] as const,
  details: () => [...choreKeys.all, 'detail'] as const,
  detail: (id: string) => [...choreKeys.details(), id] as const,
  forDate: (date: Date) => [...choreKeys.all, 'forDate', date.toISOString()] as const,
};

/**
 * Get all chores
 */
export function useChores(includeArchived = false) {
  return useQuery({
    queryKey: choreKeys.list(includeArchived),
    queryFn: () => choreApi.getAll(includeArchived),
  });
}

/**
 * Get a single chore by ID
 */
export function useChore(id: string) {
  return useQuery({
    queryKey: choreKeys.detail(id),
    queryFn: () => choreApi.getById(id),
    enabled: !!id,
  });
}

/**
 * Get chores for a specific date
 */
export function useChoresForDate(date: Date) {
  return useQuery({
    queryKey: choreKeys.forDate(date),
    queryFn: () => choreApi.getForDate(date),
  });
}

/**
 * Create a new chore
 */
export function useCreateChore() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (chore: NewChore) => choreApi.create(chore),
    onSuccess: () => {
      // Invalidate all chore queries to refetch
      queryClient.invalidateQueries({ queryKey: choreKeys.all });
    },
  });
}

/**
 * Update a chore
 */
export function useUpdateChore() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<NewChore> }) =>
      choreApi.update(id, updates),
    onSuccess: (data, variables) => {
      // Update the cache with the new data
      queryClient.setQueryData(choreKeys.detail(variables.id), data);
      // Invalidate lists to refetch
      queryClient.invalidateQueries({ queryKey: choreKeys.lists() });
    },
  });
}

/**
 * Delete a chore
 */
export function useDeleteChore() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => choreApi.delete(id),
    onSuccess: (_, id) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: choreKeys.detail(id) });
      // Invalidate lists to refetch
      queryClient.invalidateQueries({ queryKey: choreKeys.lists() });
    },
  });
}

/**
 * Archive/unarchive a chore
 */
export function useArchiveChore() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, archived }: { id: string; archived: boolean }) =>
      choreApi.archive(id, archived),
    onSuccess: () => {
      // Invalidate all chore queries
      queryClient.invalidateQueries({ queryKey: choreKeys.all });
    },
  });
}
