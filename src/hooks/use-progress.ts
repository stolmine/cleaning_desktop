/**
 * React hooks for Progress tracking
 * Uses TanStack Query for data fetching and caching
 */

import * as React from 'react';
import { useQuery } from '@tanstack/react-query';
import { progressApi } from '../lib/api';

/**
 * Query key factory for progress
 */
export const progressKeys = {
  all: ['progress'] as const,
  snapshot: (date: Date) => [...progressKeys.all, 'snapshot', date.toISOString()] as const,
};

/**
 * Get progress snapshot for a date
 * Automatically calculates if not cached
 */
export function useProgress(date: Date) {
  return useQuery({
    queryKey: progressKeys.snapshot(date),
    queryFn: async () => {
      // Try to get cached snapshot first
      let snapshot = await progressApi.getSnapshot(date);

      // If no snapshot exists or it's old, calculate fresh
      if (!snapshot) {
        snapshot = await progressApi.calculate(date);
      }

      return snapshot;
    },
    staleTime: 0, // Always refetch when invalidated
  });
}

/**
 * Get today's progress
 * Creates a stable date reference to prevent infinite refetch loops
 */
export function useTodayProgress() {
  // Create a stable date normalized to start of day
  // We use useMemo to ensure the date object reference stays the same
  const today = React.useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  return useProgress(today);
}

/**
 * Calculate progress percentage
 */
export function useProgressPercentage(date: Date) {
  const { data: progress } = useProgress(date);

  if (!progress) return 0;

  const pointsGoal = progress.pointsGoal || 60;
  const pointsEarned = progress.pointsEarned || 0;

  return Math.min(Math.round((pointsEarned / pointsGoal) * 100), 100);
}

/**
 * Get completion rate
 */
export function useCompletionRate(date: Date) {
  const { data: progress } = useProgress(date);

  if (!progress || !progress.totalChores) return 0;

  return Math.round((progress.completedChores! / progress.totalChores) * 100);
}
