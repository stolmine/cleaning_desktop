# Cleaning Habit Tracker - UX Architecture & Layout Guide

## Executive Summary
This guide defines the user experience architecture for a flexible cleaning habit tracking system that supports three modes: Point-based, Schedule-based, and Hybrid tracking.

---

## 1. INFORMATION ARCHITECTURE

### Primary Views Hierarchy

```
Main Application
├── Calendar View (PRIMARY INTERFACE)
│   ├── Day View
│   ├── Week View
│   └── Month View
├── Progress Dashboard
│   ├── Streak Analytics
│   ├── Point Accumulation (if enabled)
│   └── Completion Metrics
├── Chore Library
│   ├── Active Chores
│   └── Archived Chores
└── Settings / Configuration
    ├── System Mode Selection
    ├── Chore Configuration
    └── Display Preferences
```

---

## 2. CORE MENTAL MODELS

### Three Tracking Paradigms

**POINT MODE**
- Mental Model: "Gamified achievement system"
- User thinks: "I need to earn X points today"
- Calendar shows: Available chores with point values, daily point totals
- Flexibility: High (choose any chore any day)

**SCHEDULE MODE**
- Mental Model: "Task management / commitment tracking"
- User thinks: "What am I supposed to do today?"
- Calendar shows: Scheduled tasks, completion status
- Flexibility: Low (specific tasks on specific days)

**HYBRID MODE**
- Mental Model: "Required tasks + bonus opportunities"
- User thinks: "Must complete scheduled items, can add more for points"
- Calendar shows: Scheduled tasks (highlighted) + available bonus tasks
- Flexibility: Medium (scheduled baseline + optional extras)

---

## 3. CALENDAR VIEW - PRIMARY INTERFACE

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  🗓️  OCTOBER 2025                    [Day|Week|Month]  ⚙️  📊  │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  MODE: ◉ Hybrid Mode               Today: 45/60 pts  ✓ 3/5      │
│  ────────────────────────────                                    │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    WEEK VIEW                              │   │
│  │                                                           │   │
│  │  MON 6    TUE 7    WED 8    THU 9    FRI 10   SAT 11    │   │
│  │  ─────    ─────    ─────    ─────    ─────    ─────     │   │
│  │  [■■■]    [■■□]    [■□□]    [□□□]    [□□□]    [□□□]    │   │
│  │  65/60    40/60    15/60     0/60     0/60     0/60     │   │
│  │                                                           │   │
│  │  SCHEDULED (must do):                                    │   │
│  │  ✓ Vacuum living room         20pts                      │   │
│  │  ✓ Wipe counters               10pts                     │   │
│  │  ⬡ Clean bathroom              25pts                     │   │
│  │                                                           │   │
│  │  BONUS (optional):                                       │   │
│  │  ⬡ Organize closet             15pts                     │   │
│  │  ⬡ Dust shelves                10pts                     │   │
│  │  ⬡ Mop kitchen                 20pts                     │   │
│  │                                                           │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  QUICK ADD                                    [+ Chore]  │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### Visual Language for Different Modes

**MODE INDICATOR (Top Bar)**
```
POINT MODE:
┌────────────────────────────────────────┐
│ MODE: ● Point Tracking                 │
│ ━━━━━━━━━━━━━━━━━                     │
│ Today: 45/60 pts                       │
└────────────────────────────────────────┘

SCHEDULE MODE:
┌────────────────────────────────────────┐
│ MODE: ◆ Schedule Tracking              │
│ ━━━━━━━━━━━━━━━━━                     │
│ Today: ✓ 3/5 tasks                     │
└────────────────────────────────────────┘

HYBRID MODE:
┌────────────────────────────────────────┐
│ MODE: ◈ Hybrid Tracking                │
│ ━━━━━━━━━━━━━━━━━                     │
│ Today: 45/60 pts  ✓ 3/5 required       │
└────────────────────────────────────────┘
```

### Task Visualization System

**Visual Hierarchy for Tasks:**

```
SCHEDULED TASK (High Priority):
┌─────────────────────────────────────┐
│ ■ Clean bathroom          25pts     │
│   Due today • Every Monday          │
└─────────────────────────────────────┘

COMPLETED SCHEDULED:
┌─────────────────────────────────────┐
│ ✓ Vacuum living room      20pts     │
│   Completed 2:30pm                  │
└─────────────────────────────────────┘

BONUS/OPTIONAL TASK:
┌─────────────────────────────────────┐
│ ⬡ Organize closet         15pts     │
│   Available anytime                 │
└─────────────────────────────────────┘

OVERDUE SCHEDULED:
┌─────────────────────────────────────┐
│ ⚠ Mop kitchen             20pts     │
│   Overdue by 2 days                 │
└─────────────────────────────────────┘
```

### Color Coding Strategy

