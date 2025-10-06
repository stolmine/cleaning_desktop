/**
 * API Layer
 * Type-safe wrappers for Tauri commands and database operations
 */

import type {
  Chore,
  NewChore,
  Completion,
  NewCompletion,
  ScheduleState,
  Setting,
  ProgressSnapshot,
  Category,
  NewCategory,
} from '../db/schema';
import { getSqlite } from '../db/client';

// ==================== HELPER FUNCTIONS ====================

/**
 * Generate a unique ID with a prefix
 */
function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Format date to YYYY-MM-DD
 */
function formatDate(date: Date): string {
  return date.toISOString().split('T')[0] ?? '';
}

/**
 * Convert snake_case keys to camelCase
 * SQLite returns snake_case but TypeScript expects camelCase
 */
function toCamelCase(obj: any): any {
  if (obj === null || obj === undefined) return obj;
  if (typeof obj !== 'object') return obj;

  if (Array.isArray(obj)) {
    return obj.map(item => toCamelCase(item));
  }

  const result: any = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const camelKey = key.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
      result[camelKey] = toCamelCase(obj[key]);
    }
  }
  return result;
}

// ==================== CHORE API ====================

export const choreApi = {
  /**
   * Get all chores
   */
  async getAll(includeArchived = false): Promise<Chore[]> {
    const sqlite = getSqlite();
    const query = includeArchived
      ? 'SELECT * FROM chores WHERE deleted_at IS NULL ORDER BY priority DESC, created_at DESC'
      : 'SELECT * FROM chores WHERE deleted_at IS NULL AND is_archived = 0 ORDER BY priority DESC, created_at DESC';

    const rows = await sqlite.select<any[]>(query);
    return toCamelCase(rows) || [];
  },

  /**
   * Get chore by ID
   */
  async getById(id: string): Promise<Chore | null> {
    const sqlite = getSqlite();
    const rows = await sqlite.select<any[]>(
      'SELECT * FROM chores WHERE id = ? AND deleted_at IS NULL',
      [id]
    );
    const camelRows = toCamelCase(rows);
    return camelRows[0] || null;
  },

  /**
   * Get chores for a specific date
   * Includes schedule status and completion info
   */
  async getForDate(date: Date): Promise<Array<Chore & { completed?: boolean; completionId?: string }>> {
    const sqlite = getSqlite();
    const dateStr = formatDate(date);

    const query = `
      SELECT
        c.*,
        (SELECT id FROM completions WHERE chore_id = c.id AND DATE(completed_at) = ? LIMIT 1) as completion_id,
        CASE WHEN (SELECT id FROM completions WHERE chore_id = c.id AND DATE(completed_at) = ? LIMIT 1) IS NOT NULL THEN 1 ELSE 0 END as completed
      FROM chores c
      WHERE c.deleted_at IS NULL
        AND c.is_archived = 0
      ORDER BY c.priority DESC, c.created_at DESC
    `;

    const rows = await sqlite.select<any[]>(query, [dateStr, dateStr]);
    return toCamelCase(rows) || [];
  },

  /**
   * Create a new chore
   */
  async create(chore: NewChore): Promise<Chore> {
    const sqlite = getSqlite();
    const id = generateId('chore');

    await sqlite.execute(
      `INSERT INTO chores (
        id, name, description, points, schedule_type, recurrence,
        category, icon, color, notes, estimated_duration, difficulty, priority
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        chore.name,
        chore.description || null,
        chore.points || 10,
        chore.scheduleType || 'none',
        chore.recurrence || null,
        chore.category || null,
        chore.icon || null,
        chore.color || '#3b82f6',
        chore.notes || null,
        chore.estimatedDuration || null,
        chore.difficulty || 'medium',
        chore.priority || 0,
      ]
    );

    // Create initial schedule state
    await scheduleStateApi.create(id);

    const created = await this.getById(id);
    if (!created) throw new Error('Failed to create chore');
    return created;
  },

  /**
   * Update a chore
   */
  async update(id: string, updates: Partial<NewChore>): Promise<Chore> {
    const sqlite = getSqlite();

    const fields: string[] = [];
    const values: any[] = [];

    if (updates.name !== undefined) {
      fields.push('name = ?');
      values.push(updates.name);
    }
    if (updates.description !== undefined) {
      fields.push('description = ?');
      values.push(updates.description);
    }
    if (updates.points !== undefined) {
      fields.push('points = ?');
      values.push(updates.points);
    }
    if (updates.scheduleType !== undefined) {
      fields.push('schedule_type = ?');
      values.push(updates.scheduleType);
    }
    if (updates.recurrence !== undefined) {
      fields.push('recurrence = ?');
      values.push(updates.recurrence);
    }
    if (updates.category !== undefined) {
      fields.push('category = ?');
      values.push(updates.category);
    }
    if (updates.icon !== undefined) {
      fields.push('icon = ?');
      values.push(updates.icon);
    }
    if (updates.color !== undefined) {
      fields.push('color = ?');
      values.push(updates.color);
    }
    if (updates.notes !== undefined) {
      fields.push('notes = ?');
      values.push(updates.notes);
    }
    if (updates.estimatedDuration !== undefined) {
      fields.push('estimated_duration = ?');
      values.push(updates.estimatedDuration);
    }
    if (updates.difficulty !== undefined) {
      fields.push('difficulty = ?');
      values.push(updates.difficulty);
    }
    if (updates.priority !== undefined) {
      fields.push('priority = ?');
      values.push(updates.priority);
    }

    fields.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    await sqlite.execute(
      `UPDATE chores SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    const updated = await this.getById(id);
    if (!updated) throw new Error('Failed to update chore');
    return updated;
  },

  /**
   * Soft delete a chore
   */
  async delete(id: string): Promise<void> {
    const sqlite = getSqlite();
    await sqlite.execute(
      'UPDATE chores SET deleted_at = CURRENT_TIMESTAMP WHERE id = ?',
      [id]
    );
  },

  /**
   * Archive/unarchive a chore
   */
  async archive(id: string, archived = true): Promise<void> {
    const sqlite = getSqlite();
    await sqlite.execute(
      'UPDATE chores SET is_archived = ? WHERE id = ?',
      [archived ? 1 : 0, id]
    );
  },
};

// ==================== COMPLETION API ====================

export const completionApi = {
  /**
   * Get completions for a specific date
   */
  async getForDate(date: Date): Promise<Completion[]> {
    const sqlite = getSqlite();
    const dateStr = formatDate(date);

    const rows = await sqlite.select<any[]>(
      'SELECT * FROM completions WHERE DATE(completed_at) = ? ORDER BY completed_at DESC',
      [dateStr]
    );

    const camelRows = toCamelCase(rows);
    return Array.isArray(camelRows) ? camelRows : [];
  },

  /**
   * Get completions for a specific chore
   */
  async getForChore(choreId: string, limit?: number): Promise<Completion[]> {
    const sqlite = getSqlite();
    const query = limit
      ? 'SELECT * FROM completions WHERE chore_id = ? ORDER BY completed_at DESC LIMIT ?'
      : 'SELECT * FROM completions WHERE chore_id = ? ORDER BY completed_at DESC';

    const params = limit ? [choreId, limit] : [choreId];
    const rows = await sqlite.select<any[]>(query, params);
    return toCamelCase(rows) || [];
  },

  /**
   * Create a completion record
   */
  async create(completion: NewCompletion): Promise<Completion> {
    const sqlite = getSqlite();
    const id = generateId('completion');

    await sqlite.execute(
      `INSERT INTO completions (
        id, chore_id, completed_at, points_earned, quality_rating,
        time_spent, notes, had_bonus, bonus_reason, photo_url
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        completion.choreId,
        completion.completedAt || new Date().toISOString(),
        completion.pointsEarned,
        completion.qualityRating || null,
        completion.timeSpent || null,
        completion.notes || null,
        completion.hadBonus ? 1 : 0,
        completion.bonusReason || null,
        completion.photoUrl || null,
      ]
    );

    // Update schedule state
    await scheduleStateApi.updateAfterCompletion(completion.choreId);

    const rows = await sqlite.select<any[]>(
      'SELECT * FROM completions WHERE id = ?',
      [id]
    );
    const camelRows = toCamelCase(rows);
    if (!camelRows || !camelRows[0]) {
      throw new Error(`Completion with id ${id} not found`);
    }
    return camelRows[0];
  },

  /**
   * Delete a completion
   */
  async delete(id: string): Promise<void> {
    const sqlite = getSqlite();

    // Get chore_id before deletion for schedule state update
    const rows = await sqlite.select<any[]>(
      'SELECT chore_id FROM completions WHERE id = ?',
      [id]
    );
    const camelRows = toCamelCase(rows);

    if (camelRows[0]) {
      await sqlite.execute('DELETE FROM completions WHERE id = ?', [id]);
      await scheduleStateApi.updateAfterCompletion(camelRows[0].choreId);
    }
  },
};

// ==================== SCHEDULE STATE API ====================

export const scheduleStateApi = {
  /**
   * Get schedule state for a chore
   */
  async get(choreId: string): Promise<ScheduleState | null> {
    const sqlite = getSqlite();
    const rows = await sqlite.select<any[]>(
      'SELECT * FROM schedule_states WHERE chore_id = ?',
      [choreId]
    );
    const camelRows = toCamelCase(rows);
    return camelRows[0] || null;
  },

  /**
   * Create initial schedule state for a chore
   */
  async create(choreId: string): Promise<void> {
    const sqlite = getSqlite();
    const id = generateId('schedule_state');

    await sqlite.execute(
      'INSERT INTO schedule_states (id, chore_id) VALUES (?, ?)',
      [id, choreId]
    );
  },

  /**
   * Update schedule state after a completion
   */
  async updateAfterCompletion(choreId: string): Promise<void> {
    const sqlite = getSqlite();

    // Get latest completion
    const completions = await sqlite.select<any[]>(
      'SELECT * FROM completions WHERE chore_id = ? ORDER BY completed_at DESC LIMIT 1',
      [choreId]
    );
    const camelCompletions = toCamelCase(completions);

    const latestCompletion = camelCompletions[0];
    if (!latestCompletion) return;

    // Get all completions for streak calculation
    const allCompletions = await completionApi.getForChore(choreId);

    // Calculate streak (simplified - you'd implement proper streak logic)
    const currentStreak = calculateStreak(allCompletions);

    // Update schedule state
    await sqlite.execute(
      `UPDATE schedule_states
       SET last_completed_at = ?,
           total_completions = ?,
           current_streak = ?,
           updated_at = CURRENT_TIMESTAMP
       WHERE chore_id = ?`,
      [
        latestCompletion.completedAt,
        allCompletions.length,
        currentStreak,
        choreId,
      ]
    );
  },

  /**
   * Get all overdue chores
   */
  async getOverdue(): Promise<Chore[]> {
    const sqlite = getSqlite();

    const query = `
      SELECT c.* FROM chores c
      INNER JOIN schedule_states ss ON c.id = ss.chore_id
      WHERE c.deleted_at IS NULL
        AND c.is_archived = 0
        AND ss.is_overdue = 1
      ORDER BY ss.overdue_by DESC
    `;

    const rows = await sqlite.select<any[]>(query);
    return toCamelCase(rows) || [];
  },
};

// ==================== SETTINGS API ====================

export const settingsApi = {
  /**
   * Get a setting by key
   */
  async get(key: string): Promise<any> {
    const sqlite = getSqlite();
    const rows = await sqlite.select<any[]>(
      'SELECT * FROM settings WHERE key = ?',
      [key]
    );
    const camelRows = toCamelCase(rows);

    if (camelRows[0]) {
      try {
        return JSON.parse(camelRows[0].value);
      } catch {
        return camelRows[0].value;
      }
    }
    return null;
  },

  /**
   * Get all settings
   */
  async getAll(): Promise<Record<string, any>> {
    const sqlite = getSqlite();
    const rows = await sqlite.select<any[]>('SELECT * FROM settings');
    const camelRows = toCamelCase(rows);

    const settings: Record<string, any> = {};
    camelRows.forEach((row) => {
      try {
        settings[row.key] = JSON.parse(row.value);
      } catch {
        settings[row.key] = row.value;
      }
    });

    return settings;
  },

  /**
   * Update a setting
   */
  async set(key: string, value: any): Promise<void> {
    const sqlite = getSqlite();
    const valueStr = JSON.stringify(value);

    const existing = await sqlite.select<any[]>(
      'SELECT * FROM settings WHERE key = ?',
      [key]
    );
    const camelExisting = toCamelCase(existing);

    if (camelExisting[0]) {
      await sqlite.execute(
        'UPDATE settings SET value = ?, updated_at = CURRENT_TIMESTAMP WHERE key = ?',
        [valueStr, key]
      );
    } else {
      const id = generateId('setting');
      await sqlite.execute(
        'INSERT INTO settings (id, key, value) VALUES (?, ?, ?)',
        [id, key, valueStr]
      );
    }
  },
};

// ==================== PROGRESS API ====================

export const progressApi = {
  /**
   * Get progress snapshot for a date
   */
  async getSnapshot(date: Date): Promise<ProgressSnapshot | null> {
    const sqlite = getSqlite();
    const dateStr = formatDate(date);

    const rows = await sqlite.select<any[]>(
      'SELECT * FROM progress_snapshots WHERE date = ?',
      [dateStr]
    );
    const camelRows = toCamelCase(rows);
    return camelRows[0] || null;
  },

  /**
   * Calculate and save progress for a date
   */
  async calculate(date: Date): Promise<ProgressSnapshot> {
    const sqlite = getSqlite();
    const dateStr = formatDate(date);

    // Get all chores for the date
    const chores = await choreApi.getForDate(date);
    const completions = await completionApi.getForDate(date);

    // Calculate metrics
    const totalChores = chores.length;
    const completedChores = chores.filter((c) => c.completed).length;
    const totalPoints = chores.reduce((sum, c) => sum + c.points, 0);
    const pointsEarned = completions.reduce((sum, c) => sum + c.pointsEarned, 0);

    // Get goal from settings
    const pointsGoal = (await settingsApi.get('daily_point_goal')) || 60;

    const snapshot: ProgressSnapshot = {
      id: generateId('snapshot'),
      date: dateStr,
      periodType: 'day',
      totalChores,
      completedChores,
      totalPoints,
      pointsGoal,
      pointsEarned,
      activeStreaks: 0,
      longestStreak: 0,
      averageCompletionTime: null,
      averageQuality: null,
      trackingMode: (await settingsApi.get('tracking_mode')) || 'hybrid',
      metricsData: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Save or update snapshot
    const existing = await this.getSnapshot(date);
    if (existing) {
      await sqlite.execute(
        `UPDATE progress_snapshots
         SET total_chores = ?, completed_chores = ?, total_points = ?,
             points_goal = ?, points_earned = ?, updated_at = CURRENT_TIMESTAMP
         WHERE date = ?`,
        [totalChores, completedChores, totalPoints, pointsGoal, pointsEarned, dateStr]
      );
    } else {
      await sqlite.execute(
        `INSERT INTO progress_snapshots (
          id, date, period_type, total_chores, completed_chores,
          total_points, points_goal, points_earned, tracking_mode
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          snapshot.id,
          snapshot.date,
          snapshot.periodType,
          snapshot.totalChores,
          snapshot.completedChores,
          snapshot.totalPoints,
          snapshot.pointsGoal,
          snapshot.pointsEarned,
          snapshot.trackingMode,
        ]
      );
    }

    return snapshot;
  },
};

