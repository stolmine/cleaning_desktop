/**
 * Complete Calendar Implementation Example
 * Stack: Tauri + React + TypeScript + React Big Calendar
 *
 * This example shows how to create a full-featured habit tracking calendar
 * with drag-and-drop, animations, and real-time updates.
 */

import { Calendar, momentLocalizer, Event, View } from 'react-big-calendar';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { format, startOfMonth, endOfMonth } from 'date-fns';
import moment from 'moment';
import { useState } from 'react';
import 'react-big-calendar/lib/css/react-big-calendar.css';

// Database types
interface Habit {
  id: number;
  name: string;
  description?: string;
  color: string;
  createdAt: string;
}

interface Completion {
  id: number;
  habitId: number;
  date: string;
  note?: string;
}

// Calendar event type
interface HabitEvent extends Event {
  id: number;
  habit: Habit;
  completion: Completion;
}

const localizer = momentLocalizer(moment);

// API functions (would connect to Tauri backend)
async function fetchHabits(): Promise<Habit[]> {
  // In real app: use @tauri-apps/api/tauri invoke
  const response = await window.__TAURI__.invoke('get_habits');
  return response;
}

async function fetchCompletions(start: Date, end: Date): Promise<Completion[]> {
  const response = await window.__TAURI__.invoke('get_completions', {
    startDate: format(start, 'yyyy-MM-dd'),
    endDate: format(end, 'yyyy-MM-dd'),
  });
  return response;
}

async function createCompletion(habitId: number, date: string): Promise<Completion> {
  const response = await window.__TAURI__.invoke('create_completion', {
    habitId,
    date,
  });
  return response;
}

async function deleteCompletion(id: number): Promise<void> {
  await window.__TAURI__.invoke('delete_completion', { id });
}

