# Tasks Page Redesign: Pure Task Management Interface

**Design Document**
**Date:** 2025-10-06
**Status:** Design Proposal

---

## Executive Summary

The current Tasks page conflates two distinct user goals:
1. **Task completion** (belongs on Calendar/Dashboard)
2. **Task management** (editing, organizing, maintaining the task library)

This redesign transforms the Tasks page into a **pure task management interface** - a dedicated space for creating, editing, organizing, and maintaining the task library without completion actions or performance metrics.

---

## Current State Analysis

### Current Implementation Problems

**File:** `/Users/why/repos/cleaning_desktop/src/pages/TasksPage.tsx`

```tsx
<TaskList tasks={chores} showStats={true} />
```

**Current TaskList includes:**
- ✅ Completion checkboxes (lines 72-77 in TaskCard.tsx)
- ✅ TaskStats component showing completion metrics (TaskStats.tsx)
- ✅ Points earned display
- ✅ Streak information
- ✅ Completion rates

### Current Layout ASCII Mockup

```
┌────────────────────────────────────────────────────────────────────┐
│  Tasks                                                              │
│  Manage your cleaning chores and routines                          │
├────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────────┐  ┌─────────────┐  ┌──────────────┐         │
│  │ Completed        │  │ Points      │  │ Active       │  ...     │
│  │ 3/8              │  │ 45/120      │  │ Streaks 2    │         │
│  │ 38% completion   │  │ Points      │  │ Tasks w/     │         │
│  └──────────────────┘  └─────────────┘  └──────────────┘         │
│                                                                     │
│  [Search tasks...]                           [Filter] [Sort] [New] │
│                                                                     │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │ [✓] Vacuum living room                          20 pts  ⋮  │   │
│  │     Every Monday, Wednesday                                 │   │
│  │     🔥 3 day streak  📅 Due today                          │   │
│  └────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │ [ ] Clean bathroom                              25 pts  ⋮  │   │
│  │     Every 3 days (adaptive)                                │   │
│  │     📅 Due tomorrow                                        │   │
│  └────────────────────────────────────────────────────────────┘   │
│                                                                     │
└────────────────────────────────────────────────────────────────────┘

PROBLEMS:
- Stats cards show completion metrics (belongs on Dashboard)
- Checkboxes invite completion action (belongs on Calendar)
- Mixed signals: "Is this for completing or managing?"
- Completion state visible but not the focus
```

---

## Proposed Design

### New Layout ASCII Mockup

```
┌────────────────────────────────────────────────────────────────────────┐
│  Task Library                                          [+ New Task]    │
│  Create and manage your cleaning task collection                      │
├────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────────────────────────────────────────┐                      │
│  │ 🔍 Search tasks by name, category...        │ [Filter ▼] [Sort ▼] │
│  └─────────────────────────────────────────────────────────────────────┘
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐  │
│  │  📊 8 Active Tasks  •  3 Archived  •  4 Categories              │  │
│  └─────────────────────────────────────────────────────────────────┘  │
│                                                                         │
│  ACTIVE TASKS                                                          │
│  ────────────────────────────────────────────────────────────────────  │
│                                                                         │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │ Vacuum Living Room                                            ⋮  │ │
│  │ ──────────────────────────────────────────────────────────────   │ │
│  │ 20 points  •  🔁 Every Monday, Wednesday  •  📁 Floors           │ │
│  │ Last completed: Oct 5  •  Completion rate: 92%                   │ │
│  │                                                                   │ │
│  │ [Edit Task]  [View History]  [Archive]                           │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                         │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │ Clean Bathroom                                                 ⋮  │ │
│  │ ──────────────────────────────────────────────────────────────   │ │
│  │ 25 points  •  🔁 Every 3 days (adaptive)  •  📁 Bathroom         │ │
│  │ Last completed: Oct 4  •  Next due: Oct 7  •  Completion: 88%   │ │
│  │                                                                   │ │
│  │ [Edit Task]  [View History]  [Archive]                           │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                         │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │ Dust Shelves                                                   ⋮  │ │
│  │ ──────────────────────────────────────────────────────────────   │ │
│  │ 15 points  •  🔁 No schedule (bonus task)  •  📁 Living Room     │ │
│  │ Last completed: Sep 30  •  Completed 4 times this month          │ │
│  │                                                                   │ │
│  │ [Edit Task]  [View History]  [Archive]                           │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                         │
│  [Show Archived Tasks]                                                 │
│                                                                         │
└────────────────────────────────────────────────────────────────────────┘

IMPROVEMENTS:
✓ Title changed to "Task Library" - clearer purpose
✓ No completion checkboxes - removed completion temptation
✓ No stats cards about today's performance
✓ Focus on task properties and maintenance
✓ "Edit Task" is primary action
✓ Historical completion data for context only
✓ Archive functionality for task lifecycle management
```