**Functional Color System:**
- **Scheduled Required**: Deep blue (#2563eb) - conveys reliability, commitment
- **Scheduled Overdue**: Warm red (#dc2626) - urgency without alarm
- **Bonus/Optional**: Soft purple (#8b5cf6) - opportunity, extra credit
- **Completed**: Forest green (#059669) - achievement, growth
- **Background layers**: Subtle grays for depth without noise

**Mode-Specific Accent:**
- Point Mode: Gold/amber accent (#f59e0b)
- Schedule Mode: Blue accent (#2563eb)
- Hybrid Mode: Gradient blue→purple accent

---

## 4. DAY / WEEK / MONTH VIEW PATTERNS

### Day View (Detailed)
```
┌──────────────────────────────────────────────────────────┐
│  THURSDAY, OCTOBER 9                        ⚙️  📊  ≡    │
├──────────────────────────────────────────────────────────┤
│                                                            │
│  Progress: 45/60 points    Required: ✓ 2/3              │
│  ████████████████░░░░  75%                               │
│                                                            │
│  ┌────────────────────────────────────────────────────┐ │
│  │ MUST DO TODAY                                       │ │
│  │                                                     │ │
│  │ ✓ Vacuum living room                      20pts    │ │
│  │   └─ Completed at 10:30am                          │ │
│  │                                                     │ │
│  │ ✓ Wipe counters                           10pts    │ │
│  │   └─ Completed at 11:45am                          │ │
│  │                                                     │ │
│  │ ⬡ Clean bathroom                          25pts    │ │
│  │   └─ Every Monday • Last done Oct 2                │ │
│  │   └─ [Mark Complete]                               │ │
│  └────────────────────────────────────────────────────┘ │
│                                                            │
│  ┌────────────────────────────────────────────────────┐ │
│  │ BONUS OPPORTUNITIES                                 │ │
│  │                                                     │ │
│  │ ⬡ Organize closet                         15pts    │ │
│  │ ⬡ Dust shelves                            10pts    │ │
│  │ ⬡ Mop kitchen                             20pts    │ │
│  │ ⬡ Clean windows                           15pts    │ │
│  └────────────────────────────────────────────────────┘ │
│                                                            │
│  [+ Add Custom Task]                                      │
└──────────────────────────────────────────────────────────┘
```

### Week View (Scanning)
```
┌──────────────────────────────────────────────────────────┐
│  WEEK OF OCTOBER 6-12                       ⚙️  📊  ≡    │
├──────────────────────────────────────────────────────────┤
│                                                            │
│  MON 6     TUE 7     WED 8     THU 9     FRI 10   SAT 11 │
│  ──────────────────────────────────────────────────────  │
│                                                            │
│  65/60     40/60     15/60      0/60      0/60     0/60  │
│  ████▓     ███░░     ██░░░      ░░░░      ░░░░     ░░░░  │
│  ✓ 4/3     ✓ 2/3     ✓ 1/3      □ 0/3     □ 0/2     □ 0/1│
│                                                            │
│  [Select day for details]                                 │
│                                                            │
│  ┌────────────────────────────────────────────────────┐ │
│  │ WEEK SUMMARY                                        │ │
│  │                                                     │ │
│  │ Total Points: 120/300                              │ │
│  │ Required Tasks: 7/15 completed                     │ │
│  │ Bonus Tasks: 3 completed (+25pts)                  │ │
│  │                                                     │ │
│  │ 🔥 3-day streak                                     │ │
│  └────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

### Month View (Overview)
```
┌──────────────────────────────────────────────────────────┐
│  OCTOBER 2025                               ⚙️  📊  ≡    │
├──────────────────────────────────────────────────────────┤
│                                                            │
│  SUN    MON    TUE    WED    THU    FRI    SAT           │
│  ──────────────────────────────────────────────────────  │
│          1      2      3      4      5      6            │
│         ✓60   ✓45    ✓70    ✓55    ✓60    ✓65           │
│                                                            │
│   7      8      9      10     11     12     13           │
│  ✓40    ✓15    □ 0    □ 0    □ 0    □ 0    □ 0          │
│                                                            │
│  14     15     16     17     18     19     20            │
│  □ 0    □ 0    □ 0    □ 0    □ 0    □ 0    □ 0          │
│                                                            │
│  [Dots indicate completion • Gradient for point levels]  │
│                                                            │
│  Month Total: 410/1800 pts    Required: 15/60            │
│  Best Streak: 6 days (Oct 1-6)                           │
└──────────────────────────────────────────────────────────┘
```

---

## 5. PROGRESS DASHBOARD

### Layout Design
```
┌──────────────────────────────────────────────────────────┐
│  PROGRESS OVERVIEW                          ⚙️  📊  ≡    │
├──────────────────────────────────────────────────────────┤
│                                                            │
│  ┌──────────────────┐  ┌──────────────────┐             │
│  │ CURRENT STREAK   │  │ BEST STREAK      │             │
│  │                  │  │                  │             │
│  │      3           │  │      6           │             │
│  │     days         │  │     days         │             │
│  │                  │  │  (Oct 1-6)       │             │
│  └──────────────────┘  └──────────────────┘             │
│                                                            │
│  ┌────────────────────────────────────────────────────┐ │
│  │ POINTS OVER TIME                                    │ │
│  │                                                     │ │
│  │  80 │                  ●                            │ │
│  │  60 │        ●    ●    │    ●                       │ │
│  │  40 │   ●    │    │    │    │                       │ │
│  │  20 │   │    │    │    │    │                       │ │
│  │   0 └─────────────────────────────                 │ │
│  │      M   T   W   T   F   S   S                      │ │
│  │                                                     │ │
│  │  Daily Target: 60 pts  ─ ─ ─ ─ ─ ─ ─              │ │
│  └────────────────────────────────────────────────────┘ │
│                                                            │
│  ┌────────────────────────────────────────────────────┐ │
│  │ TOP CHORES (This Month)                             │ │
│  │                                                     │ │
│  │ Vacuum living room      ████████░░  12 times       │ │
│  │ Wipe counters           ███████░░░  11 times       │ │
│  │ Clean bathroom          ████░░░░░░   6 times       │ │
│  │ Mop kitchen             ███░░░░░░░   5 times       │ │
│  └────────────────────────────────────────────────────┘ │
│                                                            │
│  ┌────────────────────────────────────────────────────┐ │
│  │ COMPLETION RATE                                     │ │
│  │                                                     │ │
│  │ Required Tasks:  ███████████████░░  78% (23/30)    │ │
│  │ Bonus Tasks:     █████░░░░░░░░░░░  33% (5/15)     │ │
│  └────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

---

## 6. CHORE LIBRARY

### Active Chores View
```
┌──────────────────────────────────────────────────────────┐
│  CHORE LIBRARY                              ⚙️  📊  ≡    │
├──────────────────────────────────────────────────────────┤
│                                                            │
│  [Search chores...]                         [+ New Chore] │
│                                                            │
│  Filter: [All] [Scheduled] [Point-Only] [High Value]     │
│  Sort by: [Name] [Points] [Frequency] [Last Done]        │
│                                                            │
│  ┌────────────────────────────────────────────────────┐ │
│  │ ■ Vacuum living room                      20 pts   │ │
│  │   Schedule: Every Monday, Wednesday                │ │
│  │   Last completed: Oct 6, 2025                      │ │
│  │   Completion rate: 85% (17/20 this month)          │ │
│  │   [Edit] [Archive] [Complete Now]                  │ │
│  └────────────────────────────────────────────────────┘ │
│                                                            │
│  ┌────────────────────────────────────────────────────┐ │
│  │ ⬡ Organize closet                         15 pts   │ │
│  │   Schedule: None (bonus task)                      │ │
│  │   Last completed: Sep 28, 2025                     │ │
│  │   Times done: 3 this month                         │ │
│  │   [Edit] [Archive] [Complete Now]                  │ │
│  └────────────────────────────────────────────────────┘ │
│                                                            │
│  ┌────────────────────────────────────────────────────┐ │
│  │ ■ Clean bathroom                          25 pts   │ │
│  │   Schedule: Every 3 days (adaptive)                │ │
│  │   Next due: Oct 9, 2025                            │ │
│  │   Completion rate: 92% (11/12 this month)          │ │
│  │   [Edit] [Archive] [Complete Now]                  │ │
│  └────────────────────────────────────────────────────┘ │
│                                                            │
│  Showing 3 of 12 active chores                            │
└──────────────────────────────────────────────────────────┘
```

---

## 7. SETTINGS / CONFIGURATION

### System Mode Selection
```
┌──────────────────────────────────────────────────────────┐
│  SETTINGS                                   ⚙️  📊  ≡    │
├──────────────────────────────────────────────────────────┤
│                                                            │
│  TRACKING MODE                                            │
│  ──────────────────────────────────────────────────────  │
│                                                            │
│  ○ Point Mode                                             │
│    Track cleaning through point accumulation              │
│    • Focus on daily/weekly point goals                    │
│    • Complete any chore, any time                         │
│    • Gamified progress system                             │
│                                                            │
│  ○ Schedule Mode                                          │
│    Track specific chores on specific days                 │
│    • Follow a structured routine                          │
│    • See what's due each day                              │
│    • Simple task completion tracking                      │
│                                                            │
│  ● Hybrid Mode (RECOMMENDED)                              │
│    Combine scheduled chores with bonus opportunities      │
│    • Required tasks appear on scheduled days              │
│    • Earn bonus points with additional chores             │
│    • Flexible yet structured                              │
│                                                            │
│  ┌────────────────────────────────────────────────────┐ │
│  │ POINT SETTINGS (Active in current mode)             │ │
│  │                                                     │ │
│  │ Daily Point Goal:  [60] points                      │ │
│  │ Weekly Point Goal: [360] points                     │ │
│  │                                                     │ │
│  │ ☑ Show point values on tasks                        │ │
│  │ ☑ Show progress bars                                │ │
│  │ ☑ Enable streak tracking                            │ │
│  └────────────────────────────────────────────────────┘ │
│                                                            │
│  ┌────────────────────────────────────────────────────┐ │
│  │ SCHEDULE SETTINGS (Active in current mode)          │ │
│  │                                                     │ │
│  │ Week Start Day: [Monday ▼]                          │ │
│  │                                                     │ │
│  │ ☑ Show overdue tasks prominently                    │ │
│  │ ☑ Allow completing tasks early                      │ │
│  │ ☐ Send reminders for scheduled tasks                │ │
│  └────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

### Chore Configuration Interface
```
┌──────────────────────────────────────────────────────────┐
│  EDIT CHORE: Vacuum living room             [Save] [×]   │
├──────────────────────────────────────────────────────────┤
│                                                            │
│  BASIC INFORMATION                                        │
│  ──────────────────────────────────────────────────────  │
│                                                            │
│  Chore Name:                                              │
│  ┌────────────────────────────────────────────────────┐ │
│  │ Vacuum living room                                  │ │
│  └────────────────────────────────────────────────────┘ │
│                                                            │
│  Point Value:  [20] points                                │
│  ━━━━━━━━━━━░░░░░░░░░░░░░░░░░░░░                        │
│  0          25          50          75         100        │
│                                                            │
│  Category: [Floors ▼]                                     │
│                                                            │
│  SCHEDULING                                               │
│  ──────────────────────────────────────────────────────  │
│                                                            │
│  Schedule Type:                                           │
│  ● Fixed Schedule     ○ Adaptive Schedule   ○ No Schedule │
│                                                            │
│  ┌────────────────────────────────────────────────────┐ │
│  │ FIXED SCHEDULE OPTIONS                              │ │
│  │                                                     │ │
│  │ Repeat Pattern:                                     │ │
│  │ ● Specific Days                                     │ │
│  │   ☑ Mon  ☐ Tue  ☑ Wed  ☐ Thu  ☑ Fri  ☐ Sat  ☐ Sun │ │
│  │                                                     │ │
│  │ ○ Every N Days                                      │ │
│  │   Every [__] days                                   │ │
│  │                                                     │ │
│  │ ○ Weekly on specific day                            │ │
│  │   Every [__] weeks on [Monday ▼]                    │ │
│  │                                                     │ │
│  │ Start Date: [Oct 1, 2025]                           │ │
│  └────────────────────────────────────────────────────┘ │
│                                                            │
│  DISPLAY OPTIONS                                          │
│  ──────────────────────────────────────────────────────  │
│                                                            │
│  Icon: [🧹] (optional)                                    │
│  Color: [● Blue] [○ Green] [○ Purple] [○ Orange]          │
│                                                            │
│  Notes:                                                   │
│  ┌────────────────────────────────────────────────────┐ │
│  │ Focus on high-traffic areas. Move furniture.        │ │
│  └────────────────────────────────────────────────────┘ │
│                                                            │
│  [Delete Chore]                                           │
└──────────────────────────────────────────────────────────┘
```

### Adaptive Schedule Configuration
```
┌────────────────────────────────────────────────────┐
│ ADAPTIVE SCHEDULE OPTIONS                          │
│                                                    │
│ Repeat Pattern:                                    │
│ ● Every N Days (from last completion)              │
│   Every [3] days                                   │
│   Last done: Oct 6 → Next due: Oct 9               │
│                                                    │
│ ○ Weekly (any day, just once per week)             │
│   Must complete once per week                      │
│   Week resets on: [Monday ▼]                       │
│                                                    │
│ ○ Flexible (before max interval)                   │
│   Complete within [7] days of last time            │
│   Recommended every [3] days                       │
│                                                    │
│ Grace Period: [1] day                              │
│ (Task becomes overdue after this period)           │
└────────────────────────────────────────────────────┘
```

---

## 8. NAVIGATION & USER FLOW

### Primary Navigation Pattern
```
┌──────────────────────────────────────────────────────────┐
│  [Calendar]  [Progress]  [Chores]  [Settings]    [User]  │
│  ─────────                                                │
└──────────────────────────────────────────────────────────┘

States:
- Calendar: Default landing view (80% of user time)
- Progress: Analytics and motivation
- Chores: Library management (batch editing)
- Settings: Configuration (infrequent access)
```

### Quick Actions (Context-Aware)
```
FLOATING ACTION BUTTON (Bottom Right):

On Calendar View:
┌───────────────────┐
│ + Quick Actions   │
├───────────────────┤
│ ✓ Complete Task   │
│ + Add Chore       │
│ 📅 Jump to Date   │
└───────────────────┘

On Chore Library:
┌───────────────────┐
│ + New Chore       │
└───────────────────┘
```

### Mode Switching Flow
```
USER WANTS TO CHANGE MODE:

Settings → Tracking Mode → Select New Mode
                            ↓
                    [Confirmation Dialog]
                            ↓
        "Switch to [Mode]? Your data will remain,
         but the calendar view will change."
                            ↓
                    [Keep Current] [Switch]
                            ↓
            Calendar view updates immediately
            Mode indicator changes
            Task display adapts
```

---

## 9. INTERACTION PATTERNS

### Task Completion Interaction

**Quick Complete (Single Click/Tap):**
```
Incomplete: ⬡ Clean bathroom [25pts]
            ↓ (click)
Completed:  ✓ Clean bathroom [25pts]
            └─ Completed just now

Auto-updates:
- Point total increments
- Progress bar fills
- Streak continues (if applicable)
- Next occurrence calculates (adaptive schedules)
```

**Detailed Complete (Long Press / Right Click):**
```
┌────────────────────────────────────┐
│ Complete: Clean bathroom            │
├────────────────────────────────────┤
│                                    │
│ Completion Time:                   │
│ ● Now    ○ Custom: [HH:MM]         │
│                                    │
│ Quality Rating (optional):         │
│ ★★★★★                              │
│                                    │
│ Notes:                             │
│ ┌────────────────────────────────┐│
│ │                                ││
│ └────────────────────────────────┘│
│                                    │
│ [Cancel]              [Complete]   │
└────────────────────────────────────┘
```

### Task Card Interactions

```
HOVER STATE (Desktop):
┌─────────────────────────────────────┐
│ ⬡ Clean bathroom          25pts     │
│   Every 3 days • Due today          │
│   ─────────────────────────────     │
│   [✓ Complete] [Edit] [Reschedule]  │
└─────────────────────────────────────┘

MOBILE SWIPE GESTURES:
  Swipe Right → Complete
  Swipe Left → Edit
  Long Press → Menu (Complete, Edit, Reschedule, Delete)
```

### Progressive Disclosure

**Collapsed State (Default):**
```
┌─────────────────────────────────────┐
│ ✓ Vacuum living room      20pts     │
│   Completed 2:30pm                  │
└─────────────────────────────────────┘
```

**Expanded State (Click to expand):**
```
┌─────────────────────────────────────┐
│ ✓ Vacuum living room      20pts     │
│   Completed 2:30pm                  │
│   ───────────────────────────────   │
│   Schedule: Every Mon, Wed, Fri     │
│   Last 5: ✓ ✓ ✓ ✗ ✓                │
│   Streak: 3 consecutive             │
│   Category: Floors                  │
│   ───────────────────────────────   │
│   [View History] [Edit Chore]       │
└─────────────────────────────────────┘
```

---

## 10. PREVENTING USER CONFUSION

### Mode Clarity Strategies

**1. Persistent Visual Indicators**
```
Top bar always shows:
- Mode name with distinct icon
- Mode-specific color accent
- Relevant metrics for current mode

This creates a constant "where am I" reference point.
```

**2. Contextual Help Text**
```
FIRST TIME IN EACH MODE:

Point Mode:
┌────────────────────────────────────────────────────────┐
│ 💡 Point Mode Active                            [Got it]│
│ Complete any chore to earn points toward your daily    │
│ goal. All chores are available every day!              │
└────────────────────────────────────────────────────────┘

Schedule Mode:
┌────────────────────────────────────────────────────────┐
│ 💡 Schedule Mode Active                         [Got it]│
│ Focus on chores scheduled for today. Only scheduled    │
│ tasks appear in your daily view.                       │
└────────────────────────────────────────────────────────┘

Hybrid Mode:
┌────────────────────────────────────────────────────────┐
│ 💡 Hybrid Mode Active                           [Got it]│
│ Complete scheduled tasks first (marked with ■), then   │
│ earn bonus points with optional chores (marked with ⬡).│
└────────────────────────────────────────────────────────┘
```

**3. Visual Separation in Hybrid Mode**
```
Clear sections prevent confusion:

┌────────────────────────────────────┐
│ SCHEDULED (must complete)           │ ← Blue background
│ ■ Task 1                            │
│ ■ Task 2                            │
└────────────────────────────────────┘

┌────────────────────────────────────┐
│ BONUS (optional)                    │ ← Purple background
│ ⬡ Task 3                            │
│ ⬡ Task 4                            │
└────────────────────────────────────┘
```

**4. Mode-Specific Empty States**
```
Point Mode (no points earned today):
┌────────────────────────────────────┐
│      No points earned yet          │
│                                    │
│   Complete any chore below to      │
│   start building your streak!      │
│                                    │
│   Daily goal: 60 points            │
└────────────────────────────────────┘

Schedule Mode (no scheduled tasks):
┌────────────────────────────────────┐
│    No tasks scheduled today        │
│                                    │
│   Enjoy your free day, or add      │
│   chores to your library to        │
│   build a cleaning schedule.       │
└────────────────────────────────────┘
```

### Adaptive Schedule Clarity

**Visual Explanation of "Next Due" Calculation:**
```
When viewing an adaptive scheduled task:

┌─────────────────────────────────────┐
│ ■ Clean bathroom          25pts     │
│   Every 3 days (adaptive)           │
│   ───────────────────────────────   │
│   Last done: Oct 6                  │
│   Next due: Oct 9                   │
│                                     │
│   Timeline:                         │
│   Oct 6 ──3 days──> Oct 9           │
│     ✓               ⬡ (today)       │
│                                     │
│   If completed today, next due      │
│   will be Oct 12                    │
└─────────────────────────────────────┘
```

---

## 11. RESPONSIVE DESIGN CONSIDERATIONS

### Desktop (Primary Interface)
```
Layout: Sidebar navigation + main content area
Interactions: Hover states, drag-and-drop, keyboard shortcuts
Density: Higher information density, multi-column layouts
```

### Mobile (Obsidian Mobile)
```
Layout: Bottom tab navigation, single column
Interactions: Swipe gestures, long press menus, haptic feedback
Density: Focus on today's tasks, progressive disclosure
Priority: Quick task completion over configuration
```

### Tablet
```
Layout: Adaptive hybrid (sidebar on landscape, tabs on portrait)
Interactions: Combined touch + hover patterns
Density: Medium (between mobile and desktop)
```

---

## 12. ACCESSIBILITY CONSIDERATIONS

### Color Independence
- Never rely on color alone for meaning
- Use icons + color + text labels
- Support high contrast mode
- Provide colorblind-safe palette option

### Keyboard Navigation
```
Tab order:
1. Mode indicator (info)
2. Date navigation
3. Task list (up/down arrows)
4. Task actions (enter to complete, e to edit)
5. Quick actions (+ to add)

Shortcuts:
- Ctrl/Cmd + T: Today
- Ctrl/Cmd + →: Next day
- Ctrl/Cmd + ←: Previous day
- Space: Complete focused task
- N: New chore
- /: Search chores
```

### Screen Reader Support
```
Example ARIA labels:

<div role="button"
     aria-label="Complete Clean bathroom, 25 points, scheduled for today">
  ⬡ Clean bathroom [25pts]
</div>

<div role="status"
     aria-live="polite"
     aria-label="45 out of 60 points earned today">
  Today: 45/60 pts
</div>
```

---

## 13. OBSIDIAN PLUGIN SPECIFIC CONSIDERATIONS

### Integration with Obsidian Paradigms

**File-Based Storage:**
```
Structure:
cleaning-tracker/
├── config.json (mode, settings)
├── chores/
│   ├── vacuum-living-room.md
│   ├── clean-bathroom.md
│   └── ...
└── logs/
    ├── 2025-10/
    │   ├── 2025-10-06.md
    │   ├── 2025-10-07.md
    │   └── ...
    └── ...

Each completion logged in daily note format,
compatible with Obsidian's daily notes system.
```

**Sidebar Integration:**
```
┌──────────────────────────────────────┐
│ File Explorer                        │
│ Search                               │
│ ─────────────────────────────────    │
│ 🧹 Cleaning Tracker              ◂   │ ← Collapsible
│   Today: 45/60 pts                   │
│   ⬡ 1 task remaining                 │
│   ─────────────────────────────      │
│   [Open Full View]                   │
└──────────────────────────────────────┘
```

**Command Palette Integration:**
```
Obsidian Command Palette (Ctrl/Cmd + P):

> Cleaning: Complete task
> Cleaning: Add new chore
> Cleaning: View today's tasks
> Cleaning: Switch to Point Mode
> Cleaning: Switch to Schedule Mode
> Cleaning: Switch to Hybrid Mode
> Cleaning: Open progress dashboard
```

**Daily Notes Integration:**
```
Automatically append to daily note:

## Cleaning Log

- ✓ 10:30 - Vacuum living room (20pts)
- ✓ 11:45 - Wipe counters (10pts)
- ✓ 14:30 - Clean bathroom (25pts)

**Total: 55 points**
**Streak: 3 days** 🔥
```

### Plugin UI Pattern
```
Main View (Leaf):
- Full calendar/dashboard interface
- Opened via ribbon icon or command

Sidebar Widget (Collapsed):
- Quick today summary
- One-click task completion
- Minimal space usage

Status Bar Item:
┌──────────────────────────────────────┐
│ ... | 🧹 45/60 pts | 3-day streak 🔥 │
└──────────────────────────────────────┘
```

---

## 14. VISUAL DESIGN SYSTEM

### Typography Hierarchy

```
H1 - Mode/View Title:
  Font: System UI Bold, 24px, -0.02em tracking
  Usage: "OCTOBER 2025", "PROGRESS OVERVIEW"

H2 - Section Headers:
  Font: System UI Semibold, 18px, -0.01em tracking
  Usage: "SCHEDULED (must do)", "BONUS (optional)"

H3 - Task Names:
  Font: System UI Regular, 16px
  Usage: "Vacuum living room", "Clean bathroom"

Body - Details:
  Font: System UI Regular, 14px
  Usage: "Every 3 days", "Last done Oct 6"

Caption - Metadata:
  Font: System UI Regular, 12px, 0.01em tracking
  Usage: "Completed 2:30pm", "85% completion rate"

Monospace - Points:
  Font: SF Mono / Consolas, 14px
  Usage: Point values, technical data
```

### Spacing System (8pt Grid)
```
xs:  4px   (tight grouping)
s:   8px   (related elements)
m:   16px  (section padding)
l:   24px  (major sections)
xl:  32px  (page margins)
xxl: 48px  (view separation)
```

### Component States

**Task Card States:**
```
Default (Pending):
  Border: 2px solid #e5e7eb
  Background: #ffffff
  Shadow: 0 1px 2px rgba(0,0,0,0.05)

Hover (Interactive):
  Border: 2px solid #3b82f6
  Background: #f9fafb
  Shadow: 0 4px 6px rgba(0,0,0,0.1)
  Transform: translateY(-2px)
  Transition: all 150ms ease

Active (Clicking):
  Transform: scale(0.98)
  Shadow: 0 1px 2px rgba(0,0,0,0.05)

Completed:
  Border: 2px solid #059669
  Background: #f0fdf4
  Opacity: 0.8
  Text decoration: none (no strikethrough - keep readable)

Overdue:
  Border: 2px solid #dc2626
  Background: #fef2f2
  Glow: 0 0 0 3px rgba(220, 38, 38, 0.1)
```

**Button Hierarchy:**
```
Primary Action (Complete, Save):
  Background: #2563eb
  Color: #ffffff
  Padding: 8px 16px
  Border radius: 6px
  Font: Semibold 14px

Secondary Action (Edit, Cancel):
  Background: transparent
  Color: #4b5563
  Border: 1px solid #d1d5db
  Padding: 8px 16px

Tertiary Action (Delete, Archive):
  Background: transparent
  Color: #6b7280
  Padding: 8px 12px
  Hover: Background #f3f4f6
```

### Animation & Transitions

```
Micro-interactions:
- Task completion: Scale + checkmark animation (300ms)
- Point increment: Number count-up animation (500ms)
- Progress bar fill: Smooth transition (400ms ease-out)
- Mode switch: Fade transition (200ms)

Page transitions:
- View changes: Slide + fade (250ms)
- Modal open: Scale from 0.95 to 1.0 + fade (200ms)

Loading states:
- Skeleton screens (no spinners)
- Shimmer effect for loading content
- Optimistic UI updates (instant feedback)
```

---

## 15. ONBOARDING FLOW

### First Launch Experience

```
STEP 1: Welcome
┌────────────────────────────────────────────────────────┐
│                                                          │
│               Welcome to Cleaning Tracker!              │
│                                                          │
│     Build sustainable cleaning habits with flexible     │
│          tracking that works for your lifestyle         │
│                                                          │
│                    [Get Started]                        │
└────────────────────────────────────────────────────────┘

STEP 2: Choose Your Style
┌────────────────────────────────────────────────────────┐
│           How do you want to track cleaning?           │
│                                                          │
│  ┌──────────────────┐  ┌──────────────────┐           │
│  │   📊 Points       │  │   📅 Schedule     │           │
│  │                  │  │                  │           │
│  │  Earn points by  │  │  Follow a set    │           │
│  │  completing any  │  │  routine with    │           │
│  │  chore, anytime  │  │  specific tasks  │           │
│  │                  │  │                  │           │
│  │  [Select]        │  │  [Select]        │           │
│  └──────────────────┘  └──────────────────┘           │
│                                                          │
│  ┌────────────────────────────────────────┐            │
│  │   ⚖️ Hybrid (Recommended)               │            │
│  │                                         │            │
│  │  Scheduled tasks + bonus opportunities  │            │
│  │  Best of both worlds                    │            │
│  │                                         │            │
│  │  [Select]                               │            │
│  └────────────────────────────────────────┘            │
└────────────────────────────────────────────────────────┘

STEP 3: Add Your First Chores
┌────────────────────────────────────────────────────────┐
│              Let's add some chores to track             │
│                                                          │
│  We've suggested common ones, or add your own:         │
│                                                          │
│  ☑ Vacuum floors (20 pts, Mon/Wed/Fri)                 │
│  ☑ Clean bathroom (25 pts, Weekly)                     │
│  ☑ Wipe kitchen counters (10 pts, Daily)               │
│  ☑ Take out trash (10 pts, Every 2 days)               │
│  ☐ Dust furniture (15 pts)                             │
│  ☐ Mop floors (20 pts)                                 │
│                                                          │
│  [+ Add Custom Chore]                                   │
│                                                          │
│  [Skip for Now]                        [Continue]       │
└────────────────────────────────────────────────────────┘

STEP 4: Set Your Goals (Point/Hybrid Mode Only)
┌────────────────────────────────────────────────────────┐
│              What's your daily point goal?              │
│                                                          │
│  Based on your selected chores, we suggest:            │
│                                                          │
│           Daily Goal: [60] points                       │
│           ━━━━━━━━━━░░░░░░░░░░                         │
│           0        50       100      150               │
│                                                          │
│  This means completing about 3-4 chores per day        │
│                                                          │
│  You can always adjust this later in settings          │
│                                                          │
│  [Back]                               [Start Tracking] │
└────────────────────────────────────────────────────────┘

STEP 5: Quick Tutorial
┌────────────────────────────────────────────────────────┐
│                     You're all set!                     │
│                                                          │
│  Quick tips:                                            │
│  • Tap a task to mark it complete                       │
│  • Track your streak in the Progress tab                │
│  • Add new chores anytime from the Chores tab           │
│  • Change modes in Settings if your needs change        │
│                                                          │
│  [Show Me Around]                  [Start Cleaning!]    │
└────────────────────────────────────────────────────────┘
```

---

## 16. EDGE CASES & ERROR HANDLING

### Handling Incomplete Data

```
NO CHORES DEFINED:
┌────────────────────────────────────────────────────────┐
│  No chores in your library yet                          │
│                                                          │
│  [+ Add Your First Chore]                               │
│  [Browse Templates]                                     │
└────────────────────────────────────────────────────────┘

NO SCHEDULED TASKS (Schedule Mode):
┌────────────────────────────────────────────────────────┐
│  Nothing scheduled for today                            │
│                                                          │
│  Want to add a schedule? Edit chores in your library    │
│  or switch to Point Mode for flexible tracking          │
│                                                          │
│  [Edit Chores]  [Change Mode]                           │
└────────────────────────────────────────────────────────┘

POINT GOAL NOT SET (Point Mode):
┌────────────────────────────────────────────────────────┐
│  ⚠️ No daily point goal set                             │
│                                                          │
│  Set a goal to track your progress                      │
│                                                          │
│  Suggested based on your chores: 60 points              │
│                                                          │
│  [Set Goal: 60]  [Custom Goal]  [Skip]                  │
└────────────────────────────────────────────────────────┘
```

### Handling Conflicts

```
COMPLETED TASK AGAIN SAME DAY:
┌────────────────────────────────────────────────────────┐
│  You already completed "Vacuum living room" today       │
│                                                          │
│  [Mark as completed again anyway]                       │
│  [Cancel]                                               │
└────────────────────────────────────────────────────────┘

COMPLETING FUTURE SCHEDULED TASK EARLY:
┌────────────────────────────────────────────────────────┐
│  This task isn't scheduled until Oct 12                 │
│                                                          │
│  Complete it now?                                       │
│  • It will be marked done for Oct 12                    │
│  • Next occurrence: Oct 15                              │
│                                                          │
│  [Complete Now]  [Cancel]                               │
└────────────────────────────────────────────────────────┘

CHANGING MODE WITH INCOMPLETE SCHEDULED TASKS:
┌────────────────────────────────────────────────────────┐
│  You have 3 incomplete scheduled tasks                  │
│                                                          │
│  Switching to Point Mode will make these optional       │
│  instead of required. Continue?                         │
│                                                          │
│  [Keep Schedule Mode]  [Switch Anyway]                  │
└────────────────────────────────────────────────────────┘
```

### Data Persistence

```
SYNC STATUS (Obsidian Plugin):
┌────────────────────────────────────────────────────────┐
│  Status: ● Synced        Last sync: 2 minutes ago      │
└────────────────────────────────────────────────────────┘

UNSAVED CHANGES:
┌────────────────────────────────────────────────────────┐
│  You have unsaved changes to "Clean bathroom"           │
│                                                          │
│  [Discard]  [Save]                                      │
└────────────────────────────────────────────────────────┘

OFFLINE MODE (Desktop App):
┌────────────────────────────────────────────────────────┐
│  ⚠️ Working offline - changes saved locally             │
└────────────────────────────────────────────────────────┘
```

---

## 17. ADVANCED FEATURES (FUTURE CONSIDERATIONS)

### Streaks & Achievements
```
┌────────────────────────────────────────────────────────┐
│  🔥 3-DAY STREAK                                        │
│                                                          │
│  Keep it going! Next milestone: 7 days                 │
│                                                          │
│  Achievements:                                          │
│  ✓ First Week (7 days)                                 │
│  ✓ Point Collector (100 points)                        │
│  ○ Consistency King (30 days) - 73% complete           │
│  ○ Deep Clean (500 points in one week)                 │
└────────────────────────────────────────────────────────┘
```

### Smart Suggestions
```
AI-POWERED RECOMMENDATIONS:

"You haven't vacuumed in 5 days (usually every 3).
Want to add it to today's tasks?"

"You've earned 45/60 points. Here are 15-point tasks
to hit your goal: Organize closet, Dust shelves"

"Your bathroom cleaning streak is strong! Consider
reducing frequency to every 4 days instead of 3"
```

### Recurring Task Chains
```
CHORE SEQUENCES:

"Deep Kitchen Clean" (60 points total):
1. Clear counters (5 pts)
2. Clean stovetop (15 pts)
3. Wipe cabinets (15 pts)
4. Mop floor (20 pts)
5. Take out trash (5 pts)

Progress: ✓✓✓○○  (3/5 complete, 35/60 pts)
```

### Collaborative Tracking (Household Mode)
```
┌────────────────────────────────────────────────────────┐
│  HOUSEHOLD PROGRESS                                     │
│                                                          │
│  This Week:                                             │
│  Alex:    ████████░░  180/200 pts                       │
│  Jordan:  ██████░░░░  120/200 pts                       │
│  Total:   ███████░░░  300/400 pts                       │
│                                                          │
│  Unclaimed Tasks:                                       │
│  ⬡ Clean bathroom (25 pts)                              │
│  ⬡ Vacuum upstairs (20 pts)                             │
│                                                          │
│  [Claim a Task]                                         │
└────────────────────────────────────────────────────────┘
```

---

## 18. SUMMARY: KEY UX PRINCIPLES

### 1. Mode Clarity is Paramount
- Always visible mode indicator
- Color-coded accent for current mode
- Contextual help on first use
- Mode-specific empty states

### 2. Progressive Disclosure
- Show essential info first
- Expand for details on demand
- Don't overwhelm with all features at once
- Power users can access advanced features when needed

### 3. Consistent Mental Models
- Point Mode = Freedom/Choice/Game
- Schedule Mode = Structure/Routine/Commitment
- Hybrid Mode = Balance/Flexibility

### 4. Immediate Feedback
- Instant task completion
- Real-time point updates
- Visual progress indicators
- Celebration moments (streaks, achievements)

### 5. Flexible but Not Confusing
- Switching modes is easy but intentional (confirmation)
- Data persists across modes
- Clear visual language distinguishes scheduled vs. optional

### 6. Obsidian Integration
- Respects Obsidian's file-based philosophy
- Integrates with daily notes
- Uses native UI patterns where possible
- Provides both full view and sidebar widget

### 7. Accessibility First
- Keyboard navigation
- Screen reader support
- High contrast options
- Color-independent information

### 8. Delightful Details
- Smooth animations
- Satisfying completion interactions
- Streak celebrations
- Clean, modern aesthetic

---

## 19. IMPLEMENTATION PRIORITY

### Phase 1: MVP (Core Experience)
1. Calendar view with day/week/month
2. Basic task completion
3. Point tracking
4. Simple chore configuration (name, points, fixed schedule)
5. Settings for mode selection

### Phase 2: Enhanced Tracking
1. Progress dashboard
2. Streak tracking
3. Adaptive schedules
4. Chore library management
5. Historical data views

### Phase 3: Polish & Power Features
1. Advanced visualizations
2. Achievements system
3. Smart suggestions
4. Bulk editing
5. Export/import functionality

### Phase 4: Ecosystem Integration
1. Obsidian daily notes sync
2. Command palette integration
3. Mobile optimizations
4. Themes support
5. Plugin API for extensions

---

## Document Control

**Version:** 1.0
**Last Updated:** 2025-10-06
**Status:** Initial Architecture
**Next Review:** After Phase 1 implementation

---

## Related Documentation

**For Desktop Application Implementation:**
See `DESKTOP_UX_DEEP_DESIGN.md` for comprehensive desktop-specific UX design including:
- Window architecture and multi-window capabilities
- Desktop-native interactions (drag-drop, context menus, global shortcuts)
- Animation and transition specifications
- Complete design system (colors, typography, components)
- Detailed screen mockups and responsive behavior
- Accessibility implementation details
- Technology stack and implementation recommendations

This document (layout-guide.md) defines the **conceptual UX architecture** and mental models.
The desktop design doc defines the **implementation details** for a native desktop application.

---

*This guide serves as the source of truth for UX decisions in the cleaning habit tracker. All design and development should reference this document. Updates should be made as we learn from user testing and implementation challenges.*
