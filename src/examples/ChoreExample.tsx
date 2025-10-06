/**
 * Complete Example Component
 * Demonstrates how to use the database layer in a real component
 */

import { useState } from 'react';
import {
  useChoresForDate,
  useCreateChore,
  useUpdateChore,
  useDeleteChore,
} from '../hooks/use-chores';
import { useCompleteChore, useDeleteCompletion } from '../hooks/use-completions';
import { useTodayProgress, useProgressPercentage } from '../hooks/use-progress';
import { useTrackingMode, useUpdateSetting } from '../hooks/use-settings';
import type { NewChore } from '../db/schema';

/**
 * Main Dashboard Component
 * Shows today's chores, progress, and allows interactions
 */
export function ChoreDashboard() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  return (
    <div className="dashboard">
      <Header selectedDate={selectedDate} onDateChange={setSelectedDate} />
      <ProgressSection date={selectedDate} />
      <ChoreList date={selectedDate} />
      <NewChoreSection />
      <SettingsSection />
    </div>
  );
}

/**
 * Header with date selector
 */
function Header({ selectedDate, onDateChange }: {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}) {
  const goToPreviousDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    onDateChange(newDate);
  };

  const goToNextDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 1);
    onDateChange(newDate);
  };

  const goToToday = () => {
    onDateChange(new Date());
  };

  return (
    <header className="header">
      <h1>Cleaning Tracker</h1>
      <div className="date-navigation">
        <button onClick={goToPreviousDay}>← Previous</button>
        <button onClick={goToToday}>Today</button>
        <button onClick={goToNextDay}>Next →</button>
      </div>
      <h2>{selectedDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })}</h2>
    </header>
  );
}

/**
 * Progress section showing daily stats
 */
function ProgressSection({ date }: { date: Date }) {
  const { data: progress, isLoading } = useTodayProgress();
  const percentage = useProgressPercentage(date);

  if (isLoading) {
    return <div className="progress-section">Loading progress...</div>;
  }

  return (
    <div className="progress-section">
      <h3>Today's Progress</h3>

      {/* Points Progress */}
      <div className="progress-bar-container">
        <div className="progress-info">
          <span>Points: {progress?.pointsEarned} / {progress?.pointsGoal}</span>
          <span>{percentage}%</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Chore Completion */}
      <div className="completion-stats">
        <p>
          Completed: {progress?.completedChores} / {progress?.totalChores} chores
        </p>
        {progress?.activeStreaks ? (
          <p>🔥 {progress.activeStreaks} active streak(s)</p>
        ) : null}
      </div>
    </div>
  );
}

/**
 * List of chores for the selected date
 */
function ChoreList({ date }: { date: Date }) {
  const { data: chores, isLoading, error } = useChoresForDate(date);

  if (isLoading) {
    return <div className="chore-list">Loading chores...</div>;
  }

  if (error) {
    return (
      <div className="chore-list error">
        Error loading chores: {error.message}
      </div>
    );
  }

  if (!chores || chores.length === 0) {
    return (
      <div className="chore-list empty">
        <p>No chores for this date.</p>
        <p>Add a chore below to get started!</p>
      </div>
    );
  }

  return (
    <div className="chore-list">
      <h3>Chores for {date.toLocaleDateString()}</h3>
      <div className="chores">
        {chores.map((chore) => (
          <ChoreCard key={chore.id} chore={chore} />
        ))}
      </div>
    </div>
  );
}

/**
 * Individual chore card with completion toggle
 */
