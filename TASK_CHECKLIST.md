# Implementation Task Checklist
## Track Your Progress

Use this checklist to track implementation progress. Copy to your preferred task tracker or check off directly in this file.

---

## Phase 1: MVP - Core Functionality (1-2 days)

### 1.1 Foundation (2-3 hours)

- [ ] **Task 1.1.1: Add QueryProvider to main.tsx** (5 min)
  - File: `/Users/why/repos/cleaning_desktop/src/main.tsx`
  - Import QueryProvider from lib/query-provider
  - Wrap App component with QueryProvider
  - Test: App renders without errors

- [ ] **Task 1.1.2: Initialize database on app startup** (15 min)
  - File: `/Users/why/repos/cleaning_desktop/src/main.tsx`
  - Import initDatabase from db/client
  - Call initDatabase() before ReactDOM.render
  - Add error handling
  - Test: Check browser console for "Database initialized successfully"

- [ ] **Task 1.1.3: Auto-seed database on first run** (15 min)
  - File: `/Users/why/repos/cleaning_desktop/src/db/client.ts`
  - In runMigrations(), add call to seedDatabase()
  - Pass force=false to only seed if empty
  - Test: Check database has sample chores

- [ ] **Task 1.1.4: Fix API layer SQLite usage** (1 hour)
  - File: `/Users/why/repos/cleaning_desktop/src/lib/api.ts`
  - Test choreApi.getAll()
  - Test choreApi.create()
  - Test completionApi.create()
  - Verify data persists
  - Test: Create a chore, retrieve it, confirm data matches

- [ ] **Task 1.1.5: Test database connection** (30 min)
  - Create simple test in DashboardPage
  - Log query results to console
  - Verify all tables exist
  - Test: No SQL errors in console

**Checkpoint:** Database initialized, tables created, sample data loaded

---

### 1.2 Data Display (1-2 hours)

- [ ] **Task 1.2.1: Display chores on Tasks page** (30 min)
  - File: `/Users/why/repos/cleaning_desktop/src/pages/TasksPage.tsx`
  - Use useChores() hook
  - Map chores to TaskList component
  - Show loading spinner while fetching
  - Show error message if query fails
  - Test: Navigate to /tasks, see list of chores

- [ ] **Task 1.2.2: Display today's tasks on Dashboard** (30 min)
  - File: `/Users/why/repos/cleaning_desktop/src/pages/DashboardPage.tsx`
  - Use useChoresForDate(new Date())
  - Pass to TodaySummary component
  - Show empty state if no tasks
  - Test: See today's tasks on dashboard

- [ ] **Task 1.2.3: Show basic stats on Dashboard** (30 min)
  - Calculate: total tasks, completed tasks, total points
  - Display in MetricsGrid component
  - Calculate completion percentage
  - Test: Stats match actual data

**Checkpoint:** Can see tasks on multiple pages, data displays correctly

---

### 1.3 Task Completion (2-3 hours)

- [ ] **Task 1.3.1: Implement basic task completion** (45 min)
  - File: `/Users/why/repos/cleaning_desktop/src/components/tasks/TaskCard.tsx`
  - Wire up checkbox onChange to completion handler
  - Call completionApi.create()
  - Pass choreId and points
  - Test: Click checkbox, verify completion created in DB

- [ ] **Task 1.3.2: Update schedule state after completion** (1 hour)
  - File: `/Users/why/repos/cleaning_desktop/src/lib/api.ts`
  - Fix scheduleStateApi.updateAfterCompletion()
  - Update last_completed_at
  - Increment total_completions
  - Test: Complete task, check schedule_states table updated

- [ ] **Task 1.3.3: Update points on dashboard** (30 min)
  - Use React Query optimistic updates
  - Invalidate queries after completion
  - Show updated point total immediately
  - Test: Complete task, see points increment

- [ ] **Task 1.3.4: Show completion feedback** (30 min)
  - Add toast notification on success
  - Show checkmark animation
  - Handle errors gracefully
  - Test: Complete task, see success feedback

**Checkpoint:** Can complete tasks, points update, UI provides feedback

---

**Phase 1 Success Criteria:**
- [ ] App launches without errors
- [ ] Database initialized with sample data
- [ ] Tasks visible on dashboard and tasks page
- [ ] Can complete a task by clicking checkbox
- [ ] Points update after completion
- [ ] UI shows immediate feedback