### Compact Card View Alternative

```
┌────────────────────────────────────────────────────────────────────────┐
│  View: [● List]  [○ Compact]  [○ Grid]                                │
├────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────────────────────┐  ┌─────────────────────────┐            │
│  │ Vacuum Living Room      │  │ Clean Bathroom          │            │
│  │ ─────────────────────   │  │ ─────────────────────   │            │
│  │ 20 pts • Every M,W      │  │ 25 pts • Every 3 days   │            │
│  │ 📁 Floors               │  │ 📁 Bathroom             │            │
│  │ [Edit] [Archive]        │  │ [Edit] [Archive]        │            │
│  └─────────────────────────┘  └─────────────────────────┘            │
│                                                                         │
│  ┌─────────────────────────┐  ┌─────────────────────────┐            │
│  │ Dust Shelves            │  │ Mop Kitchen             │            │
│  │ ─────────────────────   │  │ ─────────────────────   │            │
│  │ 15 pts • Bonus task     │  │ 20 pts • Weekly         │            │
│  │ 📁 Living Room          │  │ 📁 Kitchen              │            │
│  │ [Edit] [Archive]        │  │ [Edit] [Archive]        │            │
│  └─────────────────────────┘  └─────────────────────────┘            │
│                                                                         │
└────────────────────────────────────────────────────────────────────────┘
```

---

## Detailed Component Specifications

### 1. Page Header

**Purpose:** Establish the page purpose and provide primary creation action

**Structure:**
```
┌────────────────────────────────────────────────────────────┐
│  Task Library                              [+ New Task]    │
│  Create and manage your cleaning task collection           │
└────────────────────────────────────────────────────────────┘
```

**Design Details:**
- **Title:** "Task Library" (not "Tasks")
  - Clearly communicates this is a reference/management space
  - Mental model: Library = browse, organize, maintain
- **Subtitle:** Brief, action-oriented description
- **Primary CTA:** "+ New Task" button (prominent, primary color)
  - Fixed position in header (always accessible)
  - Opens task creation modal

**Typography:**
- Title: Semibold 24px, -0.02em tracking
- Subtitle: Regular 14px, muted color
- Button: Semibold 14px

**Spacing:**
- Header padding: 24px vertical, 32px horizontal
- Title-to-subtitle gap: 4px
- Subtitle-to-content gap: 24px

---

### 2. Search & Filter Toolbar

**Purpose:** Enable efficient task discovery and organization

**Layout:**
```
┌───────────────────────────────────────────────────────────────┐
│ 🔍 [Search tasks by name, category...]  [Filter ▼] [Sort ▼] │
└───────────────────────────────────────────────────────────────┘
```

**Components:**

#### A. Search Bar (Primary)
- **Full-width on mobile, max 400px on desktop**
- **Placeholder:** "Search by name, description, or category..."
- **Search icon:** Leading position (left side)
- **Clear button:** Appears when text entered
- **Real-time filtering:** No submit button needed
- **Keyboard:** Focus on "/" key press

**Search Behavior:**
- Searches: task name, description, category, tags
- Case-insensitive
- Highlights matches in results
- Shows "No results" state with clear filters option

#### B. Filter Dropdown
- **Trigger:** "Filter" button with count badge when active
- **Badge:** Shows number of active filters (e.g., "Filter ⓶")

