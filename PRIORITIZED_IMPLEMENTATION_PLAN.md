# Prioritized Implementation Plan
## Cleaning Habit Tracker Desktop App - Strategic Roadmap

**Date:** October 6, 2025
**Project Status:** Design system complete, UI components built, backend stubs ready
**Goal:** Make the app fully functional with strategic, incremental delivery

---

## Executive Summary

The cleaning habit tracker has excellent UI/UX foundations with approximately 9,888 lines of TypeScript code. The design system, components, and structure are production-ready. However, **the app is not functional** because:

1. **Database not initialized** - `initDatabase()` never called in app startup
2. **QueryProvider not integrated** - React Query provider missing from component tree
3. **Rust backend stubs** - All Tauri commands return empty data
4. **No database seeding** - Empty database on first run
5. **Missing completion flow** - Task completion logic incomplete
6. **No next due date calculation** - Schedule state updates not working

**Critical Path:** Database → Data Flow → User Actions → Analytics

---

## 1. User Journey Map

### First-Time User Journey
```
Install App
    ↓
App launches → Empty screen (no database)
    ↓
Initialize database (automatic)
    ↓
Seed with sample data (optional)
    ↓
See 10 sample chores on dashboard
    ↓
Click "Complete" on a task
    ↓
Completion modal opens
    ↓
Rate quality, add notes, submit
    ↓
See celebration animation
    ↓
Points increment on dashboard
    ↓
Task marked complete with checkmark
    ↓
Streak counter updates
```

**Critical Missing:** Database initialization, data seeding, completion flow

### Daily User Journey
```
Open app
    ↓
See today's tasks (filtered by due date)
    ↓
Dashboard shows:
    - X/Y tasks completed
    - Points earned vs goal
    - Current streak
    ↓
Complete a task:
    - Click checkbox OR "Complete" button
    - Quick complete (no modal) OR detailed (with modal)
    - See immediate feedback
    ↓
View calendar to see schedule
    ↓
Check progress charts
```

**Critical Missing:** Due date calculation, task filtering by date, progress calculations

### Power User Journey
```
Create custom task
    ↓
Configure schedule:
    - Fixed: Every Monday/Wednesday
    - Adaptive: Every 3 days from completion
    - Hybrid: Mix of both
    ↓
Set points, difficulty, category
    ↓
Save task
    ↓
Task appears on calendar
    ↓
Complete task multiple times
    ↓
Build streak
    ↓
View analytics:
    - Completion rate over time
    - Points earned trends
    - Category breakdown
    - Streak history
    ↓
Adjust schedule based on patterns
```

**Critical Missing:** Schedule calculations, streak tracking, analytics data generation

---

## 2. Critical Path Analysis

### Minimum Viable Flow (What MUST work)