---

## Phase 2: Enhanced Functionality (1-2 days)

### 2.1 Task Management (2-3 hours)

- [ ] **Task 2.1.1: Create new tasks** (1 hour)
  - File: `/Users/why/repos/cleaning_desktop/src/pages/TasksPage.tsx`
  - Wire up "Add Task" button to open TaskForm
  - Connect TaskForm onSubmit to choreApi.create()
  - Validate form data
  - Test: Create new task, see it appear in list

- [ ] **Task 2.1.2: Edit existing tasks** (45 min)
  - Load task data into TaskForm
  - Connect onSubmit to choreApi.update()
  - Update UI optimistically
  - Test: Edit task name, see change persist

- [ ] **Task 2.1.3: Delete tasks with confirmation** (30 min)
  - Show DeleteConfirmation dialog
  - Call choreApi.delete() on confirm
  - Remove from UI immediately
  - Test: Delete task, verify it's gone

- [ ] **Task 2.1.4: Archive/unarchive tasks** (30 min)
  - Add archive toggle to task menu
  - Call choreApi.archive()
  - Filter out archived tasks from main view
  - Test: Archive task, verify hidden but not deleted

**Checkpoint:** Full CRUD operations working

---

### 2.2 Scheduling (3-4 hours)

- [ ] **Task 2.2.1: Calculate next due date (Fixed schedules)** (1.5 hours)
  - File: `/Users/why/repos/cleaning_desktop/src/lib/task-utils.ts`
  - Implement calculateNextDueDate() for daily
  - Implement for weekly (specific days)
  - Implement for monthly
  - Test: Create daily task, verify next due = tomorrow

- [ ] **Task 2.2.2: Calculate next due date (Adaptive schedules)** (1 hour)
  - Implement interval-based calculation
  - Handle fromCompletion flag
  - Handle fromDueDate calculation
  - Test: Complete task, verify next due = today + interval

- [ ] **Task 2.2.3: Update next_due_date in schedule_states** (45 min)
  - Call calculateNextDueDate after completion
  - Store in schedule_states table
  - Update on task edit if schedule changes
  - Test: Complete task, check next_due_date in DB

- [ ] **Task 2.2.4: Filter tasks by date** (45 min)
  - File: `/Users/why/repos/cleaning_desktop/src/lib/task-utils.ts`
  - Implement filterTasksByDate()
  - Use in calendar view
  - Show only tasks due on selected date
  - Test: Select date in calendar, see only relevant tasks

**Checkpoint:** Scheduling logic works correctly

---

### 2.3 Completion Enhancements (2 hours)

- [ ] **Task 2.3.1: Completion modal with details** (1 hour)
  - File: `/Users/why/repos/cleaning_desktop/src/components/tasks/CompletionModal.tsx`
  - Add quality rating (1-5 stars)
  - Add time spent input
  - Add notes field
  - Save all data on submit
  - Test: Complete task with quality=4, verify saved

- [ ] **Task 2.3.2: Calculate and store quality averages** (30 min)
  - Update schedule_state.average_quality after each completion
  - Calculate running average
  - Display in task details
  - Test: Complete task 3 times with different ratings, check average

- [ ] **Task 2.3.3: Celebration animation** (30 min)
  - Show points float animation
  - Add confetti effect for milestones
  - Play sound (optional)
  - Test: Complete task, see celebration

**Checkpoint:** Rich completion experience

---

### 2.4 Streak Tracking (2 hours)

- [ ] **Task 2.4.1: Implement streak calculation logic** (1 hour)
  - File: `/Users/why/repos/cleaning_desktop/src/lib/api.ts`
  - Fix calculateStreak() function
  - Handle consecutive days correctly
  - Handle timezone edge cases
  - Test: Complete task daily for 5 days, verify streak=5

- [ ] **Task 2.4.2: Update current_streak and longest_streak** (30 min)
  - Update after each completion
  - Track longest_streak separately
  - Display both in UI
  - Test: Break streak, verify current resets but longest preserved

- [ ] **Task 2.4.3: Streak milestone celebrations** (30 min)
  - Detect 3-day, 7-day, 30-day milestones
  - Show special animation
  - Display badge or trophy
  - Test: Hit 7-day streak, see milestone celebration

