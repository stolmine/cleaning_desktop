/**
 * React hooks for Settings operations
 * Uses TanStack Query for data fetching and caching
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { settingsApi } from '../lib/api';

/**
 * Query key factory for settings
 */
export const settingKeys = {
  all: ['settings'] as const,
  detail: (key: string) => [...settingKeys.all, key] as const,
};

/**
 * Get all settings
 */
export function useSettings() {
  return useQuery({
    queryKey: settingKeys.all,
    queryFn: () => settingsApi.getAll(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

/**
 * Get a specific setting by key
 */
export function useSetting<T = any>(key: string, defaultValue?: T) {
  return useQuery({
    queryKey: settingKeys.detail(key),
    queryFn: () => settingsApi.get(key),
    staleTime: 1000 * 60 * 5, // 5 minutes
    select: (data) => (data === null && defaultValue !== undefined ? defaultValue : data) as T,
  });
}

/**
 * Update a setting
 */
export function useUpdateSetting() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ key, value }: { key: string; value: any }) =>
      settingsApi.set(key, value),
    onSuccess: (_, variables) => {
      // Update the cache for this specific setting
      queryClient.setQueryData(settingKeys.detail(variables.key), variables.value);
      // Invalidate all settings to refetch
      queryClient.invalidateQueries({ queryKey: settingKeys.all });
    },
  });
}

/**
 * Convenience hooks for common settings
 */

export function useTrackingMode() {
  return useSetting<'point' | 'schedule' | 'hybrid'>('tracking_mode', 'hybrid');
}

export function useDailyPointGoal() {
  return useSetting<number>('daily_point_goal', 60);
}

export function useWeeklyPointGoal() {
  return useSetting<number>('weekly_point_goal', 360);
}

export function useWeekStartDay() {
  return useSetting<number>('week_start_day', 1);
}

export function useNotificationsEnabled() {
  return useSetting<boolean>('notifications_enabled', true);
}

export function useDarkMode() {
  return useSetting<boolean>('dark_mode', false);
}
