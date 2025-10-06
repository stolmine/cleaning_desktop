import { format } from 'date-fns';

export const CHART_COLORS = {
  primary: '#3b82f6',
  secondary: '#8b5cf6',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  blue: '#3b82f6',
  purple: '#8b5cf6',
  green: '#10b981',
  amber: '#f59e0b',
  red: '#ef4444',
  gray: '#6b7280',
};

export const CHART_GRADIENTS = {
  blue: ['#3b82f6', '#2563eb'],
  purple: ['#8b5cf6', '#7c3aed'],
  green: ['#10b981', '#059669'],
  amber: ['#f59e0b', '#d97706'],
  gradient: ['#3b82f6', '#8b5cf6'],
};

export function formatAxisDate(dateStr: string, format: 'short' | 'medium' | 'long' = 'short'): string {
  const date = new Date(dateStr);

  switch (format) {
    case 'short':
      return formatDate(date, 'MMM d');
    case 'medium':
      return formatDate(date, 'MMM d, yyyy');
    case 'long':
      return formatDate(date, 'EEEE, MMMM d, yyyy');
    default:
      return formatDate(date, 'MMM d');
  }
}

function formatDate(date: Date, formatStr: string): string {
  return format(date, formatStr);
}

export function getHeatmapColor(intensity: number, isDark = false): string {
  if (intensity === 0) {
    return isDark ? '#1e293b' : '#f3f4f6';
  }

  const baseColor = isDark ? [59, 130, 246] : [59, 130, 246];
  const minOpacity = 0.2;
  const maxOpacity = 1.0;
  const opacity = minOpacity + intensity * (maxOpacity - minOpacity);

  return `rgba(${baseColor[0]}, ${baseColor[1]}, ${baseColor[2]}, ${opacity})`;
}

export function formatChartNumber(value: number): string {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}k`;
  }
  return value.toString();
}

export function formatPercentage(value: number): string {
  return `${Math.round(value)}%`;
}

export function getTrendColor(direction: 'up' | 'down' | 'neutral'): string {
  switch (direction) {
    case 'up':
      return CHART_COLORS.success;
    case 'down':
      return CHART_COLORS.error;
    case 'neutral':
      return CHART_COLORS.gray;
  }
}

export const CHART_CONFIG = {
  animationDuration: 400,
  animationEasing: 'ease-out' as const,
  margin: { top: 5, right: 30, left: 0, bottom: 5 },
  grid: {
    strokeDasharray: '3 3',
    stroke: '#e5e7eb',
  },
  axis: {
    stroke: '#9ca3af',
    fontSize: 12,
  },
};

export function createGradientDef(id: string, colors: [string, string]) {
  return {
    id,
    colors: [
      { offset: '0%', color: colors[0] },
      { offset: '100%', color: colors[1] },
    ],
  };
}

export const RESPONSIVE_CHART_CONFIG = {
  mobile: {
    height: 200,
    fontSize: 10,
    hideYAxis: true,
  },
  tablet: {
    height: 300,
    fontSize: 12,
    hideYAxis: false,
  },
  desktop: {
    height: 350,
    fontSize: 12,
    hideYAxis: false,
  },
};

export function getResponsiveChartHeight(width: number): number {
  if (width < 640) return RESPONSIVE_CHART_CONFIG.mobile.height;
  if (width < 1024) return RESPONSIVE_CHART_CONFIG.tablet.height;
  return RESPONSIVE_CHART_CONFIG.desktop.height;
}