**Checkpoint:** Streak tracking motivates users

---

**Phase 2 Success Criteria:**
- [ ] Can create/edit/delete tasks
- [ ] Schedules calculate next due dates correctly
- [ ] Tasks filter by date on calendar
- [ ] Completion modal with quality rating works
- [ ] Streaks calculate and display accurately
- [ ] Celebration animations trigger

---

## Phase 3: Analytics & Insights (1-2 days)

### 3.1 Progress Tracking (2-3 hours)

- [ ] **Task 3.1.1: Calculate daily progress snapshots** (1 hour)
  - File: `/Users/why/repos/cleaning_desktop/src/lib/api.ts`
  - Fix progressApi.calculate()
  - Run after each completion
  - Store in progress_snapshots table
  - Test: Complete tasks, verify snapshot created

- [ ] **Task 3.1.2: Weekly progress aggregation** (1 hour)
  - Sum daily snapshots for week
  - Calculate weekly averages
  - Store weekly snapshot
  - Test: View weekly data, verify accurate

- [ ] **Task 3.1.3: Monthly progress aggregation** (1 hour)
  - Sum weekly data for month
  - Calculate monthly trends
  - Store monthly snapshot
  - Test: View monthly data, verify accurate

**Checkpoint:** Historical data available

---

### 3.2 Analytics Charts (3-4 hours)

- [ ] **Task 3.2.1: Completion rate line chart** (1 hour)
  - File: `/Users/why/repos/cleaning_desktop/src/components/dashboard/CompletionLineChart.tsx`
  - Query progress snapshots
  - Map to chart data format
  - Display with Recharts
  - Test: View chart, verify data points match

- [ ] **Task 3.2.2: Points earned bar chart** (1 hour)
  - File: `/Users/why/repos/cleaning_desktop/src/components/dashboard/WeeklyBarChart.tsx`
  - Query completions by week
  - Sum points per day
  - Display weekly bars
  - Test: View chart, verify bar heights correct

- [ ] **Task 3.2.3: Category breakdown pie chart** (1 hour)
  - Query completions grouped by category
  - Calculate percentage per category
  - Color-code by category color
  - Test: Complete tasks in different categories, see distribution

- [ ] **Task 3.2.4: Heatmap calendar** (1 hour)
  - File: `/Users/why/repos/cleaning_desktop/src/components/dashboard/MonthlyHeatmap.tsx`
  - Query completions by date
  - Map to heatmap intensity
  - Display monthly grid
  - Test: View heatmap, verify hot days match active days

**Checkpoint:** Visual insights working

---

### 3.3 Insights (2 hours)

- [ ] **Task 3.3.1: Activity feed** (1 hour)
  - File: `/Users/why/repos/cleaning_desktop/src/components/dashboard/ActivityFeed.tsx`
  - Query recent completions
  - Query recent task creations
  - Format as timeline
  - Test: View feed, see recent activity

- [ ] **Task 3.3.2: Quick stats** (30 min)
  - Today's completion rate
  - This week's total points
  - Current active streaks count
  - Test: Verify all stats accurate

- [ ] **Task 3.3.3: Best streak display** (30 min)
  - Query max(longest_streak) from schedule_states
  - Display prominently on dashboard
  - Show which task has best streak
  - Test: View best streak, verify correct

**Checkpoint:** Users see valuable insights

---

**Phase 3 Success Criteria:**
- [ ] Progress snapshots generate automatically
- [ ] All charts display real data
- [ ] Charts update after new completions
- [ ] Activity feed shows recent activity
- [ ] Quick stats are accurate
- [ ] Insights help users improve habits

---

## Phase 4: Polish & Optimization (1 day)

### 4.1 User Experience (2-3 hours)

- [ ] **Task 4.1.1: Loading states everywhere** (1 hour)
  - Add skeleton loaders for lists
  - Add spinners for button actions
  - Show loading state for charts
  - Test: Slow network simulation, see all loading states

- [ ] **Task 4.1.2: Error handling and recovery** (1 hour)
  - Add error boundaries around major sections
  - Implement retry mechanisms
  - Show user-friendly error messages
  - Test: Simulate errors, verify graceful handling