// ==================== CATEGORY API ====================

export const categoryApi = {
  /**
   * Get all categories
   */
  async getAll(): Promise<Category[]> {
    const sqlite = getSqlite();
    const rows = await sqlite.select<any[]>(
      'SELECT * FROM categories ORDER BY sort_order ASC, name ASC'
    );
    return toCamelCase(rows) || [];
  },

  /**
   * Create a category
   */
  async create(category: NewCategory): Promise<Category> {
    const sqlite = getSqlite();
    const id = generateId('category');

    await sqlite.execute(
      `INSERT INTO categories (id, name, description, icon, color, sort_order)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        id,
        category.name,
        category.description || null,
        category.icon || null,
        category.color || '#3b82f6',
        category.sortOrder || 0,
      ]
    );

    const rows = await sqlite.select<any[]>(
      'SELECT * FROM categories WHERE id = ?',
      [id]
    );
    const camelRows = toCamelCase(rows);
    if (!camelRows || !camelRows[0]) {
      throw new Error(`Category with id ${id} not found`);
    }
    return camelRows[0];
  },

  /**
   * Update a category
   */
  async update(id: string, updates: Partial<NewCategory>): Promise<Category> {
    const sqlite = getSqlite();

    const fields: string[] = [];
    const values: any[] = [];

    if (updates.name !== undefined) {
      fields.push('name = ?');
      values.push(updates.name);
    }
    if (updates.description !== undefined) {
      fields.push('description = ?');
      values.push(updates.description);
    }
    if (updates.icon !== undefined) {
      fields.push('icon = ?');
      values.push(updates.icon);
    }
    if (updates.color !== undefined) {
      fields.push('color = ?');
      values.push(updates.color);
    }
    if (updates.sortOrder !== undefined) {
      fields.push('sort_order = ?');
      values.push(updates.sortOrder);
    }

    fields.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    await sqlite.execute(
      `UPDATE categories SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    const rows = await sqlite.select<any[]>(
      'SELECT * FROM categories WHERE id = ?',
      [id]
    );
    const camelRows = toCamelCase(rows);
    if (!camelRows || !camelRows[0]) {
      throw new Error(`Category with id ${id} not found after update`);
    }
    return camelRows[0];
  },

  /**
   * Delete a category
   */
  async delete(id: string): Promise<void> {
    const sqlite = getSqlite();
    await sqlite.execute('DELETE FROM categories WHERE id = ?', [id]);
  },
};

// ==================== HELPER FUNCTIONS ====================

/**
 * Calculate streak from completion history
 * This is a simplified version - you'd want more sophisticated logic
 */
function calculateStreak(completions: Completion[]): number {
  if (completions.length === 0) return 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let streak = 0;
  let currentDate = new Date(today);

  const sortedCompletions = completions
    .map((c) => new Date(c.completedAt))
    .sort((a, b) => b.getTime() - a.getTime());

  for (const completionDate of sortedCompletions) {
    completionDate.setHours(0, 0, 0, 0);

    if (completionDate.getTime() === currentDate.getTime()) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else if (completionDate.getTime() < currentDate.getTime()) {
      break;
    }
  }

  return streak;
}
