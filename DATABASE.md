# Database Layer Documentation

## Overview

The cleaning habit tracker uses **SQLite** as the database engine with **Drizzle ORM** for type-safe database operations and **TanStack Query** for frontend data management.

## Architecture

```
┌─────────────────────────────────────────────┐
│           React Components                   │
│  (UI Layer)                                  │
└─────────────┬───────────────────────────────┘
              │
              │ React Hooks (TanStack Query)
              │
┌─────────────▼───────────────────────────────┐
│         API Layer (api.ts)                   │
│  - choreApi                                  │
│  - completionApi                             │
│  - settingsApi                               │
│  - progressApi                               │
└─────────────┬───────────────────────────────┘
              │
              │ Tauri SQL Plugin
              │
┌─────────────▼───────────────────────────────┐
│      Database Client (client.ts)             │
│  - initDatabase()                            │
│  - getDb()                                   │
└─────────────┬───────────────────────────────┘
              │
┌─────────────▼───────────────────────────────┐
│         SQLite Database                      │
│  - chores                                    │
│  - completions                               │
│  - schedule_states                           │
│  - settings                                  │
│  - progress_snapshots                        │
│  - categories                                │
└─────────────────────────────────────────────┘
```

## Database Schema

### Tables

#### `chores`
Main table for storing chore definitions.

```sql
CREATE TABLE chores (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  points INTEGER NOT NULL DEFAULT 10,
  schedule_type TEXT DEFAULT 'none', -- 'fixed', 'adaptive', 'flexible', 'none'
  recurrence TEXT, -- JSON string
  category TEXT,
  icon TEXT,
  color TEXT DEFAULT '#3b82f6',
  notes TEXT,
  estimated_duration INTEGER, -- in minutes
  difficulty TEXT DEFAULT 'medium', -- 'easy', 'medium', 'hard'
  priority INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  deleted_at TEXT,
  is_archived INTEGER DEFAULT 0
);
```

**Recurrence Examples:**
```json
{"type": "daily"}
{"type": "weekly", "days": [1,3,5]} // Mon, Wed, Fri
{"type": "interval", "days": 3, "fromCompletion": true}
{"type": "monthly", "dayOfMonth": 15}
```

#### `completions`
Tracks when chores are completed.

```sql
CREATE TABLE completions (
  id TEXT PRIMARY KEY,
  chore_id TEXT NOT NULL,
  completed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  points_earned INTEGER NOT NULL,
  quality_rating INTEGER, -- 1-5 scale
  time_spent INTEGER, -- actual minutes spent
  notes TEXT,
  had_bonus INTEGER DEFAULT 0,
  bonus_reason TEXT,
  photo_url TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (chore_id) REFERENCES chores(id) ON DELETE CASCADE
);
```

#### `schedule_states`
Tracks the current scheduling state for each chore.

```sql
CREATE TABLE schedule_states (
  id TEXT PRIMARY KEY,
  chore_id TEXT NOT NULL UNIQUE,
  last_completed_at TEXT,
  next_due_date TEXT,
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  total_completions INTEGER DEFAULT 0,
  average_time_spent INTEGER,
  average_quality REAL,
  completion_pattern TEXT, -- JSON array of completion dates
  is_overdue INTEGER DEFAULT 0,
  overdue_by INTEGER, -- days overdue
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (chore_id) REFERENCES chores(id) ON DELETE CASCADE
);
```

#### `settings`
Application-wide settings stored as key-value pairs.

```sql
CREATE TABLE settings (
  id TEXT PRIMARY KEY,
  key TEXT NOT NULL UNIQUE,
  value TEXT NOT NULL, -- JSON string
  description TEXT,
  data_type TEXT DEFAULT 'string', -- 'string', 'number', 'boolean', 'object', 'array'
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);
```

**Default Settings:**
- `tracking_mode`: 'point' | 'schedule' | 'hybrid'
- `daily_point_goal`: number (default: 60)
- `weekly_point_goal`: number (default: 360)
- `week_start_day`: number (0 = Sunday, 1 = Monday)
- `notifications_enabled`: boolean
- `dark_mode`: boolean

#### `progress_snapshots`
Pre-calculated progress metrics for performance.

```sql
CREATE TABLE progress_snapshots (
  id TEXT PRIMARY KEY,
  date TEXT NOT NULL UNIQUE, -- YYYY-MM-DD format
  period_type TEXT DEFAULT 'day', -- 'day', 'week', 'month', 'year'
  total_points INTEGER DEFAULT 0,
  points_goal INTEGER,
  points_earned INTEGER DEFAULT 0,
  total_chores INTEGER DEFAULT 0,
  completed_chores INTEGER DEFAULT 0,
  active_streaks INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  average_completion_time INTEGER,
  average_quality REAL,
  tracking_mode TEXT,
  metrics_data TEXT, -- JSON object
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);
```