function ChoreCard({ chore }: { chore: any }) {
  const [isEditing, setIsEditing] = useState(false);
  const completeChore = useCompleteChore();
  const deleteCompletion = useDeleteCompletion();
  const updateChore = useUpdateChore();
  const deleteChore = useDeleteChore();

  const handleToggleComplete = async () => {
    if (chore.completed) {
      // Undo completion
      if (chore.completionId) {
        await deleteCompletion.mutateAsync(chore.completionId);
      }
    } else {
      // Mark as complete
      await completeChore.mutateAsync({
        choreId: chore.id,
        pointsEarned: chore.points,
        completedAt: new Date().toISOString(),
      });
    }
  };

  const handleDelete = async () => {
    if (confirm(`Delete "${chore.name}"?`)) {
      await deleteChore.mutateAsync(chore.id);
    }
  };

  const isPending = completeChore.isPending || deleteCompletion.isPending;

  return (
    <div className={`chore-card ${chore.completed ? 'completed' : ''}`}>
      <div className="chore-header">
        <div className="chore-info">
          <input
            type="checkbox"
            checked={chore.completed || false}
            onChange={handleToggleComplete}
            disabled={isPending}
          />
          <div>
            <h4>{chore.name}</h4>
            {chore.description && (
              <p className="description">{chore.description}</p>
            )}
          </div>
        </div>
        <div className="chore-meta">
          <span className="points">{chore.points} pts</span>
          {chore.category && (
            <span className="category">{chore.category}</span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="chore-actions">
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="btn-secondary"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="btn-danger"
          disabled={deleteChore.isPending}
        >
          Delete
        </button>
      </div>

      {/* Edit form (shown when editing) */}
      {isEditing && (
        <ChoreEditForm
          chore={chore}
          onSave={() => setIsEditing(false)}
          onCancel={() => setIsEditing(false)}
        />
      )}
    </div>
  );
}

/**
 * Edit form for updating a chore
 */
function ChoreEditForm({
  chore,
  onSave,
  onCancel,
}: {
  chore: any;
  onSave: () => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState({
    name: chore.name,
    description: chore.description || '',
    points: chore.points,
    category: chore.category || '',
  });

  const updateChore = useUpdateChore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateChore.mutateAsync({
      id: chore.id,
      updates: formData,
    });
    onSave();
  };

  return (
    <form onSubmit={handleSubmit} className="chore-edit-form">
      <div className="form-group">
        <label>Name:</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>

      <div className="form-group">
        <label>Description:</label>
        <textarea
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
      </div>

      <div className="form-group">
        <label>Points:</label>
        <input
          type="number"
          value={formData.points}
          onChange={(e) =>
            setFormData({ ...formData, points: parseInt(e.target.value) })
          }
          min="1"
          required
        />
      </div>

      <div className="form-group">
        <label>Category:</label>
        <input
          type="text"
          value={formData.category}
          onChange={(e) =>
            setFormData({ ...formData, category: e.target.value })
          }
        />
      </div>

      <div className="form-actions">
        <button
          type="submit"
          className="btn-primary"
          disabled={updateChore.isPending}
        >
          {updateChore.isPending ? 'Saving...' : 'Save'}
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
}

/**
 * Form for creating new chores
 */
function NewChoreSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<NewChore>>({
    name: '',
    description: '',
    points: 10,
    category: '',
    difficulty: 'medium',
    scheduleType: 'none',
  });

  const createChore = useCreateChore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createChore.mutateAsync(formData as NewChore);
    // Reset form
    setFormData({
      name: '',
      description: '',
      points: 10,
      category: '',
      difficulty: 'medium',
      scheduleType: 'none',
    });
    setIsOpen(false);
  };

  return (
    <div className="new-chore-section">
      {!isOpen ? (
        <button onClick={() => setIsOpen(true)} className="btn-primary">
          + Add New Chore
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="new-chore-form">
          <h3>Create New Chore</h3>

          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g., Vacuum living room"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Optional details about this chore"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Points *</label>
              <input
                type="number"
                value={formData.points}
                onChange={(e) =>
                  setFormData({ ...formData, points: parseInt(e.target.value) })
                }
                min="1"
                required
              />
            </div>

            <div className="form-group">
              <label>Difficulty</label>
              <select
                value={formData.difficulty}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    difficulty: e.target.value as 'easy' | 'medium' | 'hard',
                  })
                }
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Category</label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              placeholder="e.g., Kitchen, Bathroom"
            />
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn-primary"
              disabled={createChore.isPending}
            >
              {createChore.isPending ? 'Creating...' : 'Create Chore'}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

/**
 * Settings panel for tracking mode and goals
 */
function SettingsSection() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: trackingMode } = useTrackingMode();
  const updateSetting = useUpdateSetting();

  const handleModeChange = async (mode: 'point' | 'schedule' | 'hybrid') => {
    await updateSetting.mutateAsync({
      key: 'tracking_mode',
      value: mode,
    });
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="settings-toggle"
      >
        ⚙️ Settings
      </button>
    );
  }

  return (
    <div className="settings-section">
      <div className="settings-header">
        <h3>Settings</h3>
        <button onClick={() => setIsOpen(false)}>✕</button>
      </div>

      <div className="setting-group">
        <label>Tracking Mode</label>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="tracking_mode"
              value="point"
              checked={trackingMode === 'point'}
              onChange={() => handleModeChange('point')}
            />
            Point Mode
          </label>
          <label>
            <input
              type="radio"
              name="tracking_mode"
              value="schedule"
              checked={trackingMode === 'schedule'}
              onChange={() => handleModeChange('schedule')}
            />
            Schedule Mode
          </label>
          <label>
            <input
              type="radio"
              name="tracking_mode"
              value="hybrid"
              checked={trackingMode === 'hybrid'}
              onChange={() => handleModeChange('hybrid')}
            />
            Hybrid Mode
          </label>
        </div>
      </div>

      {/* Add more settings here */}
    </div>
  );
}

/**
 * Example: Loading state component
 */
function LoadingSpinner() {
  return (
    <div className="spinner">
      <div className="spinner-inner" />
    </div>
  );
}

/**
 * Example: Error state component
 */
function ErrorMessage({ message }: { message: string }) {
  return (
    <div className="error-message">
      <span className="error-icon">⚠️</span>
      <p>{message}</p>
    </div>
  );
}

// Export for use in main app
export default ChoreDashboard;
