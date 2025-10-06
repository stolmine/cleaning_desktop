# Database Layer Quick Reference

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Initialize App with Database
```typescript
// In your App.tsx or main component
import { useEffect } from 'react';
import { QueryProvider } from './lib/query-provider';
import { initDatabase, seedDatabase } from './db';

function App() {
  useEffect(() => {
    async function init() {
      await initDatabase();
      await seedDatabase(); // Adds sample data if database is empty
    }
    init();
  }, []);

  return (
    <QueryProvider>
      <YourMainComponent />
    </QueryProvider>
  );
}
```

## Common Operations

### Get Today's Chores
```typescript
import { useChoresForDate } from './hooks/use-chores';

function TodayView() {
  const { data: chores, isLoading, error } = useChoresForDate(new Date());

  if (isLoading) return <Spinner />;
  if (error) return <Error message={error.message} />;

  return (
    <div>
      {chores?.map(chore => (
        <ChoreCard key={chore.id} chore={chore} />
      ))}
    </div>
  );
}
```

### Complete a Chore
```typescript
import { useCompleteChore } from './hooks/use-completions';

function ChoreCard({ chore }) {
  const completeChore = useCompleteChore();

  const handleComplete = async () => {
    await completeChore.mutateAsync({
      choreId: chore.id,
      pointsEarned: chore.points,
      completedAt: new Date().toISOString(),
    });
  };

  return (
    <button onClick={handleComplete} disabled={completeChore.isPending}>
      {completeChore.isPending ? 'Completing...' : 'Mark Complete'}
    </button>
  );
}
```

### Create a Chore
```typescript
import { useCreateChore } from './hooks/use-chores';

function NewChoreForm() {
  const createChore = useCreateChore();

  const handleSubmit = async (formData) => {
    await createChore.mutateAsync({
      name: formData.name,
      points: formData.points || 10,
      scheduleType: 'daily',
      category: formData.category,
      difficulty: 'medium',
    });
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

### Update Settings
```typescript
import { useTrackingMode, useUpdateSetting } from './hooks/use-settings';

function SettingsPanel() {
  const { data: mode } = useTrackingMode();
  const updateSetting = useUpdateSetting();

  const handleModeChange = (newMode: 'point' | 'schedule' | 'hybrid') => {
    updateSetting.mutate({ key: 'tracking_mode', value: newMode });
  };

  return (
    <select value={mode} onChange={(e) => handleModeChange(e.target.value)}>
      <option value="point">Point Mode</option>
      <option value="schedule">Schedule Mode</option>
      <option value="hybrid">Hybrid Mode</option>
    </select>
  );
}
```

### Show Progress
```typescript
import { useTodayProgress, useProgressPercentage } from './hooks/use-progress';

function ProgressBar() {
  const { data: progress } = useTodayProgress();
  const percentage = useProgressPercentage(new Date());

  return (
    <div>
      <div className="progress-text">
        {progress?.pointsEarned} / {progress?.pointsGoal} points
      </div>
      <div className="progress-bar">
        <div style={{ width: `${percentage}%` }} className="progress-fill" />
      </div>
    </div>
  );
}
```

## API Reference

### Chore API
```typescript
import { choreApi } from './lib/api';

// Get all chores
const chores = await choreApi.getAll();
const archivedChores = await choreApi.getAll(true);

// Get chore by ID
const chore = await choreApi.getById('chore_123');

// Get chores for date
const todayChores = await choreApi.getForDate(new Date());

// Create chore
const newChore = await choreApi.create({
  name: 'Vacuum living room',
  points: 20,
  scheduleType: 'weekly',
  recurrence: JSON.stringify({ type: 'weekly', days: [1, 4] }),
});

// Update chore
const updated = await choreApi.update('chore_123', {
  points: 25,
  difficulty: 'hard',
});

// Delete chore (soft delete)
await choreApi.delete('chore_123');

// Archive chore
await choreApi.archive('chore_123', true);
```

### Completion API
```typescript
import { completionApi } from './lib/api';

// Get completions for date
const completions = await completionApi.getForDate(new Date());

// Get completions for chore
const choreCompletions = await completionApi.getForChore('chore_123');

// Create completion
const completion = await completionApi.create({
  choreId: 'chore_123',
  pointsEarned: 20,
  completedAt: new Date().toISOString(),
  qualityRating: 5,
});

// Delete completion
await completionApi.delete('completion_123');
```

### Settings API
```typescript
import { settingsApi } from './lib/api';

// Get all settings
const settings = await settingsApi.getAll();
// Returns: { tracking_mode: 'hybrid', daily_point_goal: 60, ... }

// Get specific setting
const trackingMode = await settingsApi.get('tracking_mode');

// Update setting
await settingsApi.set('daily_point_goal', 80);
```

### Progress API
```typescript
import { progressApi } from './lib/api';

// Get cached snapshot
const snapshot = await progressApi.getSnapshot(new Date());

