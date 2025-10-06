/**
 * Database Seed Data
 * Provides sample data for development and initial setup
 */

import { getSqlite } from './client';
import type { NewChore, NewCategory } from './schema';

/**
 * Generate a unique ID
 */
function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Default settings for the application
 */
const defaultSettings: Array<{ key: string; value: string; description: string; dataType: string }> = [
  {
    key: 'tracking_mode',
    value: JSON.stringify('hybrid'),
    description: 'Current tracking mode (point, schedule, or hybrid)',
    dataType: 'string',
  },
  {
    key: 'daily_point_goal',
    value: JSON.stringify(60),
    description: 'Daily points goal',
    dataType: 'number',
  },
  {
    key: 'weekly_point_goal',
    value: JSON.stringify(360),
    description: 'Weekly points goal',
    dataType: 'number',
  },
  {
    key: 'week_start_day',
    value: JSON.stringify(1),
    description: 'Day of week to start (0 = Sunday, 1 = Monday)',
    dataType: 'number',
  },
  {
    key: 'notifications_enabled',
    value: JSON.stringify(true),
    description: 'Enable notifications',
    dataType: 'boolean',
  },
  {
    key: 'dark_mode',
    value: JSON.stringify(false),
    description: 'Dark mode enabled',
    dataType: 'boolean',
  },
];

/**
 * Default categories
 */
const defaultCategories: Array<Omit<NewCategory, 'id'>> = [
  {
    name: 'Kitchen',
    description: 'Kitchen and cooking area tasks',
    icon: 'chef-hat',
    color: '#ef4444',
    sortOrder: 0,
  },
  {
    name: 'Bathroom',
    description: 'Bathroom cleaning tasks',
    icon: 'bath',
    color: '#3b82f6',
    sortOrder: 1,
  },
  {
    name: 'Living Areas',
    description: 'Living room, dining room, and common areas',
    icon: 'sofa',
    color: '#10b981',
    sortOrder: 2,
  },
  {
    name: 'Bedroom',
    description: 'Bedroom and closet tasks',
    icon: 'bed',
    color: '#8b5cf6',
    sortOrder: 3,
  },
  {
    name: 'Laundry',
    description: 'Laundry and clothing care',
    icon: 'washing-machine',
    color: '#06b6d4',
    sortOrder: 4,
  },
  {
    name: 'Outdoor',
    description: 'Yard, patio, and outdoor maintenance',
    icon: 'tree-deciduous',
    color: '#84cc16',
    sortOrder: 5,
  },
  {
    name: 'Maintenance',
    description: 'General home maintenance',
    icon: 'wrench',
    color: '#f59e0b',
    sortOrder: 6,
  },
];

/**
 * Sample chores for development
 */
const sampleChores: Array<Omit<NewChore, 'id'>> = [
  // Daily chores
  {
    name: 'Wash dishes',
    description: 'Clean all dirty dishes, pots, and pans',
    points: 10,
    scheduleType: 'fixed',
    recurrence: JSON.stringify({ type: 'daily' }),
    category: 'Kitchen',
    icon: 'utensils',
    color: '#ef4444',
    difficulty: 'easy',
    estimatedDuration: 15,
    priority: 10,
  },
  {
    name: 'Wipe kitchen counters',
    description: 'Clean and disinfect all kitchen countertops',
    points: 5,
    scheduleType: 'fixed',
    recurrence: JSON.stringify({ type: 'daily' }),
    category: 'Kitchen',
    icon: 'sparkles',
    color: '#ef4444',
    difficulty: 'easy',
    estimatedDuration: 5,
    priority: 8,
  },
  {
    name: 'Make bed',
    description: 'Make the bed and fluff pillows',
    points: 5,
    scheduleType: 'fixed',
    recurrence: JSON.stringify({ type: 'daily' }),
    category: 'Bedroom',
    icon: 'bed',
    color: '#8b5cf6',
    difficulty: 'easy',
    estimatedDuration: 3,
    priority: 5,
  },
  // Weekly chores
  {
    name: 'Vacuum floors',
    description: 'Vacuum all carpets and rugs throughout the house',
    points: 20,
    scheduleType: 'fixed',
    recurrence: JSON.stringify({ type: 'weekly', days: [1, 4] }), // Monday and Thursday
    category: 'Living Areas',
    icon: 'vacuum',
    color: '#10b981',
    difficulty: 'medium',
    estimatedDuration: 30,
    priority: 7,
  },
  {
    name: 'Clean bathrooms',
    description: 'Deep clean all bathrooms including toilet, sink, and shower',
    points: 30,
    scheduleType: 'fixed',
    recurrence: JSON.stringify({ type: 'weekly', days: [6] }), // Saturday
    category: 'Bathroom',
    icon: 'sparkles',
    color: '#3b82f6',
    difficulty: 'hard',
    estimatedDuration: 45,
    priority: 9,
  },
  {
    name: 'Do laundry',
    description: 'Wash, dry, and fold all laundry',
    points: 15,
    scheduleType: 'adaptive',
    recurrence: JSON.stringify({ type: 'interval', days: 3, fromCompletion: true }),
    category: 'Laundry',
    icon: 'washing-machine',
    color: '#06b6d4',
    difficulty: 'medium',
    estimatedDuration: 60,
    priority: 6,
  },
  // Monthly chores
  {
    name: 'Change bed sheets',
    description: 'Change and wash all bed linens',
    points: 15,
    scheduleType: 'fixed',
    recurrence: JSON.stringify({ type: 'weekly', days: [0] }), // Sunday
    category: 'Bedroom',
    icon: 'bed',
    color: '#8b5cf6',
    difficulty: 'medium',
    estimatedDuration: 20,
    priority: 6,
  },
  {
    name: 'Clean refrigerator',
    description: 'Empty, clean, and organize refrigerator',
    points: 25,
    scheduleType: 'adaptive',
    recurrence: JSON.stringify({ type: 'interval', days: 14, fromCompletion: true }),
    category: 'Kitchen',
    icon: 'refrigerator',
    color: '#ef4444',
    difficulty: 'hard',
    estimatedDuration: 30,
    priority: 4,
  },
  {
    name: 'Dust furniture',
    description: 'Dust all furniture and surfaces',
    points: 10,
    scheduleType: 'fixed',
    recurrence: JSON.stringify({ type: 'weekly', days: [3] }), // Wednesday
    category: 'Living Areas',
    icon: 'sparkles',
    color: '#10b981',
    difficulty: 'easy',
    estimatedDuration: 15,
    priority: 5,
  },
  {
    name: 'Take out trash',
    description: 'Empty all trash bins and take to curb',
    points: 5,
    scheduleType: 'fixed',
    recurrence: JSON.stringify({ type: 'weekly', days: [0, 3] }), // Sunday and Wednesday
    category: 'Maintenance',
    icon: 'trash',
    color: '#f59e0b',
    difficulty: 'easy',
    estimatedDuration: 5,
    priority: 8,
  },
];