**Filter Options:**
```
┌─────────────────────────┐
│ Filter Tasks            │
├─────────────────────────┤
│ Category                │
│ ○ All Categories        │
│ ○ Kitchen               │
│ ○ Bathroom              │
│ ○ Floors                │
│ ○ Living Room           │
│                         │
├─────────────────────────┤
│ Schedule Type           │
│ ○ All Types             │
│ ○ Fixed Schedule        │
│ ○ Adaptive              │
│ ○ Hybrid/Flexible       │
│ ○ Point-only (none)     │
│                         │
├─────────────────────────┤
│ Difficulty              │
│ ○ All                   │
│ ○ Low (<15 pts)         │
│ ○ Medium (15-30 pts)    │
│ ○ High (>30 pts)        │
│                         │
├─────────────────────────┤
│ Status                  │
│ ☑ Active                │
│ ☐ Archived              │
│                         │
├─────────────────────────┤
│ [Clear All Filters]     │
└─────────────────────────┘
```

#### C. Sort Dropdown
- **Trigger:** "Sort" button
- **Shows current sort:** "Sort: Name ↑"

**Sort Options:**
```
┌─────────────────────────┐
│ Sort By                 │
├─────────────────────────┤
│ ● Name (A-Z)            │
│ ○ Name (Z-A)            │
│ ○ Points (High-Low)     │
│ ○ Points (Low-High)     │
│ ○ Created (Newest)      │
│ ○ Created (Oldest)      │
│ ○ Category              │
│ ○ Last Completed        │
│ ○ Completion Rate       │
└─────────────────────────┘
```

---

### 3. Quick Stats Bar

**Purpose:** Provide library overview without completion metrics

**Design:**
```
┌──────────────────────────────────────────────────────────────┐
│ 📊 8 Active Tasks  •  3 Archived  •  4 Categories            │
└──────────────────────────────────────────────────────────────┘
```

**Content:**
- **Active task count** (primary metric)
- **Archived task count** (with link to view)
- **Category count** (library organization indicator)
- **Optional:** Most used category, avg completion rate

**Styling:**
- Subtle background (gray-50)
- Small text (12px)
- Icons for visual scanning
- Clickable segments for quick filters

**Behavior:**
- Click "3 Archived" → Show archived tasks
- Click "4 Categories" → Open category filter
- Updates in real-time as tasks added/removed

---

### 4. Task Card (Management-Focused)

**Purpose:** Display task properties for editing and organization