**Priority 1 - Foundation (Can't do anything without this):**
1. Database initialization on app startup
2. Table creation (migrations)
3. Default settings loaded
4. QueryProvider wrapping app

**Priority 2 - Data Visibility (User sees something):**
5. Seed database with sample chores
6. Display chores on dashboard
7. Display chores on tasks page

**Priority 3 - Core Interaction (User can DO something):**
8. Complete a task (simple version)
9. Points update after completion
10. Completion shows in UI immediately

**Priority 4 - Basic Scheduling (Tasks recur):**
11. Calculate next due date after completion
12. Filter tasks by date
13. Show today's tasks on dashboard

### What Can Wait

**Phase 2 - Enhanced Features:**
- Quality ratings on completions
- Time tracking
- Completion notes
- Photo evidence
- Advanced filters

**Phase 3 - Advanced Features:**
- Streak calculations
- Progress snapshots
- Analytics charts
- Category management
- Task editing

**Phase 4 - Polish:**
- Animations refinement
- Keyboard shortcuts optimization
- Settings customization
- Data export/import
- Notifications

---

## 3. Effort vs Impact Matrix

### Critical Impact, Low Effort (DO FIRST)

| Task | Effort | Impact | Risk | Dependencies |
|------|--------|--------|------|--------------|
| Add QueryProvider to main.tsx | 5 min | Critical | Low | None |
| Call initDatabase() on app start | 10 min | Critical | Low | None |
| Seed database on first run | 15 min | Critical | Low | initDatabase |
| Fix API layer (use SQLite plugin correctly) | 1 hour | Critical | Medium | None |
| Display chores from database | 30 min | Critical | Low | API layer |
| Basic task completion (no modal) | 45 min | Critical | Low | API layer |
| Update points after completion | 30 min | High | Low | Completion |
| Calculate next due date (simple) | 1 hour | High | Medium | None |

**Total: ~5 hours for basic functionality**

### High Impact, Medium Effort

| Task | Effort | Impact | Risk | Dependencies |
|------|--------|--------|------|--------------|
| Completion modal with quality rating | 1 hour | High | Low | Basic completion |
| Filter tasks by date | 45 min | High | Low | Date calculations |
| Schedule state updates | 1.5 hours | High | Medium | Completion |
| Streak calculation | 1 hour | High | Medium | Completion history |
| Progress dashboard metrics | 1 hour | High | Low | Completion data |
| Calendar view integration | 1.5 hours | High | Medium | Date filtering |
| Task creation flow | 1 hour | High | Low | API layer |
| Task editing | 45 min | Medium | Low | Task creation |

**Total: ~9 hours for enhanced functionality**

### Medium Impact, Low Effort (Quick Wins)

| Task | Effort | Impact | Risk | Dependencies |
|------|--------|--------|------|--------------|
| Show empty state when no tasks | 15 min | Medium | Low | None |
| Loading states | 30 min | Medium | Low | None |
| Error handling | 45 min | Medium | Low | None |
| Toast notifications | 30 min | Medium | Low | None |
| Delete task confirmation | 15 min | Medium | Low | None |

**Total: ~2 hours**

### Low Impact, High Effort (DEFER)

| Task | Effort | Impact | Risk | Dependencies |
|------|--------|--------|------|--------------|
| Advanced analytics charts | 3 hours | Medium | Low | Historical data |
| Recurring pattern visualization | 2 hours | Low | Medium | Complex logic |
| Bulk operations | 2 hours | Low | Medium | Selection state |
| Data export/import | 2 hours | Low | Medium | File handling |
| Custom categories management | 1.5 hours | Low | Low | Category CRUD |
| Photo evidence upload | 3 hours | Low | High | File storage |

---

## 4. Technical Dependencies Graph

```
Database Initialization
    ↓
├── Table Creation (Migrations)
│   ├── Seed Data
│   │   └── Display Chores
│   │       ├── Task List UI
│   │       └── Calendar UI
│   └── Settings Loaded
│       └── Points Goal Display
│
├── QueryProvider Setup
│   └── React Query Hooks
│       ├── useChores
│       ├── useCompletions
│       └── useProgress
│
└── API Layer (SQLite Plugin)
    ├── choreApi
    │   ├── Create Chore
    │   ├── Update Chore
    │   ├── Delete Chore
    │   └── Get Chores
    │
    ├── completionApi
    │   ├── Create Completion
    │   │   ├── Update Points
    │   │   ├── Update Schedule State
    │   │   │   ├── Calculate Next Due Date
    │   │   │   └── Update Streak
    │   │   └── Create Progress Snapshot
    │   └── Get Completions
    │
    └── scheduleStateApi
        ├── Get Schedule State
        └── Update After Completion
            ├── Streak Calculation
            └── Due Date Calculation
```

**Key Insight:** Everything depends on database initialization and API layer working correctly.

---

## 5. Phased Implementation Backlog

### Phase 1: MVP - Core Functionality (1-2 days)

**Goal:** User can complete tasks and see progress

#### 1.1 Foundation (2-3 hours)
- [ ] **Task 1.1.1:** Wrap App with QueryProvider in main.tsx
  - File: `/Users/why/repos/cleaning_desktop/src/main.tsx`
  - Add QueryProvider around ThemeProvider
  - Effort: 5 min | Risk: Low

- [ ] **Task 1.1.2:** Initialize database on app startup
  - File: `/Users/why/repos/cleaning_desktop/src/main.tsx`
  - Call `initDatabase()` before rendering
  - Handle initialization errors
  - Effort: 15 min | Risk: Low

- [ ] **Task 1.1.3:** Auto-seed database on first run
  - File: `/Users/why/repos/cleaning_desktop/src/db/client.ts`
  - Call `seedDatabase()` after migrations
  - Check if already seeded
  - Effort: 15 min | Risk: Low

- [ ] **Task 1.1.4:** Fix API layer SQLite usage
  - File: `/Users/why/repos/cleaning_desktop/src/lib/api.ts`
  - Verify all queries use correct SQLite plugin syntax
  - Test CRUD operations
  - Effort: 1 hour | Risk: Medium

- [ ] **Task 1.1.5:** Test database connection
  - Create simple test component
  - Query chores table
  - Log results
  - Effort: 30 min | Risk: Low

#### 1.2 Data Display (1-2 hours)
- [ ] **Task 1.2.1:** Display chores on Tasks page
  - File: `/Users/why/repos/cleaning_desktop/src/pages/TasksPage.tsx`
  - Use `useChores()` hook
  - Show loading/error states
  - Effort: 30 min | Risk: Low

- [ ] **Task 1.2.2:** Display today's tasks on Dashboard
  - File: `/Users/why/repos/cleaning_desktop/src/pages/DashboardPage.tsx`
  - Use `useChoresForDate(new Date())`
  - Show empty state if no tasks
  - Effort: 30 min | Risk: Low

- [ ] **Task 1.2.3:** Show basic stats on Dashboard
  - Total tasks, completed tasks, points
  - Simple calculations from data
  - Effort: 30 min | Risk: Low

#### 1.3 Task Completion (2-3 hours)
- [ ] **Task 1.3.1:** Implement basic task completion
  - File: `/Users/why/repos/cleaning_desktop/src/components/tasks/TaskCard.tsx`
  - Checkbox triggers completion
  - Use `useCompleteChore()` mutation
  - Effort: 45 min | Risk: Low

- [ ] **Task 1.3.2:** Update schedule state after completion
  - File: `/Users/why/repos/cleaning_desktop/src/lib/api.ts`
  - Fix `scheduleStateApi.updateAfterCompletion()`
  - Update last_completed_at
  - Increment total_completions
  - Effort: 1 hour | Risk: Medium

- [ ] **Task 1.3.3:** Update points on dashboard
  - Points should increment after completion
  - Use optimistic updates
  - Effort: 30 min | Risk: Low

- [ ] **Task 1.3.4:** Show completion feedback
  - Toast notification or inline feedback
  - Checkmark animation
  - Effort: 30 min | Risk: Low

**Phase 1 Completion Criteria:**
- [x] App launches without errors
- [x] Database initialized with sample data
- [x] Tasks visible on dashboard and tasks page
- [x] Can complete a task
- [x] Points update after completion
- [x] Immediate UI feedback

---

### Phase 2: Enhanced Functionality (1-2 days)

**Goal:** Full task management and scheduling

#### 2.1 Task Management (2-3 hours)
- [ ] **Task 2.1.1:** Create new tasks
  - Use existing TaskForm component
  - Hook up to API
  - Validation
  - Effort: 1 hour | Risk: Low

- [ ] **Task 2.1.2:** Edit existing tasks
  - Load task data into form
  - Update via API
  - Optimistic updates
  - Effort: 45 min | Risk: Low

- [ ] **Task 2.1.3:** Delete tasks with confirmation
  - Use DeleteConfirmation component
  - Soft delete
  - Remove from UI
  - Effort: 30 min | Risk: Low

- [ ] **Task 2.1.4:** Archive/unarchive tasks
  - Toggle archived state
  - Filter out archived tasks
  - Effort: 30 min | Risk: Low

#### 2.2 Scheduling (3-4 hours)
- [ ] **Task 2.2.1:** Calculate next due date (Fixed schedules)
  - File: `/Users/why/repos/cleaning_desktop/src/lib/task-utils.ts`
  - Implement `calculateNextDueDate()` for daily/weekly
  - Handle recurrence patterns
  - Effort: 1.5 hours | Risk: Medium

- [ ] **Task 2.2.2:** Calculate next due date (Adaptive schedules)
  - Interval-based (every N days)
  - From completion vs from due date
  - Effort: 1 hour | Risk: Medium

- [ ] **Task 2.2.3:** Update next_due_date in schedule_states
  - After completion
  - On task update
  - Effort: 45 min | Risk: Low

- [ ] **Task 2.2.4:** Filter tasks by date
  - Show only tasks due on selected date
  - Calendar integration
  - Effort: 45 min | Risk: Low

#### 2.3 Completion Enhancements (2 hours)
- [ ] **Task 2.3.1:** Completion modal with details
  - Quality rating (1-5 stars)
  - Time spent
  - Notes
  - Effort: 1 hour | Risk: Low

- [ ] **Task 2.3.2:** Calculate and store quality averages
  - Update schedule_state.average_quality
  - Show in task details
  - Effort: 30 min | Risk: Low

- [ ] **Task 2.3.3:** Celebration animation
  - Points float animation
  - Confetti effect
  - Effort: 30 min | Risk: Low

#### 2.4 Streak Tracking (2 hours)
- [ ] **Task 2.4.1:** Implement streak calculation logic
  - File: `/Users/why/repos/cleaning_desktop/src/lib/api.ts`
  - Fix `calculateStreak()` function
  - Handle consecutive completions
  - Effort: 1 hour | Risk: Medium

- [ ] **Task 2.4.2:** Update current_streak and longest_streak
  - After each completion
  - Display on task cards
  - Effort: 30 min | Risk: Low

- [ ] **Task 2.4.3:** Streak milestone celebrations
  - 3-day, 7-day, 30-day milestones
  - Special animations
  - Effort: 30 min | Risk: Low

**Phase 2 Completion Criteria:**
- [x] Can create/edit/delete tasks
- [x] Schedules calculate next due dates correctly
- [x] Tasks filter by date on calendar
- [x] Completion modal with quality rating
- [x] Streaks calculate and display
- [x] Celebration animations work

---

### Phase 3: Analytics & Insights (1-2 days)

**Goal:** Visualize progress and patterns

#### 3.1 Progress Tracking (2-3 hours)
- [ ] **Task 3.1.1:** Calculate daily progress snapshots
  - File: `/Users/why/repos/cleaning_desktop/src/lib/api.ts`
  - Fix `progressApi.calculate()`
  - Run daily or on-demand
  - Effort: 1 hour | Risk: Low

- [ ] **Task 3.1.2:** Weekly progress aggregation
  - Sum daily snapshots
  - Calculate averages
  - Effort: 1 hour | Risk: Low

- [ ] **Task 3.1.3:** Monthly progress aggregation
  - Sum weekly data
  - Identify trends
  - Effort: 1 hour | Risk: Low

#### 3.2 Analytics Charts (3-4 hours)
- [ ] **Task 3.2.1:** Completion rate line chart
  - Show completions over time
  - Use existing CompletionLineChart component
  - Hook up to real data
  - Effort: 1 hour | Risk: Low

- [ ] **Task 3.2.2:** Points earned bar chart
  - Weekly bars showing points
  - Use existing WeeklyBarChart component
  - Effort: 1 hour | Risk: Low

- [ ] **Task 3.2.3:** Category breakdown pie chart
  - Show points by category
  - Color-coded
  - Effort: 1 hour | Risk: Low

- [ ] **Task 3.2.4:** Heatmap calendar
  - Monthly view with color intensity
  - Use existing MonthlyHeatmap component
  - Effort: 1 hour | Risk: Medium

#### 3.3 Insights (2 hours)
- [ ] **Task 3.3.1:** Activity feed
  - Recent completions
  - Recent task creations
  - Effort: 1 hour | Risk: Low

- [ ] **Task 3.3.2:** Quick stats
  - Today's completion rate
  - Week's total points
  - Current active streaks
  - Effort: 30 min | Risk: Low

- [ ] **Task 3.3.3:** Best streak display
  - Show longest streak ever
  - By task and overall
  - Effort: 30 min | Risk: Low

**Phase 3 Completion Criteria:**
- [x] Progress snapshots generate automatically
- [x] All charts display real data
- [x] Activity feed shows recent activity
- [x] Quick stats accurate
- [x] Insights are actionable

---

### Phase 4: Polish & Optimization (1 day)

**Goal:** Production-ready experience

#### 4.1 User Experience (2-3 hours)
- [ ] **Task 4.1.1:** Loading states everywhere
  - Skeletons for lists
  - Spinners for actions
  - Effort: 1 hour | Risk: Low

- [ ] **Task 4.1.2:** Error handling and recovery
  - Error boundaries
  - Retry mechanisms
  - User-friendly messages
  - Effort: 1 hour | Risk: Low

- [ ] **Task 4.1.3:** Toast notifications
  - Success/error feedback
  - Undo functionality
  - Effort: 1 hour | Risk: Low

#### 4.2 Settings & Customization (2 hours)
- [ ] **Task 4.2.1:** Settings page functionality
  - Update daily/weekly goals
  - Change tracking mode
  - Theme settings
  - Effort: 1 hour | Risk: Low

- [ ] **Task 4.2.2:** Category management
  - Add/edit/delete categories
  - Color customization
  - Effort: 1 hour | Risk: Low

#### 4.3 Performance (2 hours)
- [ ] **Task 4.3.1:** Database indexing
  - Already created in migrations
  - Verify performance
  - Effort: 30 min | Risk: Low

- [ ] **Task 4.3.2:** Query optimization
  - Reduce redundant queries
  - Use React Query caching effectively
  - Effort: 1 hour | Risk: Low

- [ ] **Task 4.3.3:** Lazy loading for large lists
  - Virtualize task lists if > 100 items
  - Effort: 30 min | Risk: Low

#### 4.4 Edge Cases (1-2 hours)
- [ ] **Task 4.4.1:** Empty states
  - No tasks, no completions, no data
  - Helpful onboarding
  - Effort: 30 min | Risk: Low

- [ ] **Task 4.4.2:** Data validation
  - Prevent invalid dates
  - Validate point values
  - Sanitize inputs
  - Effort: 30 min | Risk: Low

- [ ] **Task 4.4.3:** Timezone handling
  - Consistent date handling
  - Respect user's timezone
  - Effort: 30 min | Risk: Medium

**Phase 4 Completion Criteria:**
- [x] No missing loading/error states
- [x] Settings fully functional
- [x] Performance meets targets (<100ms interactions)
- [x] All edge cases handled gracefully
- [x] Production-ready

---

## 6. Recommended Implementation Order

### Top 10 Tasks (Start Here)

These tasks provide maximum value with minimal dependencies:

1. **Add QueryProvider** (5 min)
   - File: `/Users/why/repos/cleaning_desktop/src/main.tsx`
   - Wrap app with QueryProvider
   - **Why:** Required for all data fetching

2. **Initialize Database** (15 min)
   - File: `/Users/why/repos/cleaning_desktop/src/main.tsx`
   - Call `initDatabase()` before render
   - **Why:** Nothing works without database

3. **Auto-Seed Database** (15 min)
   - File: `/Users/why/repos/cleaning_desktop/src/db/client.ts`
   - Call `seedDatabase()` on first run
   - **Why:** User sees something immediately

4. **Fix API Layer** (1 hour)
   - File: `/Users/why/repos/cleaning_desktop/src/lib/api.ts`
   - Test all CRUD operations
   - **Why:** Foundation for all features

5. **Display Tasks** (30 min)
   - File: `/Users/why/repos/cleaning_desktop/src/pages/TasksPage.tsx`
   - Use `useChores()` hook
   - **Why:** Proof the database works

6. **Basic Task Completion** (45 min)
   - File: `/Users/why/repos/cleaning_desktop/src/components/tasks/TaskCard.tsx`
   - Checkbox → create completion
   - **Why:** Core user action

7. **Update Schedule State** (1 hour)
   - File: `/Users/why/repos/cleaning_desktop/src/lib/api.ts`
   - Fix `updateAfterCompletion()`
   - **Why:** Required for scheduling

8. **Calculate Next Due Date** (1.5 hours)
   - File: `/Users/why/repos/cleaning_desktop/src/lib/task-utils.ts`
   - Implement date calculation logic
   - **Why:** Makes scheduling work

9. **Display Today's Tasks** (30 min)
   - File: `/Users/why/repos/cleaning_desktop/src/pages/DashboardPage.tsx`
   - Filter by today's date
   - **Why:** Daily use case

10. **Completion Modal** (1 hour)
    - File: `/Users/why/repos/cleaning_desktop/src/components/tasks/CompletionModal.tsx`
    - Quality rating + notes
    - **Why:** Enhanced user engagement

**Total Time: ~6.5 hours for usable app**

---

## 7. Parallel Work Assignments

### Team Structure (Multiple Agents)

#### Agent A: Database & API (Backend Focus)
- **Sprint 1:** Tasks 1-4 (Database initialization, API layer)
- **Sprint 2:** Tasks 7-8 (Schedule state, due date calculations)
- **Sprint 3:** Progress snapshots, analytics data

**Skills:** SQL, database design, backend logic

#### Agent B: Components & UI (Frontend Focus)
- **Sprint 1:** Tasks 5-6 (Display tasks, basic completion)
- **Sprint 2:** Task 9-10 (Dashboard, completion modal)
- **Sprint 3:** Charts, visualizations, animations

**Skills:** React, TypeScript, UI/UX

#### Agent C: Features & Integration (Full Stack)
- **Sprint 1:** Testing database + UI integration
- **Sprint 2:** Task management (create/edit/delete)
- **Sprint 3:** Settings, categories, polish

**Skills:** Full stack, QA, integration

### Can Work in Parallel

**Week 1:**
- Agent A: Database setup (Tasks 1-4)
- Agent B: UI components polish (prepare for data)
- Agent C: Test planning, documentation

**Week 2:**
- Agent A: Schedule logic (Tasks 7-8)
- Agent B: Task display + completion (Tasks 5-6, 9-10)
- Agent C: Integration testing

**Week 3:**
- Agent A: Progress snapshots
- Agent B: Charts and analytics
- Agent C: Task management CRUD

**Week 4:**
- All: Polish, testing, bug fixes

---

## 8. Risk Mitigation

### High-Risk Items

1. **Schedule Date Calculations**
   - **Risk:** Complex logic with edge cases (timezones, DST, leap years)
   - **Mitigation:** Use `date-fns` library, extensive unit tests
   - **Fallback:** Simple "days since last completion" initially

2. **SQLite Plugin Integration**
   - **Risk:** Tauri plugin API may differ from documentation
   - **Mitigation:** Test thoroughly, check Tauri Discord for issues
   - **Fallback:** Use localStorage for MVP if plugin fails

3. **Database Migrations**
   - **Risk:** Breaking changes to schema in production
   - **Mitigation:** Version migrations, backup data before updates
   - **Fallback:** Export/import feature for data recovery

4. **Streak Calculation Edge Cases**
   - **Risk:** Incorrect streak counts due to timezone issues
   - **Mitigation:** Store all dates in UTC, calculate in user timezone
   - **Fallback:** Simple "completions in last N days" metric

### Medium-Risk Items

1. **Performance with Large Data Sets**
   - **Risk:** Slow queries with 1000+ tasks/completions
   - **Mitigation:** Database indexes, pagination, virtual scrolling
   - **Monitor:** Query times in DevTools

2. **React Query Cache Invalidation**
   - **Risk:** Stale data shown to user
   - **Mitigation:** Proper invalidation after mutations
   - **Monitor:** User reports of stale data

3. **Cross-Platform Compatibility**
   - **Risk:** Database issues on Windows/Linux
   - **Mitigation:** Test on all platforms early
   - **Monitor:** Platform-specific bug reports

---

## 9. Success Metrics

### Phase 1 (MVP)
- [ ] App launches in < 2 seconds
- [ ] Can complete 10 tasks without errors
- [ ] Points update correctly 100% of time
- [ ] No critical bugs in 1-hour testing session

### Phase 2 (Enhanced)
- [ ] Can manage 50+ tasks smoothly
- [ ] Schedule calculations accurate (verified manually)
- [ ] Streaks track correctly for 7-day test period
- [ ] Task CRUD operations < 200ms each

### Phase 3 (Analytics)
- [ ] Charts render < 500ms
- [ ] 30 days of historical data visualized
- [ ] Progress snapshots accurate within 1%
- [ ] Insights actionable (user feedback)

### Phase 4 (Polish)
- [ ] Zero uncaught errors in production
- [ ] All user interactions have feedback
- [ ] Settings persist correctly
- [ ] App feels "fast" (subjective, but important)

---

## 10. Implementation Strategy Recommendations

### Strategy: Incremental Delivery

**Week 1: Foundation (Phase 1)**
- Focus on database and basic data flow
- Goal: User can see and complete tasks
- Daily deploys to test builds
- User feedback on core flow

**Week 2: Features (Phase 2)**
- Task management and scheduling
- Goal: Full CRUD, schedules work
- Focus on data integrity
- Testing edge cases

**Week 3: Insights (Phase 3)**
- Analytics and visualizations
- Goal: User sees value from data
- Real historical data needed
- Chart performance testing

**Week 4: Polish (Phase 4)**
- UX refinements
- Goal: Production-ready
- Bug fixing sprint
- Documentation updates

### Development Principles

1. **Test Early, Test Often**
   - Manual testing after each task
   - Database integrity checks
   - Cross-platform testing

2. **User Feedback Loop**
   - Deploy test builds daily
   - Collect feedback on core flows
   - Prioritize based on user pain points

3. **Data Integrity First**
   - Never lose user data
   - Validate all inputs
   - Backup mechanisms

4. **Performance Budgets**
   - < 100ms for UI interactions
   - < 500ms for data queries
   - < 2s for app startup

5. **Graceful Degradation**
   - App works with empty database
   - Features degrade gracefully
   - Helpful error messages

---

## 11. Quick Reference: File Locations

### Critical Files to Modify

**Phase 1 (MVP):**
- `/Users/why/repos/cleaning_desktop/src/main.tsx` - Add QueryProvider, initDatabase
- `/Users/why/repos/cleaning_desktop/src/db/client.ts` - Auto-seed logic
- `/Users/why/repos/cleaning_desktop/src/lib/api.ts` - Fix CRUD operations
- `/Users/why/repos/cleaning_desktop/src/pages/TasksPage.tsx` - Display tasks
- `/Users/why/repos/cleaning_desktop/src/pages/DashboardPage.tsx` - Today's tasks
- `/Users/why/repos/cleaning_desktop/src/components/tasks/TaskCard.tsx` - Completion

**Phase 2 (Enhanced):**
- `/Users/why/repos/cleaning_desktop/src/lib/task-utils.ts` - Date calculations
- `/Users/why/repos/cleaning_desktop/src/components/tasks/TaskForm.tsx` - Create/edit
- `/Users/why/repos/cleaning_desktop/src/components/tasks/CompletionModal.tsx` - Quality rating

**Phase 3 (Analytics):**
- `/Users/why/repos/cleaning_desktop/src/lib/statistics.ts` - Progress calculations
- `/Users/why/repos/cleaning_desktop/src/components/dashboard/` - All chart components

**Phase 4 (Polish):**
- `/Users/why/repos/cleaning_desktop/src/pages/SettingsPage.tsx` - Settings functionality
- `/Users/why/repos/cleaning_desktop/src/components/` - Error handling, loading states

---

## 12. Next Steps

### Immediate Actions (Next 30 Minutes)

1. **Read this plan** and confirm understanding
2. **Choose a strategy:**
   - Solo developer: Follow Phase 1 → Phase 2 → Phase 3 → Phase 4
   - Multiple agents: Assign sprints per section 7
3. **Set up testing:**
   - Create test chore manually
   - Verify database connection
4. **Start with Task 1.1.1** (Add QueryProvider)

### First Day Goals

- [ ] Complete Phase 1.1 (Foundation) - 2-3 hours
- [ ] Complete Phase 1.2 (Data Display) - 1-2 hours
- [ ] Start Phase 1.3 (Task Completion) - 1 hour
- [ ] Test end-to-end: Create task → Complete task → See points

### First Week Goals

- [ ] Phase 1 complete (MVP functional)
- [ ] Phase 2 at 50% (Task management working)
- [ ] User can manage their actual cleaning habits
- [ ] 5+ hours of dogfooding the app

---

## Summary

### Current State
- **UI:** 100% complete and polished
- **Backend:** 20% complete (stubs only)
- **Integration:** 0% complete (no data flow)
- **Functionality:** 5% (can navigate, can't do anything)

### Target State (After Phase 1)
- **UI:** 100% complete
- **Backend:** 60% complete (CRUD + basic scheduling)
- **Integration:** 80% complete (data flows)
- **Functionality:** 60% (can complete core user journey)

### Estimated Timeline
- **Phase 1 (MVP):** 1-2 days (6-8 hours)
- **Phase 2 (Enhanced):** 1-2 days (8-10 hours)
- **Phase 3 (Analytics):** 1-2 days (7-9 hours)
- **Phase 4 (Polish):** 1 day (5-7 hours)
- **Total:** 4-7 days (26-34 hours)

### Key Success Factors
1. **Fix database initialization first** - Nothing works without this
2. **Test each feature immediately** - Don't accumulate bugs
3. **Focus on user value** - Features users will actually use
4. **Iterate quickly** - Small commits, frequent testing
5. **Don't over-engineer** - Ship MVP, then enhance

---

**The app is ~94% built, but 0% functional. The roadmap above will make it 100% functional in a strategic, incremental way.**

**Start with the Top 10 Tasks. Everything else builds on those foundations.**
