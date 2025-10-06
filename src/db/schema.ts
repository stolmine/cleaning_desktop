/**
 * Database Schema for Cleaning Habit Tracker
 * Using Drizzle ORM with SQLite
 */

import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

/**
 * Chores Table
 * Stores all chore definitions with scheduling and configuration
 */
export const chores = sqliteTable('chores', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),

  // Points and rewards
  points: integer('points').notNull().default(10),

  // Scheduling configuration
  scheduleType: text('schedule_type', {
    enum: ['fixed', 'adaptive', 'flexible', 'none']
  }).default('none'),

  // Recurrence patterns stored as JSON
  // Examples:
  // {"type": "daily"}
  // {"type": "weekly", "days": [1,3,5]} // Mon, Wed, Fri
  // {"type": "interval", "days": 3, "fromCompletion": true}
  // {"type": "monthly", "dayOfMonth": 15}
  recurrence: text('recurrence'), // JSON string

  // Category and visual customization
  category: text('category'),
  icon: text('icon'),
  color: text('color').default('#3b82f6'),

  // Additional metadata
  notes: text('notes'),
  estimatedDuration: integer('estimated_duration'), // in minutes

  // Difficulty/priority
  difficulty: text('difficulty', {
    enum: ['easy', 'medium', 'hard']
  }).default('medium'),
  priority: integer('priority').default(0),

  // Timestamps
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`),
  deletedAt: text('deleted_at'),

  // Archival
  isArchived: integer('is_archived', { mode: 'boolean' }).default(false),
});

/**
 * Completions Table
 * Tracks when chores are completed
 */
export const completions = sqliteTable('completions', {
  id: text('id').primaryKey(),
  choreId: text('chore_id')
    .notNull()
    .references(() => chores.id, { onDelete: 'cascade' }),

  // Completion details
  completedAt: text('completed_at')
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),

  // Points earned (may differ from chore.points if bonuses applied)
  pointsEarned: integer('points_earned').notNull(),

  // Quality and feedback
  qualityRating: integer('quality_rating'), // 1-5 scale
  timeSpent: integer('time_spent'), // actual minutes spent
  notes: text('notes'),

  // Bonus tracking
  hadBonus: integer('had_bonus', { mode: 'boolean' }).default(false),
  bonusReason: text('bonus_reason'),

  // Photo evidence (optional)
  photoUrl: text('photo_url'),

  // Timestamps
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
});

/**
 * Schedule States Table
 * Tracks the current scheduling state for each chore
 * Used for adaptive schedules and next due date calculations
 */
export const scheduleStates = sqliteTable('schedule_states', {
  id: text('id').primaryKey(),
  choreId: text('chore_id')
    .notNull()
    .unique()
    .references(() => chores.id, { onDelete: 'cascade' }),

  // Schedule tracking
  lastCompletedAt: text('last_completed_at'),
  nextDueDate: text('next_due_date'),

  // Streak tracking
  currentStreak: integer('current_streak').default(0),
  longestStreak: integer('longest_streak').default(0),

  // Performance metrics
  totalCompletions: integer('total_completions').default(0),
  averageTimeSpent: integer('average_time_spent'), // in minutes
  averageQuality: real('average_quality'),

  // Adaptive schedule data
  // Stores historical completion patterns for optimization
  completionPattern: text('completion_pattern'), // JSON array of completion dates

  // Overdue tracking
  isOverdue: integer('is_overdue', { mode: 'boolean' }).default(false),
  overdueBy: integer('overdue_by'), // days overdue

  // Timestamps
  updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`),
});

/**
 * Settings Table
 * Application-wide settings stored as key-value pairs
 */
export const settings = sqliteTable('settings', {
  id: text('id').primaryKey(),
  key: text('key').notNull().unique(),
  value: text('value').notNull(), // JSON string

  // Metadata
  description: text('description'),
  dataType: text('data_type', {
    enum: ['string', 'number', 'boolean', 'object', 'array']
  }).default('string'),

  // Timestamps
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`),
});

/**
 * Progress Snapshots Table
 * Pre-calculated progress metrics for performance
 * Updated periodically to avoid expensive real-time calculations
 */
export const progressSnapshots = sqliteTable('progress_snapshots', {
  id: text('id').primaryKey(),

  // Time period
  date: text('date').notNull().unique(), // YYYY-MM-DD format
  periodType: text('period_type', {
    enum: ['day', 'week', 'month', 'year']
  }).default('day'),

  // Point metrics
  totalPoints: integer('total_points').default(0),
  pointsGoal: integer('points_goal'),
  pointsEarned: integer('points_earned').default(0),

  // Completion metrics
  totalChores: integer('total_chores').default(0),
  completedChores: integer('completed_chores').default(0),

  // Streak metrics
  activeStreaks: integer('active_streaks').default(0),
  longestStreak: integer('longest_streak').default(0),

  // Performance metrics
  averageCompletionTime: integer('average_completion_time'),
  averageQuality: real('average_quality'),

  // Tracking mode at time of snapshot
  trackingMode: text('tracking_mode', {
    enum: ['point', 'schedule', 'hybrid']
  }),

  // Cached calculations (stored as JSON for flexibility)
  metricsData: text('metrics_data'), // JSON object with additional calculated metrics

  // Timestamps
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`),
});

/**
 * Categories Table
 * Optional: predefined categories for organizing chores
 */
export const categories = sqliteTable('categories', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  icon: text('icon'),
  color: text('color').default('#3b82f6'),
  sortOrder: integer('sort_order').default(0),

  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`),
});

/**
 * Type exports for use in application code
 */
export type Chore = typeof chores.$inferSelect;
export type NewChore = typeof chores.$inferInsert;

export type Completion = typeof completions.$inferSelect;
export type NewCompletion = typeof completions.$inferInsert;

export type ScheduleState = typeof scheduleStates.$inferSelect;
export type NewScheduleState = typeof scheduleStates.$inferInsert;

export type Setting = typeof settings.$inferSelect;
export type NewSetting = typeof settings.$inferInsert;

export type ProgressSnapshot = typeof progressSnapshots.$inferSelect;
export type NewProgressSnapshot = typeof progressSnapshots.$inferInsert;

export type Category = typeof categories.$inferSelect;
export type NewCategory = typeof categories.$inferInsert;