**Full Card Layout:**
```
┌──────────────────────────────────────────────────────────────────┐
│ Vacuum Living Room                                            ⋮  │
│ ──────────────────────────────────────────────────────────────   │
│ Deep clean all carpets and rugs in the living room area         │
│                                                                   │
│ ┌────────────────────────────────────────────────────────────┐  │
│ │ PROPERTIES                                                  │  │
│ │ ────────────────────────────────────────────────────────    │  │
│ │ Points: 20  •  Schedule: Every Mon, Wed  •  Category: Floors│ │
│ │ Duration: ~30 min  •  Difficulty: Medium                    │  │
│ └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ ┌────────────────────────────────────────────────────────────┐  │
│ │ COMPLETION HISTORY (Last 30 days)                           │  │
│ │ ────────────────────────────────────────────────────────    │  │
│ │ Completion Rate: 92% (23/25 scheduled)                      │  │
│ │ Current Streak: 3 completions                               │  │
│ │ Last Completed: Oct 5, 2025 at 2:30pm                       │  │
│ │ Average Time: 28 minutes                                    │  │
│ │                                                              │  │
│ │ ████████████████████████░░                                  │  │
│ │ Oct 1  Oct 5  Oct 10  Oct 15  Oct 20  Oct 25  Oct 30       │  │
│ └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ [Edit Task]  [View Full History]  [Duplicate]  [Archive]        │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

**Information Architecture (Priority Order):**

1. **Task Name** (H3, bold, 16px)
   - Most prominent element
   - Click to expand/collapse details

2. **Description** (Optional, 14px regular)
   - Shows first 2 lines, truncates with "..."
   - Expandable in detail view

3. **Properties Section**
   - **Points Value:** Large, prominent (gamification indicator)
   - **Schedule Type:** Icon + human-readable text
   - **Category:** Colored tag/badge
   - **Duration estimate:** Optional user input
   - **Difficulty:** Derived from points or manual

4. **Completion History** (Collapsed by default)
   - **Purpose:** Context for editing, not performance tracking
   - **Shows:** Completion rate, streak, last completed
   - **Mini timeline:** Visual pattern recognition
   - **No comparison to goals** (that's Dashboard territory)

5. **Action Buttons** (Secondary prominence)
   - **Primary:** "Edit Task" (most common action)
   - **Secondary:** "View Full History", "Duplicate"
   - **Tertiary:** "Archive" (destructive-ish action)

**Visual Design:**

**Color-Coding:**
- **Left border:** 4px colored strip by category or schedule type
  - Fixed schedule: Blue (#2563eb)
  - Adaptive: Green (#059669)
  - Hybrid: Purple (#8b5cf6)
  - Point-only: Amber (#f59e0b)

**Card States:**
- **Default:** White background, subtle shadow
- **Hover:** Slight lift (2px translateY), stronger shadow
- **Expanded:** Taller with smooth height transition
- **Archived:** Muted opacity (60%), dashed border

**Icons:**
- 🔁 Schedule/recurrence
- 📁 Category
- ⏱️ Duration
- 📊 Completion stats
- 🎯 Difficulty

---

### 5. Empty States

**No Tasks Created:**
```
┌────────────────────────────────────────────────────────────┐
│                                                             │
│                    📋                                       │
│                                                             │
│              Your task library is empty                     │
│                                                             │
│  Create your first task to start building your             │
│  cleaning routine                                           │
│                                                             │
│              [+ Create First Task]                          │
│                                                             │
│              [Browse Templates]                             │
│                                                             │
└────────────────────────────────────────────────────────────┘
```

**No Search Results:**
```
┌────────────────────────────────────────────────────────────┐
│                                                             │
│                    🔍                                       │
│                                                             │
│            No tasks match your search                       │
│                                                             │
│  Try different keywords or clear your filters               │
│                                                             │
│              [Clear Filters]                                │
│                                                             │
└────────────────────────────────────────────────────────────┘
```

**All Tasks Archived:**
```
┌────────────────────────────────────────────────────────────┐
│                                                             │
│                    📦                                       │
│                                                             │
│         All your tasks are archived                         │
│                                                             │
│  You have 8 archived tasks. Create new tasks or             │
│  restore archived ones to get started.                      │
│                                                             │
│  [+ Create New Task]  [View Archived Tasks]                │
│                                                             │
└────────────────────────────────────────────────────────────┘
```

---

### 6. Task Creation/Edit Modal

**Purpose:** Comprehensive task property editing

**Modal Layout:**
```
┌────────────────────────────────────────────────────────────────┐
│  Create New Task                                      [×]      │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  BASIC INFORMATION                                             │
│  ────────────────────────────────────────────────────────────  │
│                                                                 │
│  Task Name *                                                   │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ Vacuum living room                                        │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                 │
│  Description (optional)                                        │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ Deep clean all carpets and rugs, move furniture to...    │ │
│  │                                                            │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                 │
│  TASK PROPERTIES                                               │
│  ────────────────────────────────────────────────────────────  │
│                                                                 │
│  Point Value *                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ [20] points                                               │ │
│  │ ━━━━━━━━━━░░░░░░░░░░░░░░░░  (0───25───50───75───100)    │ │
│  └──────────────────────────────────────────────────────────┘ │
│  💡 Suggested: 15-25 points for 30-minute tasks               │
│                                                                 │
│  Category                                                      │
│  [Floors ▼]  [+ New Category]                                 │
│                                                                 │
│  Estimated Duration (optional)                                 │
│  [30] minutes                                                  │
│                                                                 │
│  SCHEDULING                                                    │
│  ────────────────────────────────────────────────────────────  │
│                                                                 │
│  Schedule Type                                                 │
│  ● Fixed Schedule    ○ Adaptive    ○ Hybrid    ○ Point-only  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ FIXED SCHEDULE                                            │ │
│  │                                                            │ │
│  │ Repeat Pattern                                            │ │
│  │ ● Specific Days of Week                                   │ │
│  │   [✓] Mon [✓] Tue [ ] Wed [✓] Thu [ ] Fri [ ] Sat [ ] Sun│ │
│  │                                                            │ │
│  │ ○ Every N Days                                            │ │
│  │   Every [__] days                                         │ │
│  │                                                            │ │
│  │ ○ Weekly Pattern                                          │ │
│  │   Every [1] week(s) on [Monday ▼]                         │ │
│  │                                                            │ │
│  │ Start Date: [Oct 1, 2025]                                 │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ADDITIONAL OPTIONS                                            │
│  ────────────────────────────────────────────────────────────  │
│                                                                 │
│  Display Color                                                 │
│  [●] Blue  [○] Green  [○] Purple  [○] Orange  [○] Custom     │
│                                                                 │
│  Tags (optional)                                               │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ #weekly #high-priority                                    │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                 │
│  Notes                                                         │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ Remember to empty vacuum bag first                        │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                 │
├────────────────────────────────────────────────────────────────┤
│                                    [Cancel]  [Create Task]     │
└────────────────────────────────────────────────────────────────┘
```

**Form Sections:**

1. **Basic Information** (Always visible)
   - Task name (required)
   - Description (optional, multi-line)

2. **Task Properties** (Always visible)
   - Point value (slider + input, required)
   - Category (dropdown + create new)
   - Duration estimate (optional)
   - Context-aware suggestions

3. **Scheduling** (Expandable sections by type)
   - Type selector (radio buttons)
   - Type-specific configuration panels
   - Preview of next occurrences

4. **Additional Options** (Collapsed by default)
   - Display color
   - Tags
   - Notes/instructions

**Validation:**
- Real-time field validation
- Required field indicators (*)
- Helpful error messages
- Prevents duplicate task names

**Keyboard Support:**
- Tab navigation
- Enter to submit
- Escape to cancel
- Auto-focus on name field

---

### 7. Bulk Actions Bar (Advanced)

**Appears when tasks selected:**
```
┌────────────────────────────────────────────────────────────┐
│ ✓ 3 tasks selected                                         │
│ [Edit Category] [Change Points] [Archive] [Delete] [×]    │
└────────────────────────────────────────────────────────────┘
```

**Features:**
- Multi-select with checkbox column
- Bulk category assignment
- Bulk point adjustment
- Bulk archive
- Bulk delete (with confirmation)

---

## User Flows

### Flow 1: Create New Task

```
Start: User lands on Task Library page
  ↓
