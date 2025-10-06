# Desktop Visual Reference Guide
## High-Fidelity ASCII Mockups for Implementation

**Purpose:** Bridge the gap between conceptual UX architecture and implementation reality.
**Date:** 2025-10-06
**Status:** Reference Material

---

## Quick Navigation
1. [Full Application Window](#1-full-application-window)
2. [Sidebar States](#2-sidebar-states)
3. [Calendar Views Comparison](#3-calendar-views-comparison)
4. [Task Card States](#4-task-card-states)
5. [Modal & Dialog Patterns](#5-modal--dialog-patterns)
6. [Animation Keyframes](#6-animation-keyframes)
7. [Responsive Breakpoints](#7-responsive-breakpoints)
8. [Dark Mode Comparison](#8-dark-mode-comparison)

---

## 1. FULL APPLICATION WINDOW

### 1.1 Standard View (1440×900, Light Mode)

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ ⚫⚫⚫  Cleaning Tracker                                                                               [_] [□] [×]    │ 0px
├──────────────┬──────────────────────────────────────────────────────────────────────────────────────────────────────┤
│              │                                                                                                       │ 40px
│   SIDEBAR    │   ┌─────────────────────────────────────────────────────────────────────────────────────────────┐   │
│   (#f9fafb)  │   │ THURSDAY, OCTOBER 9, 2025                           [Day] [Week] [Month]  ⚙️  📊  ≡         │   │
│   240px      │   └─────────────────────────────────────────────────────────────────────────────────────────────┘   │ 100px
│              │                                                                                                       │
│  ┌────────┐ │   ┌─────────────────────────────────────────────────────────────────────────────────────────────┐   │
│  │   AJ   │ │   │ MODE: ◈ Hybrid Tracking                                                                     │   │
│  │ Avatar │ │   │ Progress: ████████████████░░░░ 75% (45/60 pts) • Required: ✓✓○ 2/3                          │   │
│  └────────┘ │   └─────────────────────────────────────────────────────────────────────────────────────────────┘   │
│              │                                                                                                       │ 180px
│ Alex Johnson │   ┌─────────────────────────────────────────────────────────────────────────────────────────────┐   │
│ 45/60 pts    │   │ SCHEDULED (must complete today)                                           (#eff6ff background) │   │
│ Streak: 3🔥  │   │ ──────────────────────────────────────────────────────────────────────────────────────────  │   │
│              │   │                                                                                             │   │
│ ──────────── │   │ ┌─────────────────────────────────────────────────────────────────────────────────────┐   │   │
│              │   │ │ ✓ Vacuum living room                                                      20 pts     │   │   │
│  Navigation  │   │ │   Completed at 10:30 AM                                                  (#f0fdf4)  │   │   │
│  (#2563eb)   │   │ │   [View Details] [Edit] [Reschedule]                                                 │   │   │
│              │   │ └─────────────────────────────────────────────────────────────────────────────────────┘   │   │
│ 📅 Calendar  │   │                                                                                             │   │
│  ● Today     │   │ ┌─────────────────────────────────────────────────────────────────────────────────────┐   │   │
│  ○ Week      │   │ │ ✓ Wipe kitchen counters                                                   10 pts     │   │   │
│  ○ Month     │   │ │   Completed at 11:45 AM                                                  (#f0fdf4)  │   │   │
│              │   │ │   [View Details] [Edit] [Reschedule]                                                 │   │   │
│ 📊 Progress  │   │ └─────────────────────────────────────────────────────────────────────────────────────┘   │   │
│              │   │                                                                                             │   │
│ 📋 Chores    │   │ ┌─────────────────────────────────────────────────────────────────────────────────────┐   │   │
│              │   │ │ ⬡ Clean bathroom                                                          25 pts     │   │   │
│ ⚙️ Settings  │   │ │   Every 3 days • Due today • Last done Oct 6                            (#ffffff)  │   │   │
│              │   │ │   [✓ Mark Complete]  [Edit]  [Skip Today]                                           │   │   │
│ ──────────── │   │ └─────────────────────────────────────────────────────────────────────────────────────┘   │   │
│              │   │                                                                                             │   │
│ QUICK STATS  │   └─────────────────────────────────────────────────────────────────────────────────────────────┘   │ 540px
│ ──────────── │                                                                                                       │
│              │   ┌─────────────────────────────────────────────────────────────────────────────────────────────┐   │
│ This Week    │   │ BONUS OPPORTUNITIES (optional)                                     (#faf5ff background)     │   │
│ 180/360 pts  │   │ ──────────────────────────────────────────────────────────────────────────────────────────  │   │
│ ██████░░░    │   │                                                                                             │   │
│              │   │ ⬡ Organize closet            15 pts  [✓ Complete]  ⬡ Mop kitchen floor    20 pts  [✓]      │   │
│ This Month   │   │ ⬡ Dust shelves               10 pts  [✓ Complete]  ⬡ Clean windows        15 pts  [✓]      │   │
│ 410/1800 pts │   │ ⬡ Vacuum stairs              15 pts  [✓ Complete]                                          │   │
│ ███░░░░░░    │   │                                                                                             │   │
│              │   │ + Add custom task for today                                                                 │   │
│ ──────────── │   │                                                                                             │   │
│              │   └─────────────────────────────────────────────────────────────────────────────────────────────┘   │ 780px
│ [+ Quick Add]│                                                                                                       │
│              │                                                                                                       │
└──────────────┴───────────────────────────────────────────────────────────────────────────────────────────────────────┘ 900px
    ↑                                                                                                                 ↑
  240px                                                                                                           1440px

COLOR REFERENCE:
Sidebar BG: #f9fafb          Task Completed: #f0fdf4 (green tint)
Scheduled Section: #eff6ff   Bonus Section: #faf5ff (purple tint)
Active Nav: #2563eb          Main BG: #ffffff
```

### 1.2 Collapsed Sidebar (1024×768 minimum)

```
┌────────────────────────────────────────────────────────────────────────────────────┐
│ ⚫⚫⚫  Cleaning Tracker                                              [_] [□] [×]    │
├────┬───────────────────────────────────────────────────────────────────────────────┤
│    │                                                                                │
│ [≡]│  ┌────────────────────────────────────────────────────────────────────────┐  │
│    │  │ THURSDAY, OCTOBER 9, 2025           [Day] [Week] [Month]  ⚙️  📊  ≡   │  │
│    │  └────────────────────────────────────────────────────────────────────────┘  │
│ AJ │                                                                                │
│    │  ┌────────────────────────────────────────────────────────────────────────┐  │
│ ── │  │ MODE: ◈ Hybrid  •  45/60 pts (75%)  •  Required: ✓✓○ 2/3              │  │
│    │  └────────────────────────────────────────────────────────────────────────┘  │
│ 📅 │                                                                                │
│ ●  │  SCHEDULED (must complete today)                                              │
│    │  ┌────────────────────────────────────────────────────────────────────────┐  │
│ 📊 │  │ ✓ Vacuum living room                                        20 pts     │  │
│    │  └────────────────────────────────────────────────────────────────────────┘  │
│ 📋 │  ┌────────────────────────────────────────────────────────────────────────┐  │
│    │  │ ✓ Wipe kitchen counters                                     10 pts     │  │
│ ⚙️ │  └────────────────────────────────────────────────────────────────────────┘  │
│    │  ┌────────────────────────────────────────────────────────────────────────┐  │
│ ── │  │ ⬡ Clean bathroom                                            25 pts     │  │
│    │  │   [✓ Mark Complete]  [Edit]                                            │  │
│ 45 │  └────────────────────────────────────────────────────────────────────────┘  │
│ 60 │                                                                                │
│    │  BONUS OPPORTUNITIES                                                          │
│ 3🔥│  ⬡ Organize (15)  ⬡ Dust (10)  ⬡ Mop (20)  ⬡ Windows (15)  [+ Add]          │
│    │                                                                                │
│ +  │                                                                                │
│    │                                                                                │
└────┴───────────────────────────────────────────────────────────────────────────────┘
 60px                                                                            1024px
   ↑
 Collapsed sidebar (icon-only)
 Hover shows tooltip
 Click [≡] to expand
```

---

## 2. SIDEBAR STATES

### 2.1 Expanded Sidebar (Default)

```
┌──────────────────────┐
│                      │
│    ┌────────────┐   │
│    │            │   │
│    │     AJ     │   │ ← Avatar (64×64px)
│    │            │   │
│    └────────────┘   │
│                      │
│   Alex Johnson       │ ← Name (text-lg, semibold)
│                      │
│   45/60 pts          │ ← Points (text-base, mono)
│   Streak: 3 🔥       │ ← Streak (text-base)
│                      │
│   ──────────────     │ ← Divider (1px, #e5e7eb)
│                      │
│   NAVIGATION         │ ← Label (text-xs, uppercase, #6b7280)
│                      │
│   📅  Calendar       │ ← Nav item
│    ●  Today          │   ● = Active indicator (#2563eb)
│    ○  This Week      │   ○ = Inactive
│    ○  This Month     │
│                      │
│   📊  Progress       │
│                      │
│   📋  Chores         │
│                      │
│   ⚙️  Settings       │
│                      │
│   ──────────────     │
│                      │
│   QUICK STATS        │
│   ──────────────     │
│                      │
│   This Week          │
│   180/360 pts        │
│   ██████░░░          │ ← Mini progress bar
│                      │
│   This Month         │
│   410/1800 pts       │
│   ███░░░░░░          │
│                      │
│   ──────────────     │
│                      │
│  [+ Quick Add]       │ ← Primary button
│                      │
└──────────────────────┘
      240px wide
      16px padding
```

### 2.2 Collapsed Sidebar (Icon-Only)

```
┌──────┐
│      │
│ [≡]  │ ← Hamburger menu (expand)
│      │
│ ──── │
│      │
│  AJ  │ ← Avatar (32×32px, smaller)
│      │
│ ──── │
│      │
│  📅  │ ← Calendar icon
│  ●   │   Active indicator (dot)
│      │
│  📊  │ ← Progress icon
│      │
│  📋  │ ← Chores icon
│      │
│  ⚙️  │ ← Settings icon
│      │
│ ──── │
│      │
│  45  │ ← Points (vertical)
│  60  │
│      │
│  3🔥 │ ← Streak
│      │
│ ──── │
│      │
│  +   │ ← Quick add
│      │
└──────┘
  60px
  8px padding

INTERACTION:
Hover on icon → Tooltip appears to right
  ┌──────┐   ┌─────────────┐
  │  📅  │──→│ Calendar    │
  │  ●   │   │             │
  └──────┘   └─────────────┘
```

### 2.3 Sidebar Transition (Animation)

```
Frame 0ms:                Frame 100ms:             Frame 200ms:
┌──────────────────────┐  ┌──────────────────┐    ┌──────┐
│                      │  │                  │    │      │
│   Alex Johnson       │  │   Alex John...   │    │  AJ  │
│   45/60 pts          │  │   45/60 pt...    │    │      │
│                      │  │                  │    │ ──── │
│   📅  Calendar       │  │   📅  Calen...   │    │  📅  │
│    ●  Today          │  │    ●  Tod...     │    │  ●   │
│                      │  │                  │    │      │
└──────────────────────┘  └──────────────────┘    └──────┘
    240px                     150px                  60px

Opacity on text: 1 → 0.5 → 0
Width: 240px → cubic-bezier → 60px
Icons: Stay visible, reposition
```

---

## 3. CALENDAR VIEWS COMPARISON

### 3.1 Day View (Detail-Oriented)

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│  THURSDAY, OCTOBER 9, 2025                    [Day●] [Week] [Month]   ⚙️  📊  ≡ │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│  MODE: ◈ Hybrid Tracking                                                        │
│                                                                                  │
│  Progress Today:  ████████████████░░░░  75%  (45/60 points)                    │
│  Required Tasks:  ✓✓○  2/3 complete                                            │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│  SCHEDULED (must complete today)                              (#eff6ff)         │
│  ───────────────────────────────────────────────────────────────────────────   │
│                                                                                  │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │ ✓ Vacuum living room                                          20 pts      │ │
│  │   Completed at 10:30 AM                                                   │ │
│  │   Schedule: Every Mon, Wed, Fri                                           │ │
│  │   [View Details]  [Edit]  [Reschedule]                                    │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                                                  ↑                │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │ ✓ Wipe kitchen counters                                       10 pts      │ │
│  │   Completed at 11:45 AM                                                   │ │
│  │   Schedule: Daily                                                         │ │
│  │   [View Details]  [Edit]  [Reschedule]                                    │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                                                  ↑                │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │ ⬡ Clean bathroom                                              25 pts      │ │
│  │   Every 3 days • Due today • Last done Oct 6                              │ │
│  │   Timeline: Oct 6 ──3 days──> Oct 9 (today)                               │ │
│  │                                                                            │ │
│  │   [✓ Mark Complete]  [Edit]  [Skip Today]                                 │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│  BONUS OPPORTUNITIES (optional)                                (#faf5ff)         │
│  ───────────────────────────────────────────────────────────────────────────   │
│                                                                                  │
│  ⬡ Organize closet                 15 pts   [✓ Complete]                       │
│  ⬡ Dust shelves                    10 pts   [✓ Complete]                       │
│  ⬡ Mop kitchen floor               20 pts   [✓ Complete]                       │
│  ⬡ Clean windows                   15 pts   [✓ Complete]                       │
│  ⬡ Vacuum stairs                   15 pts   [✓ Complete]                       │
│                                                                                  │
│  + Add custom task for today                                                    │
│                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────┘

SPACING:
- Section padding: 24px (var(--space-6))
- Card spacing: 12px (var(--space-3))
- Internal card padding: 16px (var(--space-4))
- Header margin: 32px (var(--space-8))
```

### 3.2 Week View (Scanning-Oriented)

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│  WEEK OF OCT 6-12, 2025                       [Day] [Week●] [Month]   ⚙️  📊  ≡ │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│  MODE: ◈ Hybrid Tracking              Weekly: 180/360 pts  (50%)                │
└─────────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────────────────────┐
│                                                                                 │
│    MON 6        TUE 7        WED 8        THU 9        FRI 10      SAT 11      │
│  ──────────────────────────────────────────────────────────────────────────   │
│                                                                                 │
│   65/60         40/60        15/60         0/60         0/60        0/60       │
│  ████████▓     ███████░░    ███░░░░░      ░░░░░░       ░░░░░░      ░░░░░░     │
│   108%           67%          25%           0%           0%          0%        │
│                                                                                 │
│   ✓✓✓✓         ✓✓○          ✓○○           ○○○          ○○          ○          │
│   4/3           2/3          1/3           0/3          0/2         0/1        │
│                                                                                 │
│  [Past]        [Past]       [Past]       [Today]      [Future]    [Future]     │
│                                              ↑                                  │
│                                         Click to view                           │
│                                                                                 │
└────────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────────────────────┐
│  SELECTED DAY: THURSDAY, OCT 9                                                 │
│  ────────────────────────────────────────────────────────────────────────     │
│                                                                                 │
│  Scheduled:                                                                     │
│  ⬡ Clean bathroom                                                  25 pts     │
│  ⬡ Vacuum bedrooms                                                 20 pts     │
│  ⬡ Wipe counters                                                   10 pts     │
│                                                                                 │
│  [Click day to view full details] [→ Go to Day View]                          │
│                                                                                 │
└────────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────────────────────┐
│  WEEK SUMMARY                                                                  │
│  ────────────────────────────────────────────────────────────────────────     │
│                                                                                 │
│  Total Points: 120/360                   Required Tasks: 7/15                  │
│  Bonus Tasks Completed: 3 (+25 pts)      Over-Goal Days: 1 (Mon)              │
│  Current Streak: 3 days 🔥                Best Day: Monday (65 pts)            │
│                                                                                 │
└────────────────────────────────────────────────────────────────────────────────┘

INTERACTION:
- Hover on day → Subtle highlight (#f9fafb)
- Click day → Detail panel updates
- Double-click day → Navigate to day view
- Arrow keys ←→ to navigate days
```

### 3.3 Month View (Overview-Oriented)

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│  OCTOBER 2025                                 [Day] [Week] [Month●]   ⚙️  📊  ≡ │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│  MODE: ◈ Hybrid Tracking              Monthly: 410/1800 pts  (23%)              │
└─────────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────────────────────┐
│                                                                                 │
│   SUN       MON       TUE       WED       THU       FRI       SAT              │
│  ─────────────────────────────────────────────────────────────────────────    │
│                                                                                 │
│             1         2         3         4         5         6                │
│            ✓60       ✓45       ✓70       ✓55       ✓60       ✓65              │
│            ████      ███░      ████      ███▓      ████      ████              │
│                                                                                 │
│   7         8         9        10        11        12        13                │
│  ✓40       ✓15        ○         ○         ○         ○         ○                │
│  ███░      ██░░      ░░░░      ░░░░      ░░░░      ░░░░      ░░░░              │
│                       ↑                                                         │
│                    [Today]                                                      │
│                                                                                 │
│  14        15        16        17        18        19        20                │
│   ○         ○         ○         ○         ○         ○         ○                │
│  ░░░░      ░░░░      ░░░░      ░░░░      ░░░░      ░░░░      ░░░░              │
│                                                                                 │
│  21        22        23        24        25        26        27                │
│   ○         ○         ○         ○         ○         ○         ○                │
│  ░░░░      ░░░░      ░░░░      ░░░░      ░░░░      ░░░░      ░░░░              │
│                                                                                 │
│  28        29        30        31                                              │
│   ○         ○         ○         ○                                              │
│  ░░░░      ░░░░      ░░░░      ░░░░                                            │
│                                                                                 │
└────────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────────────────────┐
│  MONTH SUMMARY                                                                 │
│  ────────────────────────────────────────────────────────────────────────     │
│                                                                                 │
│  Total Points: 410/1800 pts (23%)        Required Tasks: 15/60 (25%)          │
│  Bonus Tasks: 5 completed                Days Above Goal: 3                    │
│  Best Streak: 6 days (Oct 1-6)           Average Daily: 51 pts                │
│                                                                                 │
└────────────────────────────────────────────────────────────────────────────────┘

CELL VISUAL ENCODING:
✓ = Tasks completed    ○ = No tasks completed
Number = Points earned
Progress bar: ████ = Percentage of daily goal

Color gradient (light mode):
0-50%:    #e5e7eb (gray)
50-75%:   #93c5fd (blue light)
75-100%:  #3b82f6 (blue)
100%+:    #fbbf24 (gold) [over goal]
```

---

## 4. TASK CARD STATES

### 4.1 Incomplete Task (Default)

```
┌─────────────────────────────────────────────────────────────────────┐
│ ⬡ Clean bathroom                                          25 pts    │
│   Every 3 days • Due today • Last done Oct 6                        │
└─────────────────────────────────────────────────────────────────────┘

CSS:
background: #ffffff
border: 2px solid #e5e7eb
border-radius: 8px (var(--radius-lg))
padding: 16px (var(--space-4))
box-shadow: 0 1px 2px rgba(0,0,0,0.05) (var(--shadow-sm))
```

### 4.2 Hover State

```
┌─────────────────────────────────────────────────────────────────────┐
│ ⬡ Clean bathroom                                          25 pts    │ ← Lifts 2px
│   Every 3 days • Due today • Last done Oct 6                        │
│   ─────────────────────────────────────────────────────────────    │ ← Appears
│   [✓ Complete]  [Edit]  [Reschedule]                               │ ← Actions
└─────────────────────────────────────────────────────────────────────┘
    ↑
  Subtle glow

CSS:
background: #f9fafb
border: 2px solid #3b82f6 (changes to blue)
transform: translateY(-2px)
box-shadow: 0 4px 6px rgba(0,0,0,0.1) (var(--shadow-md))
transition: all 150ms cubic-bezier(0.4, 0.0, 0.2, 1)

.task-card-actions {
  max-height: 0 → 50px
  opacity: 0 → 1
}
```

### 4.3 Active/Pressing State

```
┌─────────────────────────────────────────────────────────────────────┐
│ ⬡ Clean bathroom                                          25 pts    │ ← Pressed down
│   Every 3 days • Due today • Last done Oct 6                        │
│   ─────────────────────────────────────────────────────────────    │
│   [✓ Complete]  [Edit]  [Reschedule]                               │
└─────────────────────────────────────────────────────────────────────┘

CSS:
transform: scale(0.98)
box-shadow: 0 1px 2px rgba(0,0,0,0.05) (back to small shadow)
```

### 4.4 Completed State

```
┌─────────────────────────────────────────────────────────────────────┐
│ ✓ Clean bathroom                                          25 pts    │
│   Completed at 2:30 PM                                              │
│   ─────────────────────────────────────────────────────────────    │
│   [View Details]  [Edit]  [Undo]                                    │
└─────────────────────────────────────────────────────────────────────┘

CSS:
background: #f0fdf4 (green tint)
border: 2px solid #059669 (green)
opacity: 0.8

Checkbox transition:
⬡ → ✓ (200ms, stroke-dasharray animation)
```

### 4.5 Overdue State

```
┌─────────────────────────────────────────────────────────────────────┐
│ ⚠ Clean bathroom                                          25 pts    │
│   Overdue by 2 days • Last done Oct 4                               │
└─────────────────────────────────────────────────────────────────────┘
  ↑
Pulsing glow

CSS:
background: #fef2f2 (red tint, very subtle)
border: 2px solid #dc2626 (warm red)
box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1) (glow)

Optional pulse animation:
@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1); }
  50% { box-shadow: 0 0 0 6px rgba(220, 38, 38, 0.05); }
}
```

### 4.6 Completion Animation Sequence

```
Frame 0ms (Click):          Frame 50ms:              Frame 150ms:
┌──────────────────┐        ┌──────────────────┐     ┌──────────────────┐
│ ⬡ Clean bathroom │        │ ⬡ Clean bathroom │     │ ✓ Clean bathroom │
│     25 pts       │        │     25 pts       │     │    [+25]         │
└──────────────────┘        └──────────────────┘     └──────────────────┘
      Scale 1                   Scale 0.95              Checkmark appears
                                                        Points float up

Frame 300ms:
┌──────────────────┐
│ ✓ Clean bathroom │
│     25 pts       │
└──────────────────┘
   Background → green
   Complete!

Simultaneously:
Progress bar: 45pts → 70pts (animated count-up)
Point display: Updates with count animation
Streak: May trigger celebration if applicable
```

---

## 5. MODAL & DIALOG PATTERNS

### 5.1 Confirmation Dialog (Small)

```
                    ┌──────────────────────────────────────┐
                    │ Archive Task                    [×]  │
                    ├──────────────────────────────────────┤
                    │                                      │
                    │  Are you sure you want to archive    │
                    │  "Clean bathroom"?                   │
                    │                                      │
                    │  This will remove it from your       │
                    │  active tasks. You can restore it    │
                    │  later from Settings.                │
                    │                                      │
                    │                                      │
                    │  [Cancel]              [Archive]     │
                    │                                      │
                    └──────────────────────────────────────┘
                              400px wide
                              Auto height

Backdrop: rgba(0, 0, 0, 0.5) with blur(4px) if supported
Modal: Centered, scale animation from 0.95 to 1.0
```

### 5.2 Form Modal (Medium)

```
┌──────────────────────────────────────────────────────────────┐
│  Edit Task: Clean Bathroom                             [×]   │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  Task Name                                                    │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Clean bathroom                                          ││
│  └─────────────────────────────────────────────────────────┘│
│                                                               │
│  Point Value                                                  │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ 25                                                      ││
│  └─────────────────────────────────────────────────────────┘│
│  ━━━━━━━━━━━━━░░░░░░░░░░░░░░░░░░░░░░░░░░                   │
│  0           25          50          75         100          │
│                                                               │
│  Schedule Type                                                │
│  ○ Fixed Schedule    ● Adaptive Schedule    ○ No Schedule    │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ ADAPTIVE SCHEDULE OPTIONS                               ││
│  │                                                         ││
│  │ Repeat every [3] days from last completion              ││
│  │                                                         ││
│  │ Last done: Oct 6 → Next due: Oct 9                      ││
│  │                                                         ││
│  └─────────────────────────────────────────────────────────┘│
│                                                               │
│  Notes (optional)                                             │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Remember to scrub shower tile grout                     ││
│  │                                                         ││
│  └─────────────────────────────────────────────────────────┘│
│                                                               │
│  [Delete Task]                          [Cancel]  [Save]     │
│                                                               │
└──────────────────────────────────────────────────────────────┘
                        600px wide
                        Auto height (max 80vh, scrollable)
```

### 5.3 Full-Screen Settings Modal

```
┌─────────────────────────────────────────────────────────────────────┐
│  Settings                                                      [×]  │
├────────────────┬────────────────────────────────────────────────────┤
│                │                                                     │
│  General       │  APPEARANCE                                        │
│  ● Tracking    │  ─────────────────────────────────────────────    │
│  Appearance    │                                                     │
│  Notifications │  Theme                                              │
│  Data & Sync   │  ○ Light    ● Auto    ○ Dark                       │
│  Advanced      │                                                     │
│                │  Color Accent                                       │
│  ────────────  │  ● Blue  ○ Purple  ○ Green  ○ Orange               │
│                │                                                     │
│  [Back]        │  Interface Scale                                    │
│                │  ━━━━━━━━━━━●━━━━━━━━━━━                          │
│                │  Small    Normal    Large                           │
│                │                                                     │
│                │  ☑ Show animations                                  │
│                │  ☑ Compact mode                                     │
│                │  ☐ Show task thumbnails                             │
│                │                                                     │
│                │                                                     │
│                │  [Save Changes]                                     │
│                │                                                     │
└────────────────┴────────────────────────────────────────────────────┘

Full window takeover
Or: Large centered modal (80% width, 80% height)
Sidebar for settings navigation
```

---

## 6. ANIMATION KEYFRAMES

### 6.1 Task Completion

```
0ms:                        100ms:                      200ms:
┌──────────────────┐       ┌──────────────────┐        ┌──────────────────┐
│ ⬡                │       │ ⬡                │        │ ◐                │
│  Task Name       │       │  Task Name       │        │  Task Name       │
│  25 pts          │       │  25 pts          │        │  25 pts          │
└──────────────────┘       └──────────────────┘        └──────────────────┘
   scale: 1.0                 scale: 0.95                Checkbox rotating
                                                         (stroke-dasharray)

300ms:                      400ms:
┌──────────────────┐       ┌──────────────────┐
│ ✓                │       │ ✓                │
│  Task Name       │       │  Task Name       │
│     +25↑         │       │  25 pts          │
└──────────────────┘       └──────────────────┘
   Checkmark complete          Points floated up
   Points animating            Background → green
                               opacity → 0.8

Easing: cubic-bezier(0.34, 1.56, 0.64, 1) [spring]
```

### 6.2 Progress Bar Fill

```
Before:                     During:                     After:
┌──────────────────────┐   ┌──────────────────────┐    ┌──────────────────────┐
│████░░░░░░░░░░░░░░░░ │   │██████████░░░░░░░░░░ │    │██████████████░░░░░░ │
│ 20/60 pts            │   │ 35/60 pts            │    │ 45/60 pts            │
└──────────────────────┘   └──────────────────────┘    └──────────────────────┘
   33%                        58%                         75%

Animation:
- Width: 33% → 75% (smooth transition, 400ms)
- Number: Count up from 20 → 45 (500ms, eased)
- Optional shimmer effect passes across bar

Easing: cubic-bezier(0.4, 0.0, 0.6, 1) [smooth]
```

### 6.3 Page Transition

```
Exiting Page:               Transition:                Entering Page:
┌──────────────────────┐   ┌──────────────────────┐   ┌──────────────────────┐
│                      │   │                      │   │                      │
│  CALENDAR VIEW       │   │                      │   │   PROGRESS VIEW      │
│                      │   │                      │   │                      │
│  [content]           │   │                      │   │   [content]          │
│                      │   │                      │   │                      │
└──────────────────────┘   └──────────────────────┘   └──────────────────────┘
   opacity: 1                 Both fading              opacity: 0 → 1
   x: 0                       Calendar: x: 0 → -20     x: 20 → 0
                             Progress: x: 20 → 0

Duration: 250ms
Mode: Crossfade with slight horizontal shift
Easing: cubic-bezier(0.0, 0.0, 0.2, 1) [emphasized]
```

### 6.4 Streak Celebration

```
Frame 0:           Frame 100:         Frame 300:         Frame 600:
   3🔥                3🔥                 3🔥                 3🔥
  ────              ────               ────               ────
 Normal            Scale 1.1          Scale 1.2          Scale 1.0
 scale: 1.0        rotate: -5°        rotate: 0°         rotate: 5° → 0°

                   Confetti particles burst from center
                   Glow effect pulses (0 → 20px → 0)

Animation:
- Bounce: cubic-bezier(0.34, 1.56, 0.64, 1)
- Confetti: Physics-based (gravity, velocity)
- Glow: Radial shadow pulse
```

---

## 7. RESPONSIVE BREAKPOINTS

### 7.1 Mobile (< 768px) - Not Primary, but Considered

```
┌────────────────────────────┐
│ ☰  Cleaning   🔔  👤       │ ← Top nav bar
├────────────────────────────┤
│                            │
│  MODE: Hybrid              │
│  45/60 pts (75%)           │
│  ████████████░░░           │
│                            │
│  TODAY: Oct 9, 2025        │
│  ────────────────────      │
│                            │
│  SCHEDULED                 │
│  ┌──────────────────────┐ │
│  │ ✓ Vacuum   20 pts    │ │
│  └──────────────────────┘ │
│  ┌──────────────────────┐ │
│  │ ✓ Wipe     10 pts    │ │
│  └──────────────────────┘ │
│  ┌──────────────────────┐ │
│  │ ⬡ Bathroom 25 pts    │ │
│  │ [✓ Complete]         │ │
│  └──────────────────────┘ │
│                            │
│  BONUS                     │
│  ⬡ Closet (15)  [✓]       │
│  ⬡ Dust (10)    [✓]       │
│                            │
│  [+ Add Task]              │
│                            │
├────────────────────────────┤
│ [📅] [📊] [📋] [⚙️]        │ ← Bottom tab nav
└────────────────────────────┘
      375px wide

Single column
Bottom tab navigation (iOS/Android style)
Hamburger menu for settings
Reduced information density
```

### 7.2 Tablet (768-1024px)

```
┌────────────────────────────────────────────────────────┐
│ [≡]  Cleaning Tracker                     [_] [□] [×]  │
├────┬───────────────────────────────────────────────────┤
│    │                                                    │
│ [≡]│  THURSDAY, OCT 9        [Day] [Week] [Month]      │
│    │                                                    │
│ AJ │  Progress: ████████████░░░ 75%                    │
│    │                                                    │
│ ── │  SCHEDULED                                         │
│    │  ┌──────────────────────────────────────────────┐│
│ 📅 │  │ ✓ Vacuum living room              20 pts     ││
│ ●  │  └──────────────────────────────────────────────┘│
│    │  ┌──────────────────────────────────────────────┐│
│ 📊 │  │ ✓ Wipe counters                   10 pts     ││
│    │  └──────────────────────────────────────────────┘│
│ 📋 │  ┌──────────────────────────────────────────────┐│
│    │  │ ⬡ Clean bathroom                  25 pts     ││
│ ⚙️ │  │ [✓ Complete]                                 ││
│    │  └──────────────────────────────────────────────┘│
│ ── │                                                    │
│    │  BONUS                                             │
│ +  │  ⬡ Closet (15)  ⬡ Dust (10)  ⬡ Mop (20)  [+ Add] │
│    │                                                    │
└────┴───────────────────────────────────────────────────┘
 60px                                               768px

Collapsed sidebar by default
Can expand temporarily on tap
Landscape: More like desktop
Portrait: More like mobile
```

### 7.3 Desktop Standard (1024-1440px)

```
┌──────────────────────────────────────────────────────────────┐
│ Cleaning Tracker                               [_] [□] [×]   │
├──────────────┬───────────────────────────────────────────────┤
│              │                                                │
│   SIDEBAR    │  MAIN CONTENT                                 │
│   (240px)    │  (784px)                                      │
│              │                                                │
│  [Standard   │  [Standard layout as shown in section 1.1]    │
│   layout]    │                                                │
│              │                                                │
└──────────────┴───────────────────────────────────────────────┘
                           1024px total

Default experience
Sidebar visible
Comfortable spacing
```

### 7.4 Desktop Large (1440-1920px)

```
┌────────────────────────────────────────────────────────────────────────┐
│ Cleaning Tracker                                         [_] [□] [×]   │
├──────────────┬─────────────────────────────────────────────────────────┤
│              │                                                          │
│   SIDEBAR    │  MAIN CONTENT                                           │
│   (280px)    │  (1160px)                                               │
│              │                                                          │
│  [Wider      │  ┌─────────────────────┬─────────────────────────────┐ │
│   sidebar    │  │ SCHEDULED           │ BONUS                       │ │
│   with more  │  │ (580px)             │ (580px)                     │ │
│   stats]     │  │                     │                             │ │
│              │  │ [Tasks]             │ [Tasks]                     │ │
│              │  │                     │                             │ │
│              │  └─────────────────────┴─────────────────────────────┘ │
│              │                                                          │
└──────────────┴─────────────────────────────────────────────────────────┘
                              1440px total

Two-column content layout option
Increased spacing (32px instead of 24px)
Larger typography option
```

### 7.5 Desktop XL (> 1920px)

```
┌────────────────────────────────────────────────────────────────────────────────┐
│ Cleaning Tracker                                               [_] [□] [×]     │
├──────────────┬─────────────────────────────────────────────────────────────────┤
│              │                                                                  │
│   SIDEBAR    │         ┌────────────────────────────────────────┐              │
│   (280px)    │         │  MAIN CONTENT (max-width: 1400px)     │              │
│              │         │  Centered with margins                 │              │
│              │         │                                        │              │
│              │         │  [Standard layout]                     │              │
│              │         │                                        │              │
│              │         │  Or: Multi-pane layout                 │              │
│              │         │  ┌───────┬──────────┬───────┐         │              │
│              │         │  │Today  │Calendar  │Stats  │         │              │
│              │         │  └───────┴──────────┴───────┘         │              │
│              │         │                                        │              │
│              │         └────────────────────────────────────────┘              │
│              │                                                                  │
└──────────────┴─────────────────────────────────────────────────────────────────┘
                                    1920px+

Content max-width constrained
Side margins for breathing room
Optional: Advanced multi-pane layouts
```

---

## 8. DARK MODE COMPARISON

### 8.1 Light Mode Task Card

```
┌─────────────────────────────────────────────────────────────────────┐
│ ⬡ Clean bathroom                                          25 pts    │
│   Every 3 days • Due today • Last done Oct 6                        │
└─────────────────────────────────────────────────────────────────────┘

COLORS:
background: #ffffff
text-primary: #111827
text-secondary: #4b5563
border: #e5e7eb
shadow: 0 1px 2px rgba(0,0,0,0.05)
```

### 8.2 Dark Mode Task Card

```
┌─────────────────────────────────────────────────────────────────────┐
│ ⬡ Clean bathroom                                          25 pts    │
│   Every 3 days • Due today • Last done Oct 6                        │
└─────────────────────────────────────────────────────────────────────┘

COLORS:
background: #1e293b
text-primary: #f1f5f9
text-secondary: #cbd5e1
border: #334155
shadow: 0 1px 2px rgba(0,0,0,0.3)
```

### 8.3 Light Mode Full Window

```
┌─────────────────────────────────────────────────────────────────────┐
│ Cleaning Tracker (#f9fafb header)                     [_] [□] [×]   │
├──────────────┬──────────────────────────────────────────────────────┤
│ SIDEBAR      │ MAIN CONTENT                                         │
│ (#f9fafb)    │ (#ffffff)                                            │
│              │                                                       │
│ Light gray   │ Pure white content                                   │
│ sidebar      │                                                       │
│              │ Text: #111827 (very dark gray)                       │
│              │                                                       │
└──────────────┴──────────────────────────────────────────────────────┘

Subtle shadows
High contrast text
Blue accents (#2563eb)
```

### 8.4 Dark Mode Full Window

```
┌─────────────────────────────────────────────────────────────────────┐
│ Cleaning Tracker (#1e293b header)                     [_] [□] [×]   │
├──────────────┬──────────────────────────────────────────────────────┤
│ SIDEBAR      │ MAIN CONTENT                                         │
│ (#1e293b)    │ (#0f172a)                                            │
│              │                                                       │
│ Dark blue    │ Darker blue-black content                            │
│ gray sidebar │                                                       │
│              │ Text: #f1f5f9 (off-white)                            │
│              │                                                       │
└──────────────┴──────────────────────────────────────────────────────┘

Deeper shadows
Adjusted colors (brighter blues)
Reduced contrast (easier on eyes)
```

### 8.5 Mode Switching

```javascript
// Toggle function
function toggleDarkMode(isDark) {
  // 1. Update root attribute
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');

  // 2. CSS variables automatically update (see design doc)

  // 3. Optional: Crossfade transition
  document.body.style.transition = 'background-color 300ms ease';

  // 4. Persist preference
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Auto-detect system preference
const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
darkModeQuery.addEventListener('change', (e) => {
  if (!localStorage.getItem('theme')) {
    // Only auto-switch if user hasn't manually chosen
    toggleDarkMode(e.matches);
  }
});
```

---

## 9. COMPONENT SPECIFICATIONS

### 9.1 Button Component

```
┌────────────────────────────────────────────────────────┐
│  PRIMARY BUTTON                                         │
│                                                         │
│  Default:          Hover:           Active:             │
│  ┌──────────┐    ┌──────────┐     ┌──────────┐        │
│  │ Complete │    │ Complete │     │ Complete │        │
│  └──────────┘    └──────────┘     └──────────┘        │
│  #2563eb          #1d4ed8          scale(0.96)         │
│  shadow-sm        shadow-md        shadow-sm           │
│                   translateY(-1px)                      │
│                                                         │
│  SECONDARY BUTTON                                       │
│                                                         │
│  Default:          Hover:           Active:             │
│  ┌──────────┐    ┌──────────┐     ┌──────────┐        │
│  │  Cancel  │    │  Cancel  │     │  Cancel  │        │
│  └──────────┘    └──────────┘     └──────────┘        │
│  transparent      #f3f4f6          #e5e7eb             │
│  border-gray      border-gray      border-gray         │
│                                                         │
│  DANGER BUTTON                                          │
│                                                         │
│  Default:          Hover:                               │
│  ┌──────────┐    ┌──────────┐                         │
│  │  Delete  │    │  Delete  │                         │
│  └──────────┘    └──────────┘                         │
│  #dc2626          #b91c1c                               │
│                                                         │
│  SIZES:                                                 │
│  sm:  padding: 6px 12px, text-sm                        │
│  md:  padding: 8px 16px, text-base (default)            │
│  lg:  padding: 12px 24px, text-lg                       │
│                                                         │
└────────────────────────────────────────────────────────┘

TypeScript Interface:
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}
```

### 9.2 Input Component

```
┌────────────────────────────────────────────────────────┐
│  TEXT INPUT                                             │
│                                                         │
│  Default:                                               │
│  Label                                                  │
│  ┌──────────────────────────────────────────────────┐ │
│  │ Placeholder text                                  │ │
│  └──────────────────────────────────────────────────┘ │
│                                                         │
│  Focus:                                                 │
│  Label (color: #2563eb)                                 │
│  ┌──────────────────────────────────────────────────┐ │
│  │ Entered text|                                     │ │
│  └──────────────────────────────────────────────────┘ │
│  border: 2px solid #2563eb, ring: 0 0 0 3px #eff6ff   │
│                                                         │
│  Error:                                                 │
│  Label (color: #dc2626)                                 │
│  ┌──────────────────────────────────────────────────┐ │
│  │ Invalid input                                     │ │
│  └──────────────────────────────────────────────────┘ │
│  ⚠ Error message here                                  │
│  border: 2px solid #dc2626                              │
│                                                         │
│  Disabled:                                              │
│  Label (color: #9ca3af)                                 │
│  ┌──────────────────────────────────────────────────┐ │
│  │ Disabled input                                    │ │
│  └──────────────────────────────────────────────────┘ │
│  background: #f3f4f6, cursor: not-allowed              │
│                                                         │
└────────────────────────────────────────────────────────┘
```

### 9.3 Checkbox Component

```
┌────────────────────────────────────────────────────────┐
│  TASK COMPLETION CHECKBOX (Custom)                      │
│                                                         │
│  Unchecked:        Hover:          Checked:             │
│     ⬡               ⬡               ✓                  │
│  20×20px         scale(1.1)      animated stroke        │
│  #e5e7eb         #3b82f6          #059669              │
│                                                         │
│  Animation sequence:                                    │
│  1. Click → Scale to 0.9                                │
│  2. Stroke-dasharray animation (200ms)                  │
│  3. Scale bounce to 1.2 → 1.0                           │
│  4. Color transition to green                           │
│                                                         │
│  STANDARD CHECKBOX (Settings)                           │
│                                                         │
│  Unchecked:        Checked:                             │
│    ☐               ☑                                   │
│  16×16px          16×16px                               │
│  #d1d5db          #2563eb                               │
│                                                         │
└────────────────────────────────────────────────────────┘
```

---

## 10. IMPLEMENTATION CHECKLIST

### Phase 1: Foundation
- [ ] Window setup (Electron main process)
- [ ] Basic React app structure
- [ ] CSS variables (colors, spacing, typography)
- [ ] Sidebar layout (collapsible)
- [ ] Header component
- [ ] Navigation system

### Phase 2: Components
- [ ] Button component (all variants)
- [ ] Input component (text, number, textarea)
- [ ] Checkbox component (custom + standard)
- [ ] Task card component (all states)
- [ ] Modal/Dialog component
- [ ] Progress bar component

### Phase 3: Views
- [ ] Calendar day view
- [ ] Calendar week view
- [ ] Calendar month view
- [ ] Progress dashboard
- [ ] Chores library
- [ ] Settings page

### Phase 4: Interactions
- [ ] Task completion animation
- [ ] Progress bar animation
- [ ] Page transitions
- [ ] Hover states
- [ ] Keyboard shortcuts
- [ ] Drag-and-drop

### Phase 5: Desktop Features
- [ ] Menu bar / system tray
- [ ] Global hotkeys
- [ ] Context menus
- [ ] Multi-window support
- [ ] Native notifications

### Phase 6: Polish
- [ ] Dark mode
- [ ] Accessibility (ARIA, keyboard nav)
- [ ] Loading states (skeleton screens)
- [ ] Error handling
- [ ] Responsive layouts
- [ ] Performance optimization

---

## CONCLUSION

This visual reference guide provides high-fidelity ASCII mockups to bridge the gap between design concept and implementation. Use these mockups alongside the main design documents to ensure pixel-perfect implementation.

**Key Principles:**
1. **Consistency:** All components follow the same design system
2. **Clarity:** Every state is clearly defined
3. **Feedback:** Animations and interactions provide clear feedback
4. **Accessibility:** Every component considers keyboard and screen reader users
5. **Performance:** Animations are GPU-accelerated and respect user preferences

**Next Steps:**
1. Convert ASCII mockups to Figma for client review
2. Build component library in Storybook
3. Implement views using components
4. Test interactions and animations
5. Iterate based on user testing

---

**Document Control:**
- **Version:** 1.0
- **Date:** 2025-10-06
- **Status:** Reference Material
- **Related Docs:** DESKTOP_UX_DEEP_DESIGN.md, layout-guide.md

---

End of Desktop Visual Reference Guide.
