/**
 * Database Client
 * Provides a type-safe database client using Drizzle ORM with Tauri SQL plugin
 */

import Database from '@tauri-apps/plugin-sql';

// Database instance (singleton)
let sqliteInstance: Database | null = null;
let initializationPromise: Promise<Database> | null = null;

/**
 * Initialize the database connection
 * This should be called once when the app starts
 * Uses Database.get() to retrieve the preloaded connection from tauri.conf.json
 */
export async function initDatabase() {
  // If initialization is in progress, wait for it
  if (initializationPromise) {
    console.log('Database initialization already in progress, waiting...');
    return initializationPromise;
  }

  // If instance already exists, return it immediately
  if (sqliteInstance) {
    console.log('Database already initialized');
    return sqliteInstance;
  }

  try {
    // Store initialization promise to prevent concurrent inits
    initializationPromise = (async () => {
      console.log('Retrieving preloaded database connection...');

      // Get the preloaded database instance (from tauri.conf.json)
      // This retrieves the existing connection without creating a new pool
      const db = await Database.get('sqlite:cleaning.db');

      console.log('Database connection retrieved successfully');

      // Run migrations
      await runMigrationsInternal(db);

      console.log('Database initialized successfully');

      return db;
    })();

    sqliteInstance = await initializationPromise;
    return sqliteInstance;
  } catch (error) {
    console.error('Failed to initialize database:', error);
    sqliteInstance = null; // Clear on failure
    throw error;
  } finally {
    initializationPromise = null; // Clear promise after completion
  }
}

/**
 * Get the raw SQLite instance for custom queries
 */
export function getSqlite() {
  if (!sqliteInstance) {
    throw new Error(
      'Database not initialized. Call initDatabase() first.'
    );
  }
  return sqliteInstance;
}

/**
 * Run database migrations (internal version that accepts db instance)
 * Creates all tables if they don't exist
 */
async function runMigrationsInternal(sqlite: Database) {

  try {
    // Create tables using raw SQL
    // This ensures tables are created even without running drizzle-kit
    await sqlite.execute(`
      CREATE TABLE IF NOT EXISTS chores (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        description TEXT,
        points INTEGER NOT NULL DEFAULT 10,
        schedule_type TEXT DEFAULT 'none',
        recurrence TEXT,
        category TEXT,
        icon TEXT,
        color TEXT DEFAULT '#3b82f6',
        notes TEXT,
        estimated_duration INTEGER,
        difficulty TEXT DEFAULT 'medium',
        priority INTEGER DEFAULT 0,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
        deleted_at TEXT,
        is_archived INTEGER DEFAULT 0
      )
    `);

    await sqlite.execute(`
      CREATE TABLE IF NOT EXISTS completions (
        id TEXT PRIMARY KEY,
        chore_id TEXT NOT NULL,
        completed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        points_earned INTEGER NOT NULL,
        quality_rating INTEGER,
        time_spent INTEGER,
        notes TEXT,
        had_bonus INTEGER DEFAULT 0,
        bonus_reason TEXT,
        photo_url TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (chore_id) REFERENCES chores(id) ON DELETE CASCADE
      )
    `);

    await sqlite.execute(`
      CREATE TABLE IF NOT EXISTS schedule_states (
        id TEXT PRIMARY KEY,
        chore_id TEXT NOT NULL UNIQUE,
        last_completed_at TEXT,
        next_due_date TEXT,
        current_streak INTEGER DEFAULT 0,
        longest_streak INTEGER DEFAULT 0,
        total_completions INTEGER DEFAULT 0,
        average_time_spent INTEGER,
        average_quality REAL,
        completion_pattern TEXT,
        is_overdue INTEGER DEFAULT 0,
        overdue_by INTEGER,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (chore_id) REFERENCES chores(id) ON DELETE CASCADE
      )
    `);

    await sqlite.execute(`
      CREATE TABLE IF NOT EXISTS settings (
        id TEXT PRIMARY KEY,
        key TEXT NOT NULL UNIQUE,
        value TEXT NOT NULL,
        description TEXT,
        data_type TEXT DEFAULT 'string',
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await sqlite.execute(`
      CREATE TABLE IF NOT EXISTS progress_snapshots (
        id TEXT PRIMARY KEY,
        date TEXT NOT NULL UNIQUE,
        period_type TEXT DEFAULT 'day',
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
        metrics_data TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await sqlite.execute(`
      CREATE TABLE IF NOT EXISTS categories (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        description TEXT,
        icon TEXT,
        color TEXT DEFAULT '#3b82f6',
        sort_order INTEGER DEFAULT 0,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create indexes for better query performance
    await sqlite.execute(`
      CREATE INDEX IF NOT EXISTS idx_completions_chore_id
      ON completions(chore_id)
    `);

    await sqlite.execute(`
      CREATE INDEX IF NOT EXISTS idx_completions_date
      ON completions(DATE(completed_at))
    `);

    await sqlite.execute(`
      CREATE INDEX IF NOT EXISTS idx_chores_deleted
      ON chores(deleted_at)
      WHERE deleted_at IS NULL
    `);

    await sqlite.execute(`
      CREATE INDEX IF NOT EXISTS idx_schedule_states_chore_id
      ON schedule_states(chore_id)
    `);

    await sqlite.execute(`
      CREATE INDEX IF NOT EXISTS idx_progress_snapshots_date
      ON progress_snapshots(date)
    `);

    console.log('Database migrations completed successfully');
  } catch (error) {
    console.error('Failed to run migrations:', error);
    throw error;
  }
}

/**
 * Close the database connection
 * Should be called when the app is closing
 */
export async function closeDatabase() {
  if (sqliteInstance) {
    await sqliteInstance.close();
    sqliteInstance = null;
    console.log('Database connection closed');
  }
}

/**
 * Execute a raw SQL query
 * Use this for complex queries that are difficult to express in Drizzle
 */
export async function executeRaw<T = any>(
  query: string,
  params?: any[]
): Promise<T[]> {
  const sqlite = getSqlite();
  return await sqlite.select(query, params);
}

/**
 * Execute a raw SQL statement (no results returned)
 * Use for INSERT, UPDATE, DELETE, etc.
 */
export async function executeStatement(
  query: string,
  params?: any[]
): Promise<void> {
  const sqlite = getSqlite();
  await sqlite.execute(query, params);
}