#### `categories`
Optional predefined categories for organizing chores.

```sql
CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  color TEXT DEFAULT '#3b82f6',
  sort_order INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);
```

## Usage

### 1. Initialize Database

The database is automatically initialized when the app starts. If you need to manually initialize:

```typescript
import { initDatabase } from './db/client';

// Initialize database (creates tables if they don't exist)
await initDatabase();
```

### 2. Seed Database

For development, you can seed the database with sample data:

```typescript
import { seedDatabase, resetDatabase } from './db/seed';

// Seed with sample data (only if database is empty)
await seedDatabase();

// Force reseed (clears all data)
await seedDatabase(true);

// Or use the reset function
await resetDatabase();
```

### 3. Using React Hooks

The recommended way to interact with the database is through React hooks:

#### Chores

```typescript
import {
  useChores,
  useChore,
  useChoresForDate,
  useCreateChore,
  useUpdateChore,
  useDeleteChore,
} from './hooks/use-chores';

// Get all chores
function ChoreList() {
  const { data: chores, isLoading, error } = useChores();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <ul>
      {chores?.map(chore => (
        <li key={chore.id}>{chore.name}</li>
      ))}
    </ul>
  );
}

// Get chores for today
function TodayView() {
  const today = new Date();
  const { data: chores } = useChoresForDate(today);

  return (
    <div>
      {chores?.map(chore => (
        <ChoreCard
          key={chore.id}
          chore={chore}
          completed={chore.completed}
        />
      ))}
    </div>
  );
}

// Create a new chore
function NewChoreForm() {
  const createChore = useCreateChore();

  const handleSubmit = async (data: NewChore) => {
    await createChore.mutateAsync(data);
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

#### Completions

```typescript
import {
  useCompleteChore,
  useCompletionsForDate,
  useDeleteCompletion,
} from './hooks/use-completions';

// Complete a chore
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
    <button onClick={handleComplete}>
      {chore.completed ? '✓ Completed' : 'Mark Complete'}
    </button>
  );
}

// View completions for today
function CompletionList() {
  const today = new Date();
  const { data: completions } = useCompletionsForDate(today);

  return (
    <ul>
      {completions?.map(completion => (
        <li key={completion.id}>
          Chore {completion.choreId}: {completion.pointsEarned} pts
        </li>
      ))}
    </ul>
  );
}
```

#### Settings

```typescript
import {
  useSettings,
  useSetting,
  useUpdateSetting,
  useTrackingMode,
  useDailyPointGoal,
} from './hooks/use-settings';

// Get all settings
function SettingsPanel() {
  const { data: settings } = useSettings();

  return <pre>{JSON.stringify(settings, null, 2)}</pre>;
}

// Get a specific setting
function TrackingModeSelector() {
  const { data: mode } = useTrackingMode();
  const updateSetting = useUpdateSetting();

  const handleChange = (newMode: 'point' | 'schedule' | 'hybrid') => {
    updateSetting.mutate({ key: 'tracking_mode', value: newMode });
  };

  return (
    <select value={mode} onChange={(e) => handleChange(e.target.value)}>
      <option value="point">Point Mode</option>
      <option value="schedule">Schedule Mode</option>
      <option value="hybrid">Hybrid Mode</option>
    </select>
  );
}
```

#### Progress

```typescript
import {
  useProgress,
  useTodayProgress,
  useProgressPercentage,
  useCompletionRate,
} from './hooks/use-progress';

// Show today's progress
function ProgressBar() {
  const { data: progress } = useTodayProgress();
  const percentage = useProgressPercentage(new Date());

  return (
    <div>
      <div>
        {progress?.pointsEarned} / {progress?.pointsGoal} points
      </div>
      <div style={{ width: `${percentage}%` }}>Progress</div>
    </div>
  );
}

// Show completion rate
function CompletionStats({ date }) {
  const rate = useCompletionRate(date);

  return <div>{rate}% of chores completed</div>;
}
```

### 4. Direct API Access

If you need to use the API outside of React components:

```typescript
import { choreApi, completionApi, settingsApi, progressApi } from './lib/api';

// Get all chores
const chores = await choreApi.getAll();

