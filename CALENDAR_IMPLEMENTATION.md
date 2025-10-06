# Calendar Component Implementation

## Overview

A complete, custom-built calendar interface for the Cleaning Habit Tracker desktop app. The calendar displays cleaning tasks, completion status, and points across multiple view modes without relying on external calendar libraries.

## Features Implemented

### ✅ Multiple View Modes
- **Month View**: Full month grid (7×6) showing all days with task indicators
- **Week View**: 7-day horizontal layout with detailed task lists
- **Day View**: Detailed single-day view with all tasks and progress metrics

### ✅ Task Display
- Color-coded task indicators by status:
  - **Blue**: Scheduled tasks
  - **Green**: Completed tasks
  - **Red**: Overdue tasks
  - **Purple**: Optional/bonus tasks
- Point values displayed per day
- Progress bars for completion tracking
- Task counts and completion percentages

### ✅ Navigation & Interaction
- Previous/Next period navigation
- "Jump to Today" button
- Click to select dates
- View switcher with smooth transitions
- Keyboard shortcuts:
  - `←` / `→`: Navigate to previous/next period
  - `Cmd+T`: Jump to today
  - `Cmd+M` / `Cmd+W` / `Cmd+D`: Switch views

### ✅ Database Integration
- Real-time data fetching via React Query
- Optimistic updates for task completion
- Automatic cache invalidation
- Loading states and error handling

### ✅ Responsive Design
- Adapts to different screen sizes
- Mobile-friendly touch interactions
- Proper spacing using 4px grid system

### ✅ Animations
- Smooth view transitions (Framer Motion)
- Staggered list item animations
- Hover effects on interactive elements
- Progress bar animations

## File Structure

```
src/
├── components/calendar/
│   ├── Calendar.tsx              # Main calendar component
│   ├── MonthView.tsx            # Month grid view
│   ├── WeekView.tsx             # Week column view
│   ├── DayView.tsx              # Single day detail view
│   ├── CalendarHeader.tsx       # Navigation header
│   ├── DayCell.tsx              # Individual day cell for month view
│   ├── TaskIndicator.tsx        # Task status indicator
│   ├── ViewSwitcher.tsx         # View mode toggle
│   └── index.ts                 # Barrel export
├── hooks/
│   └── use-calendar.ts          # Calendar state management hook
├── lib/
│   └── calendar-utils.ts        # Calendar utility functions
└── examples/
    └── CalendarExample.tsx      # Usage example
```

## Component API

### Calendar

Main calendar component with view switching and navigation.

```tsx
import { Calendar } from '@/components/calendar';

<Calendar
  initialDate={new Date()}
  onDateSelect={(date) => console.log(date)}
/>
```

**Props:**
- `initialDate?: Date` - Starting date (defaults to today)
- `onDateSelect?: (date: Date) => void` - Callback when date is selected

### useCalendar Hook

Custom hook for managing calendar state.

```tsx
import { useCalendar } from '@/hooks/use-calendar';

const {
  currentDate,
  selectedDate,
  view,
  calendarDays,
  choresByDate,
  isLoading,
  setView,
  setSelectedDate,
  goToToday,
  goToNextPeriod,
  goToPreviousPeriod,
  goToDate,
  getChoresForDate,
} = useCalendar({ initialDate: new Date() });
```

**Returns:**
- `currentDate: Date` - Current visible date
- `selectedDate: Date | null` - Currently selected date
- `view: CalendarView` - Current view mode ('month' | 'week' | 'day')
- `calendarDays: CalendarDay[]` - Array of calendar days for current view
- `choresByDate: Map<string, ChoreWithCompletion[]>` - Tasks mapped by date
- `isLoading: boolean` - Loading state
- `setView: (view: CalendarView) => void` - Change view mode
- `setSelectedDate: (date: Date | null) => void` - Select a date
- `goToToday: () => void` - Navigate to today
- `goToNextPeriod: () => void` - Navigate forward
- `goToPreviousPeriod: () => void` - Navigate backward
- `goToDate: (date: Date) => void` - Navigate to specific date
- `getChoresForDate: (date: Date) => ChoreWithCompletion[]` - Get tasks for date

## Utility Functions

### Calendar Utilities (`calendar-utils.ts`)

```tsx
import {
  generateCalendarDays,
  generateWeekDays,
  isSameDay,
  isToday,
  isOverdue,
  formatDateKey,
  formatMonthYear,
  calculateDayProgress,
  getTaskStatusColor,
} from '@/lib/calendar-utils';

// Generate month grid
const days = generateCalendarDays(2025, 9); // October 2025

// Generate week days
const weekDays = generateWeekDays(new Date());

// Date comparisons
isSameDay(date1, date2);
isToday(date);
isOverdue(date);

// Formatting
formatDateKey(date); // "2025-10-06"
formatMonthYear(date); // "October 2025"

// Progress calculations
const { total, completed, percentage, points } = calculateDayProgress(chores);

// Task status
const color = getTaskStatusColor(chore);
```