export function HabitCalendar() {
  const queryClient = useQueryClient();
  const [view, setView] = useState<View>('month');
  const [date, setDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState<HabitEvent | null>(null);

  // Fetch habits
  const { data: habits = [], isLoading: habitsLoading } = useQuery({
    queryKey: ['habits'],
    queryFn: fetchHabits,
  });

  // Fetch completions for current view
  const { data: completions = [], isLoading: completionsLoading } = useQuery({
    queryKey: ['completions', view, date],
    queryFn: () => {
      const start = view === 'month' ? startOfMonth(date) : date;
      const end = view === 'month' ? endOfMonth(date) : date;
      return fetchCompletions(start, end);
    },
  });

  // Create completion mutation
  const createCompletionMutation = useMutation({
    mutationFn: ({ habitId, date }: { habitId: number; date: string }) =>
      createCompletion(habitId, date),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['completions'] });
    },
  });

  // Delete completion mutation
  const deleteCompletionMutation = useMutation({
    mutationFn: (id: number) => deleteCompletion(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['completions'] });
      setSelectedEvent(null);
    },
  });

  // Transform data into calendar events
  const events: HabitEvent[] = completions
    .map((completion) => {
      const habit = habits.find((h) => h.id === completion.habitId);
      if (!habit) return null;

      return {
        id: completion.id,
        title: habit.name,
        start: new Date(completion.date),
        end: new Date(completion.date),
        habit,
        completion,
      };
    })
    .filter((e): e is HabitEvent => e !== null);

  // Handle slot selection (clicking empty day)
  const handleSelectSlot = ({ start }: { start: Date }) => {
    // Show habit selector modal
    // For demo, just use first habit
    if (habits.length > 0) {
      createCompletionMutation.mutate({
        habitId: habits[0].id,
        date: format(start, 'yyyy-MM-dd'),
      });
    }
  };

  // Handle event selection (clicking existing completion)
  const handleSelectEvent = (event: HabitEvent) => {
    setSelectedEvent(event);
  };

  // Handle event drag-and-drop
  const handleEventDrop = ({
    event,
    start,
  }: {
    event: HabitEvent;
    start: Date;
  }) => {
    // Delete old completion and create new one
    deleteCompletionMutation.mutate(event.id);
    createCompletionMutation.mutate({
      habitId: event.habit.id,
      date: format(start, 'yyyy-MM-dd'),
    });
  };

  // Custom event style
  const eventStyleGetter = (event: HabitEvent) => {
    return {
      style: {
        backgroundColor: event.habit.color,
        borderRadius: '8px',
        opacity: 0.9,
        color: 'white',
        border: '0px',
        display: 'block',
        fontWeight: 500,
        padding: '4px 8px',
      },
    };
  };

  // Custom day cell wrapper with animation
  const DayWrapper = ({ children, value }: any) => {
    const hasCompletions = events.some(
      (e) => format(e.start, 'yyyy-MM-dd') === format(value, 'yyyy-MM-dd')
    );

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: hasCompletions ? 1.02 : 1 }}
        transition={{ duration: 0.2 }}
        className={hasCompletions ? 'cursor-pointer' : ''}
      >
        {children}
      </motion.div>
    );
  };

  // Loading state
  if (habitsLoading || completionsLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-center h-96"
      >
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Calendar Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {format(date, 'MMMM yyyy')}
          </h2>
          <p className="text-sm text-gray-500">
            {events.length} completions this month
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setView('month')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              view === 'month'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Month
          </button>
          <button
            onClick={() => setView('week')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              view === 'week'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Week
          </button>
          <button
            onClick={() => setView('day')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              view === 'day'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Day
          </button>
        </div>
      </motion.div>

      {/* Calendar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-lg p-6"
        style={{ height: 'calc(100vh - 200px)' }}
      >
        <Calendar
          localizer={localizer}
          events={events}
          view={view}
          onView={setView}
          date={date}
          onNavigate={setDate}
          onSelectSlot={handleSelectSlot}
          onSelectEvent={handleSelectEvent}
          onEventDrop={handleEventDrop}
          eventPropGetter={eventStyleGetter}
          selectable
          resizable
          draggableAccessor={() => true}
          components={{
            dateCellWrapper: DayWrapper,
          }}
          popup
          showMultiDayTimes
          step={60}
          views={['month', 'week', 'day', 'agenda']}
        />
      </motion.div>

      {/* Event Detail Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {selectedEvent.habit.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {format(selectedEvent.start, 'MMMM d, yyyy')}
                  </p>
                </div>
                <div
                  className="w-6 h-6 rounded-full"
                  style={{ backgroundColor: selectedEvent.habit.color }}
                />
              </div>

              {selectedEvent.habit.description && (
                <p className="text-gray-600 mb-6">
                  {selectedEvent.habit.description}
                </p>
              )}

              {selectedEvent.completion.note && (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">
                    {selectedEvent.completion.note}
                  </p>
                </div>
              )}

              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => deleteCompletionMutation.mutate(selectedEvent.id)}
                  disabled={deleteCompletionMutation.isPending}
                  className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50"
                >
                  {deleteCompletionMutation.isPending ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Habit Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Habits</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {habits.map((habit) => (
            <motion.div
              key={habit.id}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer"
              onClick={() => {
                // Quick add for today
                createCompletionMutation.mutate({
                  habitId: habit.id,
                  date: format(new Date(), 'yyyy-MM-dd'),
                });
              }}
            >
              <div
                className="w-4 h-4 rounded-full flex-shrink-0"
                style={{ backgroundColor: habit.color }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {habit.name}
                </p>
                <p className="text-xs text-gray-500">
                  {completions.filter((c) => c.habitId === habit.id).length}{' '}
                  completions
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

// Custom CSS for calendar styling
const calendarStyles = `
  .rbc-calendar {
    font-family: inherit;
  }

  .rbc-header {
    padding: 16px 0;
    font-weight: 600;
    color: #374151;
    border-bottom: 2px solid #e5e7eb;
  }

  .rbc-today {
    background-color: #eff6ff;
  }

  .rbc-off-range-bg {
    background-color: #f9fafb;
  }

  .rbc-event {
    padding: 4px 8px;
    border-radius: 8px;
  }

  .rbc-event:focus {
    outline: 2px solid #3b82f6;
    outline-offset: 2px;
  }

  .rbc-day-slot .rbc-time-slot {
    border-top: 1px solid #f3f4f6;
  }

  .rbc-time-content {
    border-top: 2px solid #e5e7eb;
  }
`;

// Add styles to document
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = calendarStyles;
  document.head.appendChild(style);
}