// Create a chore
const newChore = await choreApi.create({
  name: 'Vacuum living room',
  points: 20,
  scheduleType: 'weekly',
  recurrence: JSON.stringify({ type: 'weekly', days: [1, 4] }),
});

// Complete a chore
const completion = await completionApi.create({
  choreId: newChore.id,
  pointsEarned: 20,
  completedAt: new Date().toISOString(),
});

// Get settings
const trackingMode = await settingsApi.get('tracking_mode');

// Update settings
await settingsApi.set('daily_point_goal', 80);

// Calculate progress
const progress = await progressApi.calculate(new Date());
```

### 5. Raw SQL Queries

For complex queries not covered by the API:

```typescript
import { getSqlite } from './db/client';

const sqlite = getSqlite();

// Select query
const results = await sqlite.select(
  'SELECT * FROM chores WHERE points > ? ORDER BY points DESC',
  [15]
);

// Execute statement (INSERT, UPDATE, DELETE)
await sqlite.execute(
  'UPDATE chores SET priority = ? WHERE id = ?',
  [10, 'chore_123']
);
```

## Development Workflow

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run tauri:dev
```

The database will be automatically created at `cleaning.db` in the app data directory.

### 3. Seed Database (Optional)

On first run, you can seed the database with sample data from the Tauri dev tools console or add initialization code in your app:

```typescript
import { seedDatabase } from './db/seed';

// In your app initialization
await initDatabase();
await seedDatabase(); // Only runs if database is empty
```

### 4. View Database

Use Drizzle Studio to view and edit the database:

```bash
npm run db:studio
```

This will open a web interface at `https://local.drizzle.studio/` where you can browse tables, run queries, and edit data.

## Performance Considerations

### Indexes

The database includes indexes on frequently queried columns:

- `completions.chore_id`
- `completions.completed_at`
- `chores.deleted_at`
- `schedule_states.chore_id`
- `progress_snapshots.date`

### Caching

TanStack Query provides automatic caching with the following defaults:

- **staleTime**: 5 minutes - Data is considered fresh for this duration
- **gcTime**: 10 minutes - Unused data is garbage collected after this duration
- Queries are deduplicated automatically

### Progress Snapshots

To avoid expensive real-time calculations, progress snapshots are cached in the `progress_snapshots` table. These are automatically created/updated when you use the `progressApi.calculate()` function.

## Migration Strategy

When you need to modify the schema:

1. Update the schema in `src/db/schema.ts`
2. Update the migration SQL in `src/db/client.ts` (in the `runMigrations()` function)
3. For production, consider using Drizzle Kit migrations:

```bash
# Generate migration
npm run db:generate

# Apply migration
npm run db:push
```

## Error Handling

All API functions return promises and throw errors on failure. Use try-catch blocks or error boundaries:

```typescript
try {
  await choreApi.create(newChore);
} catch (error) {
  console.error('Failed to create chore:', error);
  // Handle error (show notification, etc.)
}
```

With TanStack Query hooks, errors are automatically caught and exposed:

```typescript
const { data, error, isError } = useChores();

if (isError) {
  return <div>Error: {error.message}</div>;
}
```

## Testing

The database layer is designed to be testable:

1. **Unit tests**: Test API functions directly
2. **Integration tests**: Test hooks with a test database
3. **E2E tests**: Test the full flow with Playwright

Example test:

```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { initDatabase, choreApi } from './db';

describe('Chore API', () => {
  beforeEach(async () => {
    await initDatabase();
    // Clear test data
  });

  it('should create a chore', async () => {
    const chore = await choreApi.create({
      name: 'Test chore',
      points: 10,
    });

    expect(chore.name).toBe('Test chore');
    expect(chore.points).toBe(10);
  });
});
```

## Troubleshooting

### Database Not Found

If you get a "database not found" error, make sure:

1. The database is initialized: `await initDatabase()`
2. The Tauri SQL plugin is properly configured in `tauri.conf.json`
3. You're using the correct database path

### Schema Out of Sync

If the schema gets out of sync:

1. In development: Delete `cleaning.db` and restart the app
2. In production: Run migrations or implement a reset function

### Performance Issues

If queries are slow:

1. Check that indexes are created
2. Use `EXPLAIN QUERY PLAN` to analyze slow queries
3. Consider adding more indexes
4. Use progress snapshots for expensive calculations

## Additional Resources

- [Tauri SQL Plugin Documentation](https://v2.tauri.app/plugin/sql/)
- [Drizzle ORM Documentation](https://orm.drizzle.team)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [SQLite Documentation](https://www.sqlite.org/docs.html)