Clicks: "+ New Task" button
  ↓
Modal: Task creation form opens
  ↓
User: Fills in task details
  - Name: "Wipe kitchen counters"
  - Points: 10
  - Schedule: Every day (fixed)
  - Category: Kitchen
  ↓
Clicks: "Create Task"
  ↓
System: Validates, saves task
  ↓
Success: Modal closes, new task appears in list
  ↓
Optional: Toast notification "Task created successfully"
```

**Time to completion:** ~30-60 seconds
**Clicks:** 2 (open modal, create)
**Key optimization:** Smart defaults reduce required inputs

---

### Flow 2: Edit Existing Task

```
Start: User viewing task list
  ↓
Identifies: Task to edit
  ↓
Method A: Clicks "Edit Task" button on card
Method B: Clicks task name → card expands → clicks "Edit"
Method C: Right-click → context menu → Edit
  ↓
Modal: Task edit form opens with current values
  ↓
User: Modifies desired fields
  - Example: Changes schedule from weekly to every 3 days
  ↓
Clicks: "Save Changes"
  ↓
System: Validates, updates task
  ↓
Success: Modal closes, card updates in-place
  ↓
Optional: Toast "Task updated successfully"
```

**Time to completion:** ~15-30 seconds
**Clicks:** 2 (open edit, save)

---

### Flow 3: Search and Filter Tasks

```
Start: User needs to find specific task(s)
  ↓
Action: Types in search bar OR opens filter dropdown
  ↓
Scenario A: Search
  Types: "bathroom"
  ↓
  Results: Real-time filtering shows matching tasks
  ↓
  Finds: "Clean Bathroom" task

Scenario B: Filter
  Opens: Filter dropdown
  ↓
  Selects: Category = "Kitchen"
  ↓
  Results: List updates to show only kitchen tasks
  ↓
  Optional: Adds secondary filter (Points > 20)

Scenario C: Combine
  Types: "clean"
  ↓
  Adds filter: Schedule Type = "Adaptive"
  ↓
  Results: Shows only adaptive scheduled tasks with "clean" in name

Clear:
  ↓
Clicks: Clear button (X in search OR Clear filters in dropdown)
  ↓
Results: Full list restored
```

**Time to completion:** ~5-15 seconds
**Key optimization:** Real-time results, no submit button needed

---

### Flow 4: Archive Task

```
Start: User wants to pause/remove task without deleting
  ↓