## Usage Examples

### Basic Usage

```tsx
import { Calendar } from '@/components/calendar';

function App() {
  return (
    <div className="container mx-auto p-6">
      <Calendar />
    </div>
  );
}
```

### With Date Selection Handler

```tsx
import { Calendar } from '@/components/calendar';
import { useState } from 'react';

function App() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  return (
    <div className="container mx-auto p-6">
      <Calendar
        initialDate={new Date()}
        onDateSelect={setSelectedDate}
      />
      {selectedDate && (
        <p>Selected: {selectedDate.toDateString()}</p>
      )}
    </div>
  );
}
```

### Custom View Control

```tsx
import { useCalendar } from '@/hooks/use-calendar';
import { MonthView } from '@/components/calendar';

function CustomCalendar() {
  const {
    calendarDays,
    choresByDate,
    selectedDate,
    setSelectedDate,
  } = useCalendar();

  return (
    <MonthView
      days={calendarDays}
      choresByDate={choresByDate}
      selectedDate={selectedDate}
      onDateSelect={setSelectedDate}
    />
  );
}
```

## Task Indicators

Tasks are displayed with color-coded indicators:

- **Completed** (Green): Task has been marked complete
- **Scheduled** (Blue): Task is scheduled for this day
- **Overdue** (Red): Task was scheduled but not completed on time
- **Optional** (Purple): Bonus or optional task

## Integration with Database

The calendar integrates seamlessly with the existing database layer:

1. **Data Fetching**: Uses `choreApi.getForDate()` to fetch tasks
2. **Completion Toggle**: Uses `useCompleteChore()` and `useDeleteCompletion()` hooks
3. **Real-time Updates**: React Query handles cache invalidation
4. **Optimistic Updates**: UI updates immediately, rolls back on error

## Performance Optimizations

1. **Query Batching**: Fetches all visible dates in parallel
2. **Stale-time Configuration**: 1-minute cache to reduce API calls
3. **Memoization**: `useMemo` for expensive calculations
4. **Virtualization-ready**: Structure supports virtualization if needed

## Accessibility

- **Keyboard Navigation**: Full keyboard support with shortcuts
- **Focus Management**: Proper focus indicators on all interactive elements
- **ARIA Labels**: Semantic HTML and ARIA attributes (via Radix UI components)
- **Screen Reader Support**: Meaningful labels and descriptions

## Styling

The calendar uses the existing design system:

- **Colors**: CSS variables from `tailwind.config.js`
  - `--task-scheduled`: Blue for scheduled tasks
  - `--task-completed`: Green for completed tasks
  - `--task-overdue`: Red for overdue tasks
  - `--task-bonus`: Purple for optional tasks
- **Spacing**: 4px grid system via Tailwind
- **Typography**: Consistent with app design
- **Animations**: Framer Motion with predefined variants from `animations.ts`

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `←` | Previous period |
| `→` | Next period |
| `Cmd+T` | Jump to today |
| `Cmd+M` | Switch to month view |
| `Cmd+W` | Switch to week view |
| `Cmd+D` | Switch to day view |

## Future Enhancements (Optional)

The following features were identified but not implemented in v1:

- [ ] Drag-and-drop task rescheduling
- [ ] Mini calendar for date picking
- [ ] Print view formatting
- [ ] Export calendar data (CSV/iCal)
- [ ] Recurring task visualization (patterns)
- [ ] Hour timeline for day view
- [ ] Multi-day task spanning
- [ ] Custom date ranges

## Testing

To test the calendar component:

1. **Import the example**:
   ```tsx
   import CalendarExample from '@/examples/CalendarExample';
   ```

2. **Add to your app**:
   ```tsx
   function App() {
     return <CalendarExample />;
   }
   ```

3. **Verify functionality**:
   - Navigate between months/weeks/days
   - Click on dates to select them
   - Toggle task completion in week/day views
   - Test keyboard shortcuts
   - Check responsive behavior

## TypeScript Types

All components are fully typed:

```tsx
interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  dayNumber: number;
}

interface ChoreWithCompletion extends Chore {
  completed?: boolean;
  completionId?: string;
  isOverdue?: boolean;
  isScheduled?: boolean;
}

type CalendarView = 'month' | 'week' | 'day';
```

## Summary

The calendar component provides a complete, production-ready solution for viewing and managing cleaning tasks. It integrates seamlessly with the existing database layer, follows the established design patterns, and provides a smooth, animated user experience across all view modes.

All components are built with TypeScript for type safety, use React Query for efficient data management, and leverage Framer Motion for smooth animations. The implementation is extensible and ready for future enhancements.