// Calculate fresh progress
const progress = await progressApi.calculate(new Date());
```

## React Hooks Reference

### Chore Hooks
- `useChores(includeArchived?)` - Get all chores
- `useChore(id)` - Get single chore by ID
- `useChoresForDate(date)` - Get chores for specific date
- `useCreateChore()` - Create new chore mutation
- `useUpdateChore()` - Update chore mutation
- `useDeleteChore()` - Delete chore mutation
- `useArchiveChore()` - Archive chore mutation

### Completion Hooks
- `useCompletionsForDate(date)` - Get completions for date
- `useCompletionsForChore(choreId, limit?)` - Get chore's completion history
- `useCompleteChore()` - Complete chore mutation
- `useDeleteCompletion()` - Delete completion mutation

### Settings Hooks
- `useSettings()` - Get all settings
- `useSetting(key, defaultValue?)` - Get specific setting
- `useUpdateSetting()` - Update setting mutation
- `useTrackingMode()` - Get tracking mode
- `useDailyPointGoal()` - Get daily point goal
- `useWeeklyPointGoal()` - Get weekly point goal
- `useDarkMode()` - Get dark mode setting

### Progress Hooks
- `useProgress(date)` - Get progress for date
- `useTodayProgress()` - Get today's progress
- `useProgressPercentage(date)` - Get progress percentage
- `useCompletionRate(date)` - Get completion rate

## Database Schema Quick Reference

### Chore Fields
```typescript
{
  id: string;                    // Primary key
  name: string;                  // Chore name
  description?: string;          // Optional description
  points: number;                // Points earned (default: 10)
  scheduleType: 'fixed' | 'adaptive' | 'flexible' | 'none';
  recurrence?: string;           // JSON schedule config
  category?: string;             // Category name
  icon?: string;                 // Icon identifier
  color?: string;                // Color hex code
  difficulty: 'easy' | 'medium' | 'hard';
  priority: number;              // Sort order
}
```

### Completion Fields
```typescript
{
  id: string;                    // Primary key
  choreId: string;               // Foreign key to chores
  completedAt: string;           // ISO timestamp
  pointsEarned: number;          // Points for this completion
  qualityRating?: number;        // 1-5 scale
  timeSpent?: number;            // Minutes
  notes?: string;                // User notes
}
```

### Recurrence Patterns
```typescript
// Daily
{ type: 'daily' }

// Weekly on specific days (0 = Sunday)
{ type: 'weekly', days: [1, 3, 5] }  // Mon, Wed, Fri

// Every N days from completion
{ type: 'interval', days: 3, fromCompletion: true }

// Monthly on specific day
{ type: 'monthly', dayOfMonth: 15 }
```

## Common Patterns

### Loading States
```typescript
const { data, isLoading, isError, error } = useChores();

if (isLoading) return <Spinner />;
if (isError) return <Error message={error.message} />;
return <ChoreList chores={data} />;
```

### Optimistic Updates
Automatically handled by the completion hook:
```typescript
const completeChore = useCompleteChore();

// UI updates immediately, rollback on error
await completeChore.mutateAsync({ ... });
```

### Error Handling
```typescript
const createChore = useCreateChore();

const handleCreate = async (data) => {
  try {
    await createChore.mutateAsync(data);
    toast.success('Chore created!');
  } catch (error) {
    toast.error(`Failed: ${error.message}`);
  }
};
```

### Conditional Queries
```typescript
// Only fetch if ID exists
const { data } = useChore(choreId || '');

// Or with enabled option
const { data } = useQuery({
  queryKey: ['chore', choreId],
  queryFn: () => choreApi.getById(choreId!),
  enabled: !!choreId,
});
```

## Development Tools

### View Database
```bash
npm run db:studio
```
Opens Drizzle Studio at `https://local.drizzle.studio/`

### Reset Database
```typescript
import { resetDatabase } from './db/seed';

// Clears all data and reseeds
await resetDatabase();
```

### Enable Query DevTools
Already enabled in development mode. Look for the React Query DevTools button at the bottom-right of your app.

## TypeScript Tips

### Import Types
```typescript
import type {
  Chore,
  NewChore,
  Completion,
  NewCompletion,
  Setting,
  ProgressSnapshot,
} from './db/schema';
```

### Type Guards
```typescript
function isChoreCompleted(
  chore: Chore & { completed?: boolean }
): chore is Chore & { completed: true } {
  return chore.completed === true;
}
```

### Generic Hook Usage
```typescript
// With type inference
const { data } = useSetting<number>('daily_point_goal', 60);

// Or explicit
const { data } = useSetting('tracking_mode');
```

## Performance Tips

1. **Use date-based queries** - Faster than filtering in memory
2. **Cache aggressively** - TanStack Query handles invalidation
3. **Use progress snapshots** - Pre-calculated for expensive metrics
4. **Batch operations** - Use transaction support when available
5. **Index your queries** - Already done for common patterns

## Troubleshooting

### Database Not Initialized
**Error**: "Database not initialized"
**Fix**: Make sure `initDatabase()` is called before any queries

### Stale Data
**Issue**: Data not updating after mutation
**Fix**: Check that query keys match and invalidation is working

### Type Errors
**Issue**: TypeScript errors with hook usage
**Fix**: Ensure you've imported types from `'./db/schema'`

### Performance Issues
**Issue**: Slow queries
**Fix**: Use `EXPLAIN QUERY PLAN` to analyze, add indexes if needed

## Need More Help?

- See **DATABASE.md** for complete documentation
- See **DATABASE_IMPLEMENTATION_REPORT.md** for implementation details
- Check the JSDoc comments in source files
- Use TypeScript IntelliSense for API exploration