Reason: Seasonal task, no longer needed temporarily
  ↓
Locates: Task in list
  ↓
Clicks: "Archive" button on task card
  ↓
Confirmation: "Archive this task?"
  - Explanation: "Archived tasks won't appear in your calendar
                  but can be restored later."
  - [Cancel] [Archive Task]
  ↓
User: Clicks "Archive Task"
  ↓
System: Moves task to archived state
  ↓
Animation: Card fades out and slides away
  ↓
Success: Task removed from active list
  ↓
Toast: "Task archived. [Undo]"
```

**Time to completion:** ~5 seconds
**Key feature:** Undo option for accidental archives

---

## UI Patterns & Recommendations

### Layout Pattern: **List-First with Optional Grid**

**Rationale:**
- Tasks have varying amounts of metadata (schedule, category, stats)
- List view accommodates varying content lengths gracefully
- Grid view becomes cluttered with uneven card heights
- Mobile: List view is more usable on narrow screens

**Recommendation:** Default to list view, offer compact/grid as alternate

---

### Interaction Pattern: **Inline Expansion vs. Modal**

**For Quick Actions:** Inline expansion
- Viewing completion history
- Seeing full description
- Quick stats

**For Editing:** Modal dialog
- Complex form with multiple sections
- Needs focus without distraction
- Validation and error handling
- Cancel/Save dichotomy

**Recommendation:** Use both patterns contextually

---

### State Management Pattern: **Optimistic Updates**

**User Action → Immediate UI Update → API Call → Success/Rollback**

**Benefits:**
- Feels instant
- Reduces perceived latency
- Better UX for common operations

**Implementation:**
```tsx
// Edit task
const handleEditTask = async (taskId, updates) => {
  // Optimistic: Update UI immediately
  updateTaskInCache(taskId, updates);

  try {
    // Background: Save to server
    await api.updateTask(taskId, updates);
  } catch (error) {
    // Rollback on failure
    revertTaskInCache(taskId);
    showErrorToast("Failed to update task");
  }
};
```

---

### Visual Hierarchy Pattern: **Progressive Disclosure**

**Level 1: Collapsed Card (Default)**
- Task name
- Key properties (points, schedule type, category)
- Primary actions visible

**Level 2: Expanded Card (Click to expand)**
- Full description
- Detailed schedule information
- Completion statistics
- Full action menu

**Level 3: Edit Modal (Dedicated editing)**
- All editable fields
- Advanced options
- Help text and validation

**Rationale:**
- Prevents overwhelming users
- Scales to many tasks (20+)
- Fast scanning for power users
- Details available when needed

---

## Accessibility Specifications

### Keyboard Navigation

**Tab Order:**
1. Search input
2. Filter button
3. Sort button
4. New Task button
5. Task cards (sequential)
6. Action buttons within cards

**Keyboard Shortcuts:**
- **/** (slash): Focus search
- **N**: New task
- **Escape**: Close modal/clear search
- **Enter**: On card → Expand/collapse
- **↑/↓**: Navigate between cards
- **Space**: Select card (for bulk actions)

---

### Screen Reader Support

**ARIA Labels:**
```html
<!-- Task card -->
<article
  role="article"
  aria-label="Task: Vacuum living room, 20 points,
              Scheduled every Monday and Wednesday,
              Category: Floors"
>
  <!-- Card content -->
</article>

<!-- Search -->
<input
  type="search"
  aria-label="Search tasks by name, description, or category"
  aria-describedby="search-hint"
/>

<!-- Filter dropdown -->
<button
  aria-label="Filter tasks, 2 filters active"
  aria-expanded="false"
  aria-haspopup="menu"
>
  Filter ⓶
</button>
```

**Live Regions:**
```html
<!-- Search results -->
<div role="status" aria-live="polite" aria-atomic="true">
  Showing 5 tasks matching "clean"
</div>

<!-- Success messages -->
<div role="alert" aria-live="assertive">
  Task created successfully
