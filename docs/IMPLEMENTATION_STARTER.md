# Implementation Starter Guide
## Quick Start Code Snippets for Desktop Cleaning Tracker

**Purpose:** Get developers building immediately with copy-paste code examples.
**Date:** 2025-10-06

---

## Table of Contents

1. [Project Setup](#1-project-setup)
2. [Design System Setup](#2-design-system-setup)
3. [Core Components](#3-core-components)
4. [State Management](#4-state-management)
5. [Electron Setup](#5-electron-setup)
6. [Database Schema](#6-database-schema)
7. [Common Patterns](#7-common-patterns)

---

## 1. PROJECT SETUP

### 1.1 Initialize Project

```bash
# Create new Vite + React + TypeScript + Electron project
npm create vite@latest cleaning-tracker -- --template react-ts
cd cleaning-tracker

# Install core dependencies
npm install electron electron-builder
npm install -D vite-plugin-electron vite-plugin-electron-renderer

# Install UI dependencies
npm install framer-motion
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-checkbox
npm install class-variance-authority clsx tailwind-merge
npm install lucide-react

# Install state management
npm install zustand @tanstack/react-query

# Install database
npm install better-sqlite3
npm install -D @types/better-sqlite3

# Install dev tools
npm install -D tailwindcss postcss autoprefixer
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

### 1.2 Tailwind Config

```javascript
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
```

---

## 2. DESIGN SYSTEM SETUP

### 2.1 CSS Variables

```css
/* src/styles/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* Base Colors - Light Mode */
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;

    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;

    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;

    --primary: 221.2 83.2% 53.3%; /* #2563eb */
    --primary-foreground: 210 40% 98%;

    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;

    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;

    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;

    --destructive: 0 84.2% 60.2%; /* #dc2626 */
    --destructive-foreground: 210 40% 98%;

    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 221.2 83.2% 53.3%;

    --radius: 0.5rem;

    /* Custom - Mode Accents */
    --mode-point: 38 92% 50%; /* #f59e0b */
    --mode-schedule: 221.2 83.2% 53.3%; /* #2563eb */
    --mode-hybrid: 258.3 89.5% 66.3%; /* #8b5cf6 */

    /* Custom - Task States */
    --task-completed: 158.1 64.4% 51.6%; /* #059669 */
    --task-overdue: 0 84.2% 60.2%; /* #dc2626 */
    --task-scheduled: 221.2 83.2% 53.3%; /* #2563eb */
    --task-bonus: 258.3 89.5% 66.3%; /* #8b5cf6 */

    /* Spacing (for direct use) */
    --space-1: 0.25rem;
    --space-2: 0.5rem;
    --space-3: 0.75rem;
    --space-4: 1rem;
    --space-6: 1.5rem;
    --space-8: 2rem;
  }

  .dark {
    /* Base Colors - Dark Mode */
    --background: 222.2 84% 4.9%; /* #0f172a */
    --foreground: 210 40% 98%;

    --card: 217.2 32.6% 17.5%; /* #1e293b */
    --card-foreground: 210 40% 98%;

    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;

    --primary: 217.2 91.2% 59.8%; /* #3b82f6 */
    --primary-foreground: 222.2 47.4% 11.2%;

    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;

    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;

    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;

    --destructive: 0 62.8% 60%; /* #f87171 */
    --destructive-foreground: 210 40% 98%;

    --border: 215 27.9% 16.9%;
    --input: 215 27.9% 16.9%;
    --ring: 224.3 76.3% 48%;

    /* Custom - Mode Accents (adjusted for dark) */
    --mode-point: 45 93.4% 71.6%; /* #fbbf24 */
    --mode-schedule: 217.2 91.2% 59.8%; /* #3b82f6 */
    --mode-hybrid: 258.3 89.5% 76.3%; /* #a78bfa */

    /* Custom - Task States (adjusted for dark) */
    --task-completed: 160 84.1% 39.4%; /* #10b981 */
    --task-overdue: 0 62.8% 60%; /* #f87171 */
    --task-scheduled: 217.2 91.2% 59.8%; /* #3b82f6 */
    --task-bonus: 258.3 89.5% 76.3%; /* #a78bfa */
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
    font-feature-settings: "rlig" 1, "calt" 1;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### 2.2 Utility Functions

```typescript
// src/lib/utils.ts
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Date utilities
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
}

export function isSameDay(date1: Date, date2: Date): boolean {
  return date1.getFullYear() === date2.getFullYear() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getDate() === date2.getDate();
}

export function isToday(date: Date): boolean {
  return isSameDay(date, new Date());
}

// Point calculations
export function calculateProgress(current: number, goal: number): number {
  return Math.min(Math.round((current / goal) * 100), 100);
}

// Streak calculations
export function calculateStreak(completions: { date: string }[]): number {
  if (completions.length === 0) return 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const sortedDates = completions
    .map(c => new Date(c.date))
    .sort((a, b) => b.getTime() - a.getTime());

  let streak = 0;
  let currentDate = new Date(today);

  for (const date of sortedDates) {
    if (isSameDay(date, currentDate)) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}
```

---

## 3. CORE COMPONENTS

### 3.1 Button Component

```typescript
// src/components/ui/button.tsx
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm hover:shadow-md hover:-translate-y-0.5",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
```

### 3.2 Task Card Component

```typescript
// src/components/tasks/TaskCard.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Clock, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export interface Task {
  id: string;
  name: string;
  points: number;
  completed: boolean;
  scheduled: boolean;
  overdue: boolean;
  scheduleInfo?: string;
  completedAt?: Date;
}

interface TaskCardProps {
  task: Task;
  onComplete: (taskId: string) => void;
  onEdit?: (taskId: string) => void;
  className?: string;
}

export function TaskCard({ task, onComplete, onEdit, className }: TaskCardProps) {
  const [isHovered, setIsHovered] = React.useState(false);

  const cardVariants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.0,
      y: -2,
      transition: { duration: 0.15 }
    },
    tap: { scale: 0.98 }
  };

  const getCardStyles = () => {
    if (task.completed) {
      return 'bg-green-50 dark:bg-green-950/20 border-green-600 opacity-80';
    }
    if (task.overdue) {
      return 'bg-red-50 dark:bg-red-950/20 border-red-600 shadow-[0_0_0_3px_rgba(220,38,38,0.1)]';
    }
    if (task.scheduled) {
      return 'bg-blue-50 dark:bg-blue-950/20 border-blue-600';
    }
    return 'bg-card border-border hover:border-primary';
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={cn(
        "border-2 rounded-lg p-4 cursor-pointer transition-all",
        "shadow-sm hover:shadow-md",
        getCardStyles(),
        className
      )}
      onClick={() => onComplete(task.id)}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          {/* Checkbox */}
          <div className="mt-0.5">
            {task.completed ? (
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            ) : (
              <Circle className="w-5 h-5 text-muted-foreground" />
            )}
          </div>

          {/* Task Info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-base">
              {task.name}
            </h3>

            {task.completed && task.completedAt && (
              <p className="text-sm text-muted-foreground mt-1">
                Completed at {new Intl.DateTimeFormat('en-US', {
                  hour: 'numeric',
                  minute: '2-digit'
                }).format(task.completedAt)}
              </p>
            )}

            {!task.completed && task.scheduleInfo && (
              <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {task.scheduleInfo}
              </p>
            )}

            {task.overdue && (
              <p className="text-sm text-red-600 dark:text-red-400 mt-1 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Overdue
              </p>
            )}
          </div>
        </div>

        {/* Points */}
        <div className="font-mono text-sm font-medium text-muted-foreground ml-3">
          {task.points} pts
        </div>
      </div>

      {/* Actions (shown on hover) */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{
          height: isHovered ? 'auto' : 0,
          opacity: isHovered ? 1 : 0
        }}
        transition={{ duration: 0.2 }}
        className="overflow-hidden"
      >
        <div className="pt-3 mt-3 border-t border-border flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onComplete(task.id);
            }}
          >
            {task.completed ? 'Undo' : 'Complete'}
          </Button>
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(task.id);
              }}
            >
              Edit
            </Button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
```

### 3.3 Progress Bar Component

```typescript
// src/components/ui/progress.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ProgressProps {
  value: number; // 0-100
  max?: number;
  showLabel?: boolean;
  className?: string;
  animate?: boolean;
}

export function Progress({
  value,
  max = 100,
  showLabel = true,
  className,
  animate = true
}: ProgressProps) {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex justify-between text-sm mb-2">
          <span className="font-medium">{value}/{max} pts</span>
          <span className="text-muted-foreground">{Math.round(percentage)}%</span>
        </div>
      )}

      <div className="h-2 bg-secondary rounded-full overflow-hidden relative">
        <motion.div
          className={cn(
            "h-full rounded-full relative",
            "bg-gradient-to-r from-primary to-primary/80"
          )}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{
            duration: animate ? 0.4 : 0,
            ease: [0.4, 0.0, 0.6, 1]
          }}
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
        </motion.div>
      </div>
    </div>
  );
}

// Add to tailwind.config.js:
// animation: {
//   shimmer: 'shimmer 2s infinite',
// },
// keyframes: {
//   shimmer: {
//     '0%': { transform: 'translateX(-100%)' },
//     '100%': { transform: 'translateX(100%)' },
//   },
// }
```

---

## 4. STATE MANAGEMENT

### 4.1 Zustand Store

```typescript
// src/stores/appStore.ts
import create from 'zustand';
import { persist } from 'zustand/middleware';

export type TrackingMode = 'point' | 'schedule' | 'hybrid';
export type CalendarView = 'day' | 'week' | 'month';

interface AppState {
  // UI State
  sidebarOpen: boolean;
  currentView: CalendarView;
  selectedDate: Date;
  darkMode: boolean;

  // Settings
  trackingMode: TrackingMode;
  dailyPointGoal: number;
  weeklyPointGoal: number;

  // Actions
  toggleSidebar: () => void;
  setView: (view: CalendarView) => void;
  setDate: (date: Date) => void;
  toggleDarkMode: () => void;
  setTrackingMode: (mode: TrackingMode) => void;
  setDailyGoal: (goal: number) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Initial state
      sidebarOpen: true,
      currentView: 'day',
      selectedDate: new Date(),
      darkMode: false,
      trackingMode: 'hybrid',
      dailyPointGoal: 60,
      weeklyPointGoal: 360,

      // Actions
      toggleSidebar: () => set((state) => ({
        sidebarOpen: !state.sidebarOpen
      })),

      setView: (view) => set({ currentView: view }),

      setDate: (date) => set({ selectedDate: date }),

      toggleDarkMode: () => set((state) => {
        const newDarkMode = !state.darkMode;

        // Update DOM
        if (newDarkMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }

        return { darkMode: newDarkMode };
      }),

      setTrackingMode: (mode) => set({ trackingMode: mode }),

      setDailyGoal: (goal) => set({ dailyPointGoal: goal }),
    }),
    {
      name: 'cleaning-tracker-storage',
    }
  )
);
```

### 4.2 React Query Setup

```typescript
// src/lib/queryClient.ts
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 10, // 10 minutes
      refetchOnWindowFocus: false,
    },
  },
});

// src/hooks/useTasks.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export function useTasks(date: Date) {
  return useQuery({
    queryKey: ['tasks', date.toISOString().split('T')[0]],
    queryFn: () => window.electron.getTasks(date),
  });
}

export function useCompleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskId: string) => window.electron.completeTask(taskId),

    // Optimistic update
    onMutate: async (taskId) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });

      const previousTasks = queryClient.getQueryData(['tasks']);

      // Update cache optimistically
      queryClient.setQueryData(['tasks'], (old: any) => {
        return old?.map((task: any) =>
          task.id === taskId ? { ...task, completed: true } : task
        );
      });

      return { previousTasks };
    },

    // Rollback on error
    onError: (err, taskId, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(['tasks'], context.previousTasks);
      }
    },

    // Refetch on success
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      queryClient.invalidateQueries({ queryKey: ['progress'] });
    },
  });
}
```

---

## 5. ELECTRON SETUP

### 5.1 Main Process

```typescript
// electron/main.ts
import { app, BrowserWindow, ipcMain, Tray, Menu, globalShortcut } from 'electron';
import path from 'path';
import Database from 'better-sqlite3';

let mainWindow: BrowserWindow | null = null;
let tray: Tray | null = null;
let db: Database.Database;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 768,
    titleBarStyle: 'hidden',
    backgroundColor: '#ffffff',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}

function createTray() {
  tray = new Tray(path.join(__dirname, '../assets/tray-icon.png'));

  const contextMenu = Menu.buildFromTemplate([
    { label: 'Show App', click: () => mainWindow?.show() },
    { type: 'separator' },
    { label: 'Quit', click: () => app.quit() },
  ]);

  tray.setContextMenu(contextMenu);
  tray.setToolTip('Cleaning Tracker');

  tray.on('click', () => {
    mainWindow?.show();
  });
}

function registerGlobalShortcuts() {
  // Quick entry: Cmd/Ctrl + Shift + C
  globalShortcut.register('CommandOrControl+Shift+C', () => {
    // Open quick entry window
    mainWindow?.webContents.send('open-quick-entry');
  });
}

function initDatabase() {
  const dbPath = path.join(app.getPath('userData'), 'database.db');
  db = new Database(dbPath);

  // Create tables (see section 6 for schema)
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      points INTEGER NOT NULL,
      schedule_type TEXT,
      recurrence TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS completions (
      id TEXT PRIMARY KEY,
      task_id TEXT NOT NULL,
      completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      notes TEXT,
      FOREIGN KEY (task_id) REFERENCES tasks(id)
    );
  `);
}

app.whenReady().then(() => {
  initDatabase();
  createWindow();
  createTray();
  registerGlobalShortcuts();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// IPC Handlers
ipcMain.handle('get-tasks', async (event, date: string) => {
  const stmt = db.prepare(`
    SELECT t.*,
           c.completed_at
    FROM tasks t
    LEFT JOIN completions c ON t.id = c.task_id
      AND DATE(c.completed_at) = DATE(?)
    WHERE t.deleted_at IS NULL
  `);

  return stmt.all(date);
});

ipcMain.handle('complete-task', async (event, taskId: string) => {
  const stmt = db.prepare(`
    INSERT INTO completions (id, task_id, completed_at)
    VALUES (?, ?, CURRENT_TIMESTAMP)
  `);

  const id = `completion-${Date.now()}`;
  stmt.run(id, taskId);

  return { success: true };
});
```

### 5.2 Preload Script

```typescript
// electron/preload.ts
import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electron', {
  getTasks: (date: Date) => ipcRenderer.invoke('get-tasks', date.toISOString()),
  completeTask: (taskId: string) => ipcRenderer.invoke('complete-task', taskId),
  createTask: (task: any) => ipcRenderer.invoke('create-task', task),
  updateTask: (taskId: string, updates: any) => ipcRenderer.invoke('update-task', taskId, updates),
  deleteTask: (taskId: string) => ipcRenderer.invoke('delete-task', taskId),

  // Settings
  getSettings: () => ipcRenderer.invoke('get-settings'),
  updateSettings: (settings: any) => ipcRenderer.invoke('update-settings', settings),

  // Stats
  getProgress: (date: Date) => ipcRenderer.invoke('get-progress', date.toISOString()),
  getStreak: () => ipcRenderer.invoke('get-streak'),

  // Event listeners
  onQuickEntry: (callback: () => void) => {
    ipcRenderer.on('open-quick-entry', callback);
  },
});

// Type definitions for TypeScript
declare global {
  interface Window {
    electron: {
      getTasks: (date: Date) => Promise<any[]>;
      completeTask: (taskId: string) => Promise<{ success: boolean }>;
      createTask: (task: any) => Promise<any>;
      updateTask: (taskId: string, updates: any) => Promise<any>;
      deleteTask: (taskId: string) => Promise<void>;
      getSettings: () => Promise<any>;
      updateSettings: (settings: any) => Promise<void>;
      getProgress: (date: Date) => Promise<any>;
      getStreak: () => Promise<number>;
      onQuickEntry: (callback: () => void) => void;
    };
  }
}
```

---

## 6. DATABASE SCHEMA

### 6.1 SQLite Schema

```sql
-- tasks table
CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  points INTEGER NOT NULL DEFAULT 10,

  -- Scheduling
  schedule_type TEXT CHECK(schedule_type IN ('fixed', 'adaptive', 'none')),
  recurrence TEXT, -- JSON: {"type": "days", "value": [1,3,5]} or {"type": "interval", "days": 3}

  -- Display
  category TEXT,
  icon TEXT,
  color TEXT,
  notes TEXT,

  -- Timestamps
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  deleted_at DATETIME
);

-- completions table
CREATE TABLE completions (
  id TEXT PRIMARY KEY,
  task_id TEXT NOT NULL,
  completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,

  -- Optional metadata
  quality_rating INTEGER CHECK(quality_rating BETWEEN 1 AND 5),
  time_spent INTEGER, -- minutes
  notes TEXT,

  FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE
);

-- settings table (key-value store)
CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL, -- JSON
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_completions_task_id ON completions(task_id);
CREATE INDEX idx_completions_date ON completions(DATE(completed_at));
CREATE INDEX idx_tasks_deleted ON tasks(deleted_at) WHERE deleted_at IS NULL;

-- Initial settings
INSERT INTO settings (key, value) VALUES
  ('tracking_mode', '"hybrid"'),
  ('daily_point_goal', '60'),
  ('weekly_point_goal', '360'),
  ('week_start_day', '1'); -- Monday
```

### 6.2 Database Helper Functions

```typescript
// electron/database.ts
import Database from 'better-sqlite3';

export class TaskDatabase {
  private db: Database.Database;

  constructor(dbPath: string) {
    this.db = new Database(dbPath);
    this.initSchema();
  }

  private initSchema() {
    // Execute schema from above
  }

  // Tasks
  getTasks(date?: Date) {
    if (!date) {
      return this.db.prepare(`
        SELECT * FROM tasks
        WHERE deleted_at IS NULL
        ORDER BY created_at DESC
      `).all();
    }

    const dateStr = date.toISOString().split('T')[0];

    return this.db.prepare(`
      SELECT
        t.*,
        c.id as completion_id,
        c.completed_at,
        c.quality_rating
      FROM tasks t
      LEFT JOIN completions c
        ON t.id = c.task_id
        AND DATE(c.completed_at) = ?
      WHERE t.deleted_at IS NULL
    `).all(dateStr);
  }

  createTask(task: {
    name: string;
    points: number;
    scheduleType?: string;
    recurrence?: object;
  }) {
    const id = `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    this.db.prepare(`
      INSERT INTO tasks (id, name, points, schedule_type, recurrence)
      VALUES (?, ?, ?, ?, ?)
    `).run(
      id,
      task.name,
      task.points,
      task.scheduleType || 'none',
      task.recurrence ? JSON.stringify(task.recurrence) : null
    );

    return this.getTasks().find(t => t.id === id);
  }

  completeTask(taskId: string, completedAt?: Date) {
    const id = `completion-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const date = completedAt || new Date();

    this.db.prepare(`
      INSERT INTO completions (id, task_id, completed_at)
      VALUES (?, ?, ?)
    `).run(id, taskId, date.toISOString());

    return { id, taskId, completedAt: date };
  }

  // Progress
  getProgress(date: Date) {
    const dateStr = date.toISOString().split('T')[0];

    const result = this.db.prepare(`
      SELECT
        SUM(t.points) as total_points,
        COUNT(*) as total_tasks,
        COUNT(c.id) as completed_tasks
      FROM tasks t
      LEFT JOIN completions c
        ON t.id = c.task_id
        AND DATE(c.completed_at) = ?
      WHERE t.deleted_at IS NULL
    `).get(dateStr);

    return result;
  }

  getStreak() {
    const completions = this.db.prepare(`
      SELECT DISTINCT DATE(completed_at) as date
      FROM completions
      ORDER BY date DESC
      LIMIT 365
    `).all();

    // Calculate streak (see utils.ts calculateStreak function)
    return calculateStreak(completions);
  }
}
```

---

## 7. COMMON PATTERNS

### 7.1 Keyboard Shortcuts Hook

```typescript
// src/hooks/useKeyboard.ts
import { useEffect } from 'react';

export function useKeyboard(
  key: string,
  callback: () => void,
  modifiers?: {
    ctrl?: boolean;
    shift?: boolean;
    alt?: boolean;
    meta?: boolean;
  }
) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const matchesKey = e.key.toLowerCase() === key.toLowerCase();
      const matchesCtrl = !modifiers?.ctrl || e.ctrlKey;
      const matchesShift = !modifiers?.shift || e.shiftKey;
      const matchesAlt = !modifiers?.alt || e.altKey;
      const matchesMeta = !modifiers?.meta || e.metaKey;

      if (matchesKey && matchesCtrl && matchesShift && matchesAlt && matchesMeta) {
        e.preventDefault();
        callback();
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [key, callback, modifiers]);
}

// Usage:
// useKeyboard('t', () => setDate(new Date()), { ctrl: true });
// useKeyboard('ArrowLeft', () => goToPreviousDay());
```

### 7.2 Animation Wrapper

```typescript
// src/components/ui/animated-number.tsx
import React from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

interface AnimatedNumberProps {
  value: number;
  duration?: number;
  className?: string;
}

export function AnimatedNumber({ value, duration = 500, className }: AnimatedNumberProps) {
  const spring = useSpring(0, { duration });
  const display = useTransform(spring, (current) =>
    Math.round(current)
  );

  React.useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <motion.span className={className}>{display}</motion.span>;
}

// Usage:
// <AnimatedNumber value={points} className="font-mono text-2xl" />
```

### 7.3 Date Navigation Hook

```typescript
// src/hooks/useDateNavigation.ts
import { useAppStore } from '@/stores/appStore';

export function useDateNavigation() {
  const { selectedDate, setDate } = useAppStore();

  const goToToday = () => {
    setDate(new Date());
  };

  const goToPreviousDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    setDate(newDate);
  };

  const goToNextDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 1);
    setDate(newDate);
  };

  const goToPreviousWeek = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 7);
    setDate(newDate);
  };

  const goToNextWeek = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 7);
    setDate(newDate);
  };

  const goToPreviousMonth = () => {
    const newDate = new Date(selectedDate);
    newDate.setMonth(newDate.getMonth() - 1);
    setDate(newDate);
  };

  const goToNextMonth = () => {
    const newDate = new Date(selectedDate);
    newDate.setMonth(newDate.getMonth() + 1);
    setDate(newDate);
  };

  return {
    selectedDate,
    goToToday,
    goToPreviousDay,
    goToNextDay,
    goToPreviousWeek,
    goToNextWeek,
    goToPreviousMonth,
    goToNextMonth,
  };
}
```

---

## NEXT STEPS

1. **Set up project structure** using the commands in section 1
2. **Copy design system CSS** from section 2
3. **Build core components** starting with Button and TaskCard
4. **Set up state management** with Zustand and React Query
5. **Configure Electron** with main and preload scripts
6. **Initialize database** with SQLite schema
7. **Start building views** (Calendar Day View first)

**Reference the main design documents for:**
- Detailed layouts: `DESKTOP_VISUAL_REFERENCE.md`
- Animation specs: `DESKTOP_UX_DEEP_DESIGN.md` section 3
- Complete component library: `DESKTOP_UX_DEEP_DESIGN.md` section 4.5
- Keyboard shortcuts: `DESKTOP_UX_DEEP_DESIGN.md` section 2.1

---

**Happy coding! Build something beautiful.**

End of Implementation Starter Guide.