- [ ] **Task 4.1.3: Toast notifications** (1 hour)
  - Success toasts for all actions
  - Error toasts for failures
  - Optional undo functionality
  - Test: Trigger all toast types

**Checkpoint:** Professional UX

---

### 4.2 Settings & Customization (2 hours)

- [ ] **Task 4.2.1: Settings page functionality** (1 hour)
  - File: `/Users/why/repos/cleaning_desktop/src/pages/SettingsPage.tsx`
  - Update daily point goal
  - Update weekly point goal
  - Change tracking mode
  - Save to settings table
  - Test: Change settings, verify persisted

- [ ] **Task 4.2.2: Category management** (1 hour)
  - Add new categories
  - Edit category name/color
  - Delete unused categories
  - Reorder categories
  - Test: Full category CRUD

**Checkpoint:** Customizable app

---

### 4.3 Performance (2 hours)

- [ ] **Task 4.3.1: Database indexing** (30 min)
  - Verify all indexes created
  - Test query performance
  - Add indexes if slow queries found
  - Test: Query 1000+ records, check speed

- [ ] **Task 4.3.2: Query optimization** (1 hour)
  - Review React Query cache settings
  - Implement proper invalidation
  - Reduce redundant fetches
  - Test: Monitor network tab, minimize requests

- [ ] **Task 4.3.3: Lazy loading for large lists** (30 min)
  - Implement virtual scrolling for task lists
  - Lazy load chart data
  - Test: Create 100+ tasks, verify smooth scrolling

**Checkpoint:** Fast app

---

### 4.4 Edge Cases (1-2 hours)

- [ ] **Task 4.4.1: Empty states** (30 min)
  - No tasks message with CTA
  - No completions message
  - No data for charts message
  - Test: Fresh database, verify helpful messages

- [ ] **Task 4.4.2: Data validation** (30 min)
  - Prevent invalid dates
  - Validate point values (positive integers)
  - Sanitize text inputs
  - Test: Try to create invalid task, see helpful error

- [ ] **Task 4.4.3: Timezone handling** (30 min)
  - Store all dates in ISO format
  - Display in user's timezone
  - Handle DST transitions
  - Test: Change system timezone, verify dates correct

**Checkpoint:** Robust app

---

**Phase 4 Success Criteria:**
- [ ] No missing loading states
- [ ] No unhandled errors
- [ ] Settings fully functional
- [ ] Performance meets targets (<100ms interactions)
- [ ] All edge cases handled gracefully
- [ ] App ready for production

---

## Progress Summary

### Overall Completion
```
Phase 1 (MVP):        [ ] 0/15 tasks (0%)
Phase 2 (Enhanced):   [ ] 0/13 tasks (0%)
Phase 3 (Analytics):  [ ] 0/9 tasks (0%)
Phase 4 (Polish):     [ ] 0/11 tasks (0%)

TOTAL:                [ ] 0/48 tasks (0%)
```

### Time Tracking

| Phase | Estimated | Actual | Status |
|-------|-----------|--------|--------|
| Phase 1 (MVP) | 6-8 hours | ___ hours | Not Started |
| Phase 2 (Enhanced) | 8-10 hours | ___ hours | Not Started |
| Phase 3 (Analytics) | 7-9 hours | ___ hours | Not Started |
| Phase 4 (Polish) | 5-7 hours | ___ hours | Not Started |
| **TOTAL** | **26-34 hours** | **___ hours** | **___** |

---

## Notes & Issues

### Blockers
- (Add any blockers encountered)

### Decisions Made
- (Document key technical decisions)

### Future Enhancements
- (Ideas for post-launch features)

---

## Daily Log

### Day 1 - ___/___/___
- Tasks completed:
- Issues encountered:
- Tomorrow's focus:

### Day 2 - ___/___/___
- Tasks completed:
- Issues encountered:
- Tomorrow's focus:

### Day 3 - ___/___/___
- Tasks completed:
- Issues encountered:
- Tomorrow's focus:

### Day 4 - ___/___/___
- Tasks completed:
- Issues encountered:
- Tomorrow's focus:

---

**Last Updated:** October 6, 2025
**Current Phase:** Phase 1 - MVP
**Next Task:** Task 1.1.1 - Add QueryProvider to main.tsx