</div>
```

---

### Focus Management

**Modal Focus Trap:**
- When modal opens, focus moves to first input
- Tab cycles within modal only
- Escape or close returns focus to trigger button

**Skip Links:**
- "Skip to task list" for quick navigation
- "Skip search/filters" for efficiency

---

### Color Contrast

**WCAG AAA Compliance:**
- Text: 4.5:1 minimum (7:1 target)
- Large text (18px+): 3:1 minimum (4.5:1 target)
- Interactive elements: 3:1 minimum

**Color-Independent Indicators:**
- Schedule type: Icon + text (not just color)
- Status: Icon + label (not just border color)
- Categories: Pattern + color (for colorblind users)

---

## Visual Design Recommendations

### Color System

**Semantic Colors:**
```css
/* Task properties */
--task-fixed: #2563eb;      /* Blue - reliability */
--task-adaptive: #059669;   /* Green - flexibility */
--task-hybrid: #8b5cf6;     /* Purple - combination */
--task-bonus: #f59e0b;      /* Amber - opportunity */

/* UI states */
--ui-border: #e5e7eb;       /* Subtle boundaries */
--ui-hover: #f9fafb;        /* Gentle hover */
--ui-selected: #eff6ff;     /* Selected state */
--ui-focus: #3b82f6;        /* Focus outline */

/* Status */
--status-active: #10b981;   /* Green - ready */
--status-archived: #6b7280; /* Gray - inactive */
--status-warning: #f59e0b;  /* Amber - attention */
```

**Category Colors:**
- Allow user customization
- Provide 12 default colors
- Ensure contrast against white background

---

### Typography Scale

```css
/* Task Library page */
--text-page-title: 24px / 32px / -0.02em / Semibold;
--text-page-subtitle: 14px / 20px / 0 / Regular;

/* Task cards */
--text-task-name: 16px / 24px / 0 / Semibold;
--text-task-description: 14px / 20px / 0 / Regular;
--text-task-meta: 12px / 16px / 0.01em / Medium;
--text-task-stats: 12px / 16px / 0 / Regular;

/* Form labels */
--text-label: 14px / 20px / 0 / Medium;
--text-help: 12px / 16px / 0 / Regular;
```

---

### Spacing System (8px Grid)

```css
/* Component spacing */
--space-card-padding: 16px;
--space-card-gap: 12px;
--space-section-gap: 24px;
--space-page-margin: 32px;

/* Element spacing */
--space-element-xs: 4px;   /* Icon-to-text */
--space-element-sm: 8px;   /* Inline elements */
--space-element-md: 12px;  /* Related groups */
--space-element-lg: 16px;  /* Section padding */
--space-element-xl: 24px;  /* Major sections */
```

---

### Animation Specifications

**Card Hover:**
```css
.task-card {
  transition: transform 150ms ease, box-shadow 150ms ease;
}