/**
 * Seed the database with initial data
 * @param force If true, will clear existing data before seeding
 */
export async function seedDatabase(force = false) {
  const sqlite = getSqlite();

  try {
    console.log('Seeding database...');

    // Check if data already exists
    if (!force) {
      const existingSettings = await sqlite.select('SELECT COUNT(*) as count FROM settings');
      if (existingSettings && Array.isArray(existingSettings) && existingSettings[0] && (existingSettings[0] as { count: number }).count > 0) {
        console.log('Database already seeded. Use force=true to reseed.');
        return;
      }
    }

    // Clear existing data if force is true
    if (force) {
      console.log('Clearing existing data...');
      await sqlite.execute('DELETE FROM completions');
      await sqlite.execute('DELETE FROM schedule_states');
      await sqlite.execute('DELETE FROM chores');
      await sqlite.execute('DELETE FROM categories');
      await sqlite.execute('DELETE FROM settings');
      await sqlite.execute('DELETE FROM progress_snapshots');
    }

    // Insert default settings
    console.log('Inserting default settings...');
    for (const setting of defaultSettings) {
      const id = generateId('setting');
      await sqlite.execute(
        `INSERT OR IGNORE INTO settings (id, key, value, description, data_type)
         VALUES (?, ?, ?, ?, ?)`,
        [id, setting.key, setting.value, setting.description, setting.dataType]
      );
    }

    // Insert default categories
    console.log('Inserting default categories...');
    for (const category of defaultCategories) {
      const id = generateId('category');
      await sqlite.execute(
        `INSERT INTO categories (id, name, description, icon, color, sort_order)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          id,
          category.name,
          category.description,
          category.icon,
          category.color,
          category.sortOrder,
        ]
      );
    }

    // Insert sample chores
    console.log('Inserting sample chores...');
    for (const chore of sampleChores) {
      const choreId = generateId('chore');
      await sqlite.execute(
        `INSERT INTO chores (
          id, name, description, points, schedule_type, recurrence,
          category, icon, color, difficulty, estimated_duration, priority
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          choreId,
          chore.name,
          chore.description,
          chore.points,
          chore.scheduleType,
          chore.recurrence,
          chore.category,
          chore.icon,
          chore.color,
          chore.difficulty,
          chore.estimatedDuration,
          chore.priority,
        ]
      );

      // Create initial schedule state for each chore
      const scheduleStateId = generateId('schedule_state');
      await sqlite.execute(
        `INSERT INTO schedule_states (id, chore_id)
         VALUES (?, ?)`,
        [scheduleStateId, choreId]
      );
    }

    console.log('Database seeded successfully!');
    console.log(`- ${defaultSettings.length} settings`);
    console.log(`- ${defaultCategories.length} categories`);
    console.log(`- ${sampleChores.length} sample chores`);

  } catch (error) {
    console.error('Failed to seed database:', error);
    throw error;
  }
}

/**
 * Reset the database
 * Clears all data and reseeds with defaults
 */
export async function resetDatabase() {
  console.log('Resetting database...');
  await seedDatabase(true);
}