.task-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
```

**Card Expand/Collapse:**
```css
.task-card-content {
  transition: max-height 300ms ease-in-out, opacity 200ms ease;
}
```

**List Item Stagger:**
```tsx
const listItemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.05,
      duration: 0.2,
    },
  }),
};
```

**Modal Open:**
```css
@keyframes modal-in {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(-10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.modal {
  animation: modal-in 200ms ease-out;
}
```

---

## Implementation Checklist

### Phase 1: Core Refactoring
- [ ] Create new `TaskLibraryPage.tsx` component
- [ ] Remove `showStats` prop from TasksPage usage
- [ ] Create `TaskCardLibrary` component (no completion checkbox)
- [ ] Update page title to "Task Library"
- [ ] Add library summary stats bar
- [ ] Remove TaskStats component from Tasks page

### Phase 2: Enhanced Search & Filter
- [ ] Implement real-time search
- [ ] Add filter dropdown with all categories
- [ ] Add sort options
- [ ] Create "no results" empty states
- [ ] Add filter count badges

### Phase 3: Card Improvements
- [ ] Redesign card layout (properties-focused)
- [ ] Add collapsible completion history section
- [ ] Add "View History" button
- [ ] Add "Archive" action
- [ ] Add "Duplicate" action

### Phase 4: Bulk Operations
- [ ] Add checkbox column for selection
- [ ] Implement multi-select logic
- [ ] Create bulk actions bar
- [ ] Add bulk edit modal
- [ ] Add bulk archive/delete

### Phase 5: Polish
- [ ] Add keyboard shortcuts
- [ ] Implement optimistic updates
- [ ] Add undo functionality for archives
- [ ] Add loading states
- [ ] Add error states
- [ ] Accessibility audit
- [ ] Mobile responsive testing

---

## Success Metrics

**Measure these to validate the redesign:**

1. **User Intent Clarity**
   - Reduction in accidental task completions from Tasks page
   - Increase in task edits performed
   - User survey: "What is this page for?" (>80% correct answer)

2. **Task Management Efficiency**
   - Time to create new task (target: <60 seconds)
   - Time to find and edit task (target: <30 seconds)
   - Number of tasks created per session (expect increase)

3. **Feature Discovery**
   - Archive feature usage
   - Filter/search feature usage
   - Category organization adoption

4. **Overall Satisfaction**
   - User feedback on clarity of purpose
   - Reduction in "where do I complete tasks?" questions
   - Net Promoter Score for task management experience

---

## Migration Notes

### Backward Compatibility

**Existing TaskList component:**
- Keep existing component for Calendar/Dashboard pages
- Create new `TaskListLibrary` variant for Tasks page
- Shared props interface for consistency

**Data model:**
- No schema changes required
- Archive feature uses existing `archived` field
- All task properties remain the same

### Deployment Strategy

**Option A: Feature Flag**
```tsx
const useNewTasksPage = useFeatureFlag('new-tasks-page');

return useNewTasksPage ? (
  <TaskLibraryPage />
) : (
  <TasksPage />
);
```

**Option B: Direct Replacement**
- More decisive, cleaner
- Better for small user base
- Include user education (tooltip, changelog)

**Recommendation:** Direct replacement with changelog announcement

---

## Related Documentation

- **Current Layout Guide:** `/Users/why/repos/cleaning_desktop/docs/layout-guide.md`
- **Task Schema:** `/Users/why/repos/cleaning_desktop/src/db/schema.ts`
- **Current TaskList:** `/Users/why/repos/cleaning_desktop/src/components/tasks/TaskList.tsx`

---

## Appendix: Alternative Designs Considered

### Alternative A: Side-by-Side List + Detail Panel

```
┌─────────────────────────────────────────────────┐
│ Task Library               [+ New]              │
├───────────────────┬─────────────────────────────┤
│ TASK LIST         │ TASK DETAILS                │
│ ─────────────     │ ─────────────               │
│                   │                             │
│ ☐ Vacuum...       │ Vacuum Living Room          │
│ ☐ Clean Bath...   │ ─────────────────────       │
│ ☐ Dust...         │                             │
│ ☐ Mop...          │ 20 points                   │
│                   │ Every Mon, Wed              │
│                   │ Category: Floors            │
│                   │                             │
│                   │ [Edit] [Archive] [Delete]   │
│                   │                             │
└───────────────────┴─────────────────────────────┘
```

**Pros:**
- Efficient use of screen space
- Details always visible
- Good for desktop

**Cons:**
- Poor mobile experience
- Wasted space when no task selected
- Two-click to edit (select, then edit button)

**Verdict:** Rejected (mobile-first priority)

---

### Alternative B: Table View

```
┌─────────────────────────────────────────────────────────┐
│ Task Library                            [+ New]         │
├─────────────────────────────────────────────────────────┤
│ Name          Points  Schedule    Category    Actions   │
│ ───────────────────────────────────────────────────────  │
│ Vacuum...     20      Mon, Wed    Floors      ⋮         │
│ Clean Bath... 25      Every 3 d.  Bathroom    ⋮         │
│ Dust...       15      None        Living Rm.  ⋮         │
└─────────────────────────────────────────────────────────┘
```

**Pros:**
- Compact, high information density
- Easy to scan
- Good for sorting/comparing

**Cons:**
- Limited space for descriptions
- Feels administrative, not engaging
- Poor mobile experience
- No room for completion stats

**Verdict:** Rejected (too utilitarian, mobile issues)

---

## Changelog

**v1.0** (2025-10-06)
- Initial design document
- Complete redesign from completion-focused to management-focused
- Comprehensive component specifications
- User flow definitions
- Accessibility requirements
- Implementation checklist

---

**Next Steps:**
1. Review with stakeholders
2. Create high-fidelity mockups (Figma)
3. User testing with 3-5 participants
4. Iterate based on feedback
5. Begin Phase 1 implementation
