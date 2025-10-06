# Desktop Cleaning Tracker - Deep UX Design
## Native Desktop Application Experience

**Version:** 1.0
**Date:** 2025-10-06
**Target Platform:** macOS, Windows, Linux (Electron-based)
**Design Philosophy:** Professional, purpose-built desktop app (Notion/Linear/Figma caliber)

---

## EXECUTIVE SUMMARY

This document defines the **desktop-native experience** for the cleaning habit tracker - a custom application that leverages desktop-specific capabilities impossible in Obsidian plugins. We're building a standalone app that feels polished, professional, and purpose-built.

**Core Differentiators from Obsidian Plugin:**
- Multi-window workspace management
- Native OS integration (menu bar, notifications, global shortcuts)
- Hardware-accelerated animations and transitions
- Rich drag-and-drop interactions
- Advanced keyboard navigation
- Custom window chrome and system tray presence
- Native file dialogs and system integrations

---

## 1. WINDOW ARCHITECTURE & LAYOUTS

### 1.1 Primary Window Structure

```
┌───────────────────────────────────────────────────────────────────────────┐
│ [Traffic Lights]  Cleaning Tracker            [_] [□] [×]                │ ← Native title bar
├───────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────┬─────────────────────────────────────────────────┐   │
│  │   SIDEBAR       │          MAIN CONTENT AREA                       │   │
│  │   240px         │                                                   │   │
│  │                 │                                                   │   │
│  │  ┌───────────┐ │   [Calendar View Active]                         │   │
│  │  │  Profile   │ │                                                   │   │
│  │  │  Avatar    │ │   ┌─────────────────────────────────────────┐   │   │
│  │  │  Stats     │ │   │                                         │   │   │
│  │  └───────────┘ │   │                                         │   │   │
│  │                 │   │                                         │   │   │
│  │  Navigation     │   │        Primary Content                 │   │   │
│  │  ───────────    │   │        (Calendar/Dashboard/etc)         │   │   │
│  │  Calendar  ●    │   │                                         │   │   │
│  │  Progress       │   │                                         │   │   │
│  │  Chores         │   │                                         │   │   │
│  │  Settings       │   │                                         │   │   │
│  │                 │   │                                         │   │   │
│  │  ───────────    │   └─────────────────────────────────────────┘   │   │
│  │  Quick Stats    │                                                   │   │
│  │  Today: 45/60   │                                                   │   │
│  │  Streak: 3🔥    │                                                   │   │
│  │                 │                                                   │   │
│  │  [+ Quick Add]  │                                                   │   │
│  │                 │                                                   │   │
│  └─────────────────┴─────────────────────────────────────────────────┘   │
│                                                                             │
└───────────────────────────────────────────────────────────────────────────┘
       ↑                                                              ↑
  Collapsible                                                Resizable window
  (Cmd+B)                                                    Min: 1024x768
```

### 1.2 Window Behaviors

**Minimum Window Size:** 1024×768px
**Recommended Size:** 1280×900px
**Maximum Size:** Unlimited (scales gracefully to 4K+)

**Sidebar Behavior:**
- Collapsible with Cmd/Ctrl+B
- Collapsed width: 60px (icon-only navigation)
- Expanded width: 240px (default)
- State persists across sessions
- Smooth 200ms easeInOutCubic animation

**Responsive Breakpoints:**
```
< 1024px:  Minimum - sidebar collapsed by default, single column
1024-1440px: Standard - sidebar visible, standard density
1440-1920px: Comfortable - increased spacing, multi-column where useful
> 1920px:  Spacious - maximum density options, advanced layouts
```

### 1.3 Multi-Window Capabilities

**Inspector/Detail Window (Detachable)**
```
┌─────────────────────────────────────────┐
│ Task Details: Clean Bathroom      [×]   │
├─────────────────────────────────────────┤
│                                         │
│  Status: Incomplete                     │
│  Points: 25                             │
│  Schedule: Every 3 days                 │
│                                         │
│  History (Last 10):                     │
│  ✓ Oct 6  ✓ Oct 3  ✓ Sep 30           │
│  ✓ Sep 27 ✓ Sep 24 ○ Sep 21           │
│                                         │
│  Completion Time Avg: 32 min           │
│  Best Streak: 12 days                  │
│                                         │
│  Notes:                                 │
│  ┌───────────────────────────────────┐│
│  │ Remember to scrub shower tile      ││
│  │ grout with baking soda             ││
│  └───────────────────────────────────┘│
│                                         │
│  [Mark Complete]  [Edit]  [Archive]    │
│                                         │
└─────────────────────────────────────────┘
        ↑
    Always on top option
    Can be opened via double-click
    Or right-click → "Open in New Window"
```

**Stats Dashboard (Separate Window)**
- Can be opened as standalone window
- Live-updating (WebSocket/IPC if needed)
- Persistent positioning
- Useful for dual-monitor setups

**Quick Entry Window (Global Hotkey)**
```
┌───────────────────────────────────────┐
│ Quick Add Task         Cmd+Shift+C    │
├───────────────────────────────────────┤
│                                       │
│  Search or create task...             │
│  ┌─────────────────────────────────┐ │
│  │ clean bat█                       │ │
│  └─────────────────────────────────┘ │
│                                       │
│  ✓ Clean bathroom           25 pts   │
│  ✓ Clean bathtub            15 pts   │
│  ○ Create "clean bat" as new task    │
│                                       │
│  [Esc to cancel]                      │
│                                       │
└───────────────────────────────────────┘
     ↑
  Appears centered on active screen
  Spotlight/Raycast-style interaction
  Triggered by global hotkey
  Dismissed with Esc or click outside
```

---

## 2. DESKTOP-NATIVE INTERACTIONS

### 2.1 Keyboard Shortcuts (Global & Local)

**Global Shortcuts (work system-wide when app is running):**
```
Cmd/Ctrl + Shift + C    Quick task entry (opens floating window)
Cmd/Ctrl + Shift + T    Toggle menu bar widget
Cmd/Ctrl + Shift + V    Show today's tasks overlay
```

**Application Shortcuts:**
```
Navigation:
Cmd/Ctrl + 1-4          Jump to Calendar/Progress/Chores/Settings
Cmd/Ctrl + B            Toggle sidebar
Cmd/Ctrl + /            Search/Command palette
Cmd/Ctrl + ,            Open preferences

Calendar Navigation:
←/→                     Previous/next day (in day view)
Shift + ←/→            Previous/next week (in week view)
Cmd/Ctrl + ←/→         Previous/next month (in month view)
T                       Jump to today
J/K                     Navigate down/up through tasks

Task Management:
Space                   Mark focused task complete/incomplete
N                       New task
E                       Edit focused task
Delete/Backspace       Archive focused task (with confirmation)
Cmd/Ctrl + D           Duplicate task
Cmd/Ctrl + Shift + D   Set task to be done today

View Controls:
1/2/3                   Switch to Day/Week/Month view
Cmd/Ctrl + =/-         Zoom in/out (adjust UI scale)
Cmd/Ctrl + 0           Reset zoom to 100%

Advanced:
Cmd/Ctrl + Shift + I   Open DevTools (development mode)
Cmd/Ctrl + R           Refresh data (sync)
Cmd/Ctrl + P           Command palette
```

**Keyboard Navigation Flow:**
```
User opens app → Tab focuses sidebar → Arrow keys navigate menu
→ Enter opens selected view → Tab moves to content area
→ J/K navigates through tasks → Space completes/uncompletes
→ E opens edit mode → Tab through form fields → Enter saves
→ Esc returns to task list
```

### 2.2 Drag-and-Drop System

**Task Reordering (Within Day View):**
```
Before:                          During Drag:                     After:
┌──────────────────┐            ┌──────────────────┐            ┌──────────────────┐
│ ⬡ Task A         │            │ ⬡ Task B         │            │ ⬡ Task B         │
│ ⬡ Task B         │            │ ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄ │            │ ⬡ Task A         │
│ ⬡ Task C         │            │ ⬡ Task C         │            │ ⬡ Task C         │
└──────────────────┘            └──────────────────┘            └──────────────────┘
                                     ↑
                                  Ghost/shadow shows
                                  drop position
                                  Haptic feedback (if available)
```

**Scheduling via Drag (Week/Month View):**
```
Chore Library Sidebar               Week View Calendar
┌──────────────────┐               ┌──────────────────────────────┐
│ Available Tasks  │               │ MON    TUE    WED    THU     │
│ ──────────────── │               ├──────────────────────────────┤
│ ⬡ Vacuum  20pts  │──────────────→│ [Drop  □      □      □       │
│ ⬡ Dust    15pts  │   Drag        │  Zone]                       │
│ ⬡ Mop     25pts  │               │                              │
└──────────────────┘               └──────────────────────────────┘
                                             ↓
                                   Task scheduled for Monday
                                   Confirmation toast appears
                                   Calendar updates immediately
```

**Multi-Select with Drag:**
```
Hold Cmd/Ctrl → Click multiple tasks → Drag selection
→ Batch schedule, batch complete, or batch edit

Visual feedback:
┌──────────────────┐
│ ✓ Task A         │ ← Selected (blue background)
│ ✓ Task B         │ ← Selected
│   Task C         │
│ ✓ Task D         │ ← Selected
└──────────────────┘
          ↓ Drag
    Shows "3 tasks" badge on cursor
```

**Import/Export via Drag:**
```
User drags CSV/JSON file from Finder/Explorer onto app window
→ Drop zone highlights with pulsing border
→ Import dialog appears: "Import 15 tasks from 'chores.csv'?"
→ Preview table shows parsed data
→ [Cancel] [Import] buttons

Export:
Drag task or list from app → Drop on desktop/folder
→ Creates JSON/CSV/Markdown file
→ Toast: "Exported 5 tasks to Desktop"
```

### 2.3 Right-Click Context Menus

**Task Context Menu:**
```
Right-click on task card:

┌────────────────────────────────┐
│ ✓ Mark Complete         Space  │
│ ✏️ Edit Task              E     │
│ 📋 Duplicate            Cmd+D  │
│ ─────────────────────────────  │
│ 📅 Reschedule                  │
│ 🔄 Change Recurrence           │
│ ─────────────────────────────  │
│ 🪟 Open in New Window          │
│ 📊 View History                │
│ ─────────────────────────────  │
│ 🗑️ Archive              Delete │
│ ❌ Delete Forever...           │
└────────────────────────────────┘
```

**Calendar Day Context Menu:**
```
Right-click on calendar day cell:

┌────────────────────────────────┐
│ ➕ Add Task to Oct 9            │
│ 📋 Paste Tasks                 │
│ ─────────────────────────────  │
│ 📅 Jump to This Day            │
│ 🔍 View Day Details            │
│ ─────────────────────────────  │
│ 📊 Copy Day Summary            │
└────────────────────────────────┘
```

**Sidebar Navigation Context Menu:**
```
Right-click on sidebar item:

┌────────────────────────────────┐
│ 🪟 Open in New Window          │
│ 📌 Pin to Top                  │
│ ─────────────────────────────  │
│ ⚙️ Customize...                │
└────────────────────────────────┘
```

### 2.4 Native OS Integration

**Menu Bar (macOS) / System Tray (Windows/Linux):**
```
┌─────────────────────────────────┐
│ 🧹 Cleaning Tracker              │
├─────────────────────────────────┤
│ Today: 45/60 pts  ✓ 3/5          │
│ Streak: 3 days 🔥                │
│ ─────────────────────────────   │
│ ✓ Vacuum living room             │
│ ⬡ Clean bathroom                 │
│ ⬡ Wipe counters                  │
│ ─────────────────────────────   │
│ ➕ Quick Add Task...              │
│ 📊 Show Dashboard                │
│ ⚙️ Preferences...                │
│ ─────────────────────────────   │
│ 🚪 Quit                          │
└─────────────────────────────────┘
      ↑
  Click directly to mark complete
  Always accessible
  Live-updating stats
```

**macOS Touch Bar Support:**
```
[< Previous Day] [✓ Complete] [45/60 pts] [🔥 3-day] [Next Day >]
                      ↑                      ↑
                 Current task          Current streak
                 Tap to complete       Visual indicator
```

**Windows Taskbar Integration:**
```
Progress overlay on taskbar icon:
┌────┐
│ 🧹 │ ← Icon
│ 75%│ ← Progress bar overlay
└────┘
```

**Native Notifications:**
```
┌────────────────────────────────────┐
│ 🧹 Cleaning Tracker                │
│                                    │
│ Great job! 🎉                      │
│ You've completed your daily goal   │
│ (60/60 points)                     │
│                                    │
│ Current streak: 3 days 🔥          │
│                                    │
│ [View Progress] [Dismiss]          │
└────────────────────────────────────┘
     ↑
  System notification API
  Follows OS notification preferences
  Click to open app
  Action buttons (macOS 10.14+, Windows 10+)
```

**Notification Types:**
- Task reminder (if scheduled)
- Daily goal achieved
- Streak milestone (3, 7, 14, 30 days)
- Overdue task reminder
- Weekly summary

**System Integration Points:**
```
macOS:
- Notification Center integration
- Spotlight search for tasks ("clean bathroom" finds task)
- Services menu (select text → "Add as Cleaning Task")
- Share extension (share from other apps)

Windows:
- Action Center integration
- Windows Search integration
- Jump List (right-click taskbar icon for quick actions)
- Share contract

Linux:
- libnotify notifications
- D-Bus integration
- Desktop entry with keywords
```

---

## 3. ANIMATION & TRANSITIONS SPECIFICATION

### 3.1 Core Animation Principles

**Performance Budget:**
- All animations: 60fps (16.67ms per frame)
- Use CSS transforms (GPU-accelerated)
- Requestanimationframe for JS animations
- Respect `prefers-reduced-motion` media query

**Easing Functions:**
```javascript
// Primary easings (CSS or JS)
const EASINGS = {
  // Quick, subtle transitions
  fast: 'cubic-bezier(0.4, 0.0, 0.2, 1)',     // 150ms

  // Standard UI transitions
  standard: 'cubic-bezier(0.4, 0.0, 0.2, 1)', // 250ms

  // Emphasis, important changes
  emphasized: 'cubic-bezier(0.0, 0.0, 0.2, 1)', // 300ms

  // Springy, playful (achievements)
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)', // 400ms

  // Smooth, physics-based (drag operations)
  smooth: 'cubic-bezier(0.4, 0.0, 0.6, 1)',   // 200ms
};
```

### 3.2 Task Completion Animation

**Phase 1: Click → Mark Complete (300ms total)**
```
Frame 0ms:      Frame 50ms:     Frame 150ms:    Frame 300ms:
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│ ⬡ Task   │ →  │ ⬡ Task   │ →  │ ✓ Task   │ →  │ ✓ Task   │
│  [20pts] │    │  [20pts] │    │  [+20]   │    │  [20pts] │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
                Scale 0.95      Checkbox       Background
                                appears         fades to green
                                Points          opacity 0.8
                                animate up
```

**Implementation:**
```css
.task-card {
  transition: all 250ms cubic-bezier(0.4, 0.0, 0.2, 1);
}

.task-card.completing {
  transform: scale(0.95);
  animation: complete-pulse 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes complete-pulse {
  0% { transform: scale(1); }
  50% { transform: scale(0.95); }
  100% { transform: scale(1); }
}

.task-card.completed {
  background: #f0fdf4;
  border-color: #059669;
  opacity: 0.8;
}

.points-earned {
  animation: points-float 500ms ease-out;
  animation-fill-mode: forwards;
}

@keyframes points-float {
  0% {
    opacity: 1;
    transform: translateY(0);
  }
  100% {
    opacity: 0;
    transform: translateY(-20px);
  }
}
```

**JavaScript (for point counter animation):**
```javascript
function animatePointsIncrement(from, to, duration = 500) {
  const start = performance.now();
  const delta = to - from;

  const animate = (currentTime) => {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);

    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(from + (delta * eased));

    updatePointsDisplay(current);

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };

  requestAnimationFrame(animate);
}
```

### 3.3 Progress Bar Animations

**Fill Animation (smooth, satisfying):**
```css
.progress-bar {
  position: relative;
  height: 8px;
  background: #e5e7eb;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #3b82f6 0%, #2563eb 100%);
  transition: width 400ms cubic-bezier(0.4, 0.0, 0.6, 1);
  position: relative;
}

/* Shimmer effect on progress */
.progress-fill::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.3) 50%,
    transparent 100%
  );
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

/* Goal achievement celebration */
.progress-bar.goal-achieved .progress-fill {
  animation: goal-pulse 600ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes goal-pulse {
  0%, 100% { transform: scaleY(1); }
  50% { transform: scaleY(1.5); }
}
```

### 3.4 View Transitions

**Calendar View Switching (Day → Week → Month):**
```css
/* Cross-fade with slight scale */
.view-enter {
  opacity: 0;
  transform: scale(0.98);
}

.view-enter-active {
  opacity: 1;
  transform: scale(1);
  transition: all 250ms cubic-bezier(0.4, 0.0, 0.2, 1);
}

.view-exit {
  opacity: 1;
  transform: scale(1);
}

.view-exit-active {
  opacity: 0;
  transform: scale(1.02);
  transition: all 250ms cubic-bezier(0.4, 0.0, 0.2, 1);
}
```

**Page Transitions (Navigation):**
```css
/* Slide + fade for major navigation */
.page-transition-enter {
  opacity: 0;
  transform: translateX(20px);
}

.page-transition-enter-active {
  opacity: 1;
  transform: translateX(0);
  transition: all 300ms cubic-bezier(0.0, 0.0, 0.2, 1);
}

.page-transition-exit {
  opacity: 1;
  transform: translateX(0);
}

.page-transition-exit-active {
  opacity: 0;
  transform: translateX(-20px);
  transition: all 300ms cubic-bezier(0.0, 0.0, 0.2, 1);
}
```

### 3.5 Modal & Dialog Animations

**Modal Entry/Exit:**
```css
/* Backdrop */
.modal-backdrop {
  background: rgba(0, 0, 0, 0);
  transition: background 200ms ease;
}

.modal-backdrop.active {
  background: rgba(0, 0, 0, 0.5);
}

/* Modal content */
.modal-content {
  opacity: 0;
  transform: scale(0.95) translateY(-10px);
  transition: all 200ms cubic-bezier(0.0, 0.0, 0.2, 1);
}

.modal-content.active {
  opacity: 1;
  transform: scale(1) translateY(0);
}
```

### 3.6 Micro-Interactions

**Button Press:**
```css
.button {
  transform: scale(1);
  transition: transform 100ms cubic-bezier(0.4, 0.0, 0.2, 1);
}

.button:active {
  transform: scale(0.96);
}

.button:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
```

**Checkbox Check Animation:**
```css
.checkbox {
  position: relative;
}

.checkbox-checkmark {
  stroke-dasharray: 20;
  stroke-dashoffset: 20;
  transition: stroke-dashoffset 200ms ease;
}

.checkbox.checked .checkbox-checkmark {
  stroke-dashoffset: 0;
}

/* Scale bounce on check */
.checkbox.checked::before {
  animation: checkbox-bounce 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes checkbox-bounce {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}
```

**Hover Card Expansion:**
```css
.task-card {
  transition: all 150ms cubic-bezier(0.4, 0.0, 0.2, 1);
}

.task-card:hover {
  transform: translateY(-2px);
  box-shadow:
    0 4px 6px rgba(0, 0, 0, 0.05),
    0 10px 15px rgba(0, 0, 0, 0.1);
}

.task-card-actions {
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  transition: all 200ms ease;
}

.task-card:hover .task-card-actions {
  max-height: 50px;
  opacity: 1;
}
```

### 3.7 Celebration Animations

**Streak Milestone Achievement:**
```css
.streak-celebration {
  animation:
    streak-bounce 600ms cubic-bezier(0.34, 1.56, 0.64, 1),
    streak-glow 1000ms ease-out;
}

@keyframes streak-bounce {
  0%, 100% { transform: scale(1); }
  25% { transform: scale(1.1) rotate(-5deg); }
  50% { transform: scale(1.2) rotate(0deg); }
  75% { transform: scale(1.1) rotate(5deg); }
}

@keyframes streak-glow {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(251, 146, 60, 0.7);
  }
  50% {
    box-shadow: 0 0 20px 10px rgba(251, 146, 60, 0);
  }
}
```

**Confetti Burst (Canvas/WebGL):**
```javascript
// Confetti particle system for major achievements
class ConfettiParticle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 8;
    this.vy = Math.random() * -10 - 5;
    this.gravity = 0.3;
    this.color = this.randomColor();
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.2;
    this.size = Math.random() * 8 + 4;
    this.life = 1.0;
  }

  randomColor() {
    const colors = ['#3b82f6', '#8b5cf6', '#059669', '#f59e0b', '#ef4444'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.rotation += this.rotationSpeed;
    this.life -= 0.01;
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = this.life;
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.fillStyle = this.color;
    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
    ctx.restore();
  }
}

function triggerConfetti(x, y, count = 50) {
  const particles = [];
  for (let i = 0; i < count; i++) {
    particles.push(new ConfettiParticle(x, y));
  }

  function animate() {
    // Clear, update, draw particles
    // Request next frame if particles still alive
  }

  requestAnimationFrame(animate);
}
```

### 3.8 Loading States

**Skeleton Screens (No Spinners):**
```css
.skeleton {
  background: linear-gradient(
    90deg,
    #e5e7eb 0%,
    #f3f4f6 50%,
    #e5e7eb 100%
  );
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s ease-in-out infinite;
}

@keyframes skeleton-loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* Task card skeleton */
.task-skeleton {
  height: 80px;
  border-radius: 8px;
  margin-bottom: 12px;
}
```

**Optimistic UI Updates:**
```javascript
// Complete task immediately (optimistic)
function completeTask(taskId) {
  // 1. Update UI immediately
  updateTaskUI(taskId, { completed: true });
  animateCompletion(taskId);

  // 2. Send to backend
  api.completeTask(taskId)
    .catch(error => {
      // 3. Rollback if fails
      updateTaskUI(taskId, { completed: false });
      showErrorToast('Failed to complete task');
    });
}
```

### 3.9 Reduced Motion Support

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  /* Keep essential feedback, just faster */
  .task-card.completed {
    transition: background 100ms linear;
  }
}
```

---

## 4. COMPREHENSIVE DESIGN SYSTEM

### 4.1 Color Palette (Dark + Light Modes)

**Light Mode:**
```css
:root {
  /* Base Colors */
  --color-bg-primary: #ffffff;
  --color-bg-secondary: #f9fafb;
  --color-bg-tertiary: #f3f4f6;

  --color-text-primary: #111827;
  --color-text-secondary: #4b5563;
  --color-text-tertiary: #9ca3af;

  --color-border: #e5e7eb;
  --color-border-hover: #d1d5db;

  /* Functional Colors */
  --color-primary: #2563eb;
  --color-primary-hover: #1d4ed8;
  --color-primary-bg: #eff6ff;

  --color-success: #059669;
  --color-success-hover: #047857;
  --color-success-bg: #f0fdf4;

  --color-warning: #f59e0b;
  --color-warning-hover: #d97706;
  --color-warning-bg: #fffbeb;

  --color-error: #dc2626;
  --color-error-hover: #b91c1c;
  --color-error-bg: #fef2f2;

  /* Mode-Specific Accents */
  --color-point-mode: #f59e0b;       /* Gold/amber */
  --color-schedule-mode: #2563eb;    /* Blue */
  --color-hybrid-mode: #8b5cf6;      /* Purple */

  /* Task States */
  --color-task-scheduled: #2563eb;
  --color-task-overdue: #dc2626;
  --color-task-bonus: #8b5cf6;
  --color-task-completed: #059669;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.1);
}
```

**Dark Mode:**
```css
:root[data-theme="dark"] {
  /* Base Colors */
  --color-bg-primary: #0f172a;
  --color-bg-secondary: #1e293b;
  --color-bg-tertiary: #334155;

  --color-text-primary: #f1f5f9;
  --color-text-secondary: #cbd5e1;
  --color-text-tertiary: #64748b;

  --color-border: #334155;
  --color-border-hover: #475569;

  /* Functional Colors (slightly adjusted for dark) */
  --color-primary: #3b82f6;
  --color-primary-hover: #60a5fa;
  --color-primary-bg: #1e3a8a;

  --color-success: #10b981;
  --color-success-hover: #34d399;
  --color-success-bg: #064e3b;

  --color-warning: #fbbf24;
  --color-warning-hover: #fcd34d;
  --color-warning-bg: #78350f;

  --color-error: #f87171;
  --color-error-hover: #fca5a5;
  --color-error-bg: #7f1d1d;

  /* Mode-Specific Accents */
  --color-point-mode: #fbbf24;
  --color-schedule-mode: #3b82f6;
  --color-hybrid-mode: #a78bfa;

  /* Task States */
  --color-task-scheduled: #3b82f6;
  --color-task-overdue: #f87171;
  --color-task-bonus: #a78bfa;
  --color-task-completed: #10b981;

  /* Shadows (more subtle in dark mode) */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.4);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.5);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.6);
}
```

**Auto-Switch Based on System Preference:**
```javascript
// Detect system theme preference
const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');

function updateTheme(isDark) {
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
}

// Initial
updateTheme(darkModeQuery.matches);

// Listen for changes
darkModeQuery.addEventListener('change', (e) => {
  updateTheme(e.matches);
});
```

### 4.2 Typography Scale

**Font Stack:**
```css
:root {
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
               "Helvetica Neue", Arial, sans-serif;
  --font-mono: "SF Mono", Monaco, Consolas, "Liberation Mono",
               "Courier New", monospace;

  /* Type Scale (1.25 ratio) */
  --text-xs: 0.75rem;      /* 12px */
  --text-sm: 0.875rem;     /* 14px */
  --text-base: 1rem;       /* 16px */
  --text-lg: 1.125rem;     /* 18px */
  --text-xl: 1.25rem;      /* 20px */
  --text-2xl: 1.5rem;      /* 24px */
  --text-3xl: 1.875rem;    /* 30px */
  --text-4xl: 2.25rem;     /* 36px */

  /* Line Heights */
  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.75;

  /* Font Weights */
  --weight-normal: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;

  /* Letter Spacing */
  --tracking-tight: -0.02em;
  --tracking-normal: 0;
  --tracking-wide: 0.01em;
}
```

**Typography Classes:**
```css
.text-display {
  font-size: var(--text-4xl);
  font-weight: var(--weight-bold);
  letter-spacing: var(--tracking-tight);
  line-height: var(--leading-tight);
}

.text-heading-1 {
  font-size: var(--text-3xl);
  font-weight: var(--weight-bold);
  letter-spacing: var(--tracking-tight);
  line-height: var(--leading-tight);
}

.text-heading-2 {
  font-size: var(--text-2xl);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-normal);
}

.text-heading-3 {
  font-size: var(--text-xl);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-normal);
}

.text-body {
  font-size: var(--text-base);
  font-weight: var(--weight-normal);
  line-height: var(--leading-normal);
}

.text-body-sm {
  font-size: var(--text-sm);
  font-weight: var(--weight-normal);
  line-height: var(--leading-normal);
}

.text-caption {
  font-size: var(--text-xs);
  font-weight: var(--weight-normal);
  line-height: var(--leading-normal);
  letter-spacing: var(--tracking-wide);
  color: var(--color-text-tertiary);
}

.text-mono {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
}
```

### 4.3 Spacing System (8pt Grid)

```css
:root {
  --space-0: 0;
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  --space-24: 6rem;     /* 96px */
}
```

**Usage Guidelines:**
- `space-1`: Tight internal padding (icons, small buttons)
- `space-2`: Related elements (icon + text, form labels)
- `space-3`: Card internal padding
- `space-4`: Standard component padding
- `space-6`: Section separation
- `space-8`: Major section separation
- `space-12+`: Page-level margins

### 4.4 Border Radius System

```css
:root {
  --radius-sm: 0.25rem;   /* 4px - small elements */
  --radius-md: 0.375rem;  /* 6px - buttons, inputs */
  --radius-lg: 0.5rem;    /* 8px - cards */
  --radius-xl: 0.75rem;   /* 12px - modals */
  --radius-2xl: 1rem;     /* 16px - major containers */
  --radius-full: 9999px;  /* pills, avatars */
}
```

### 4.5 Component Library Overview

**Atomic Components:**

1. **Button**
   - Primary (main actions)
   - Secondary (alternative actions)
   - Tertiary (low emphasis)
   - Danger (destructive)
   - Icon button
   - Sizes: sm, md, lg

2. **Input**
   - Text input
   - Number input
   - Search input
   - Textarea
   - States: default, focus, error, disabled

3. **Checkbox & Radio**
   - Standard checkbox
   - Task completion checkbox (custom)
   - Radio buttons for mode selection

4. **Select/Dropdown**
   - Native select (simple cases)
   - Custom dropdown (complex cases)
   - Multi-select

5. **Progress Indicators**
   - Linear progress bar
   - Circular progress (rare)
   - Skeleton loaders

6. **Toast/Snackbar**
   - Success
   - Error
   - Warning
   - Info
   - Auto-dismiss timers

**Compound Components:**

1. **Task Card**
   - Scheduled variant
   - Bonus variant
   - Completed variant
   - Overdue variant
   - Expandable with actions

2. **Calendar Cell**
   - Day cell
   - Week summary
   - Month day
   - Hover states
   - Selection states

3. **Stat Widget**
   - Streak counter
   - Point meter
   - Completion percentage
   - Animated numbers

4. **Modal/Dialog**
   - Standard modal
   - Confirmation dialog
   - Form modal
   - Full-screen modal (settings)

5. **Sidebar Item**
   - Navigation link
   - Active state
   - Collapsed state
   - Icon + label

**Layout Components:**

1. **Container**
   - Max-width constraining
   - Responsive padding

2. **Grid**
   - Flexible grid system
   - Calendar grid
   - Stats dashboard grid

3. **Stack**
   - Vertical spacing
   - Horizontal spacing

4. **Sidebar Layout**
   - Collapsible sidebar
   - Main content area
   - Responsive behavior

### 4.6 Icon System

**Icon Library:** [Lucide Icons](https://lucide.dev/) or [Heroicons](https://heroicons.com/)

**Sizes:**
```css
.icon-xs { width: 12px; height: 12px; }
.icon-sm { width: 16px; height: 16px; }
.icon-md { width: 20px; height: 20px; }
.icon-lg { width: 24px; height: 24px; }
.icon-xl { width: 32px; height: 32px; }
```

**Icon Usage:**
- Navigation: 20px (md)
- Buttons: 16px (sm) for small buttons, 20px (md) for standard
- Task cards: 16px (sm)
- Status indicators: 12px (xs)
- Headers: 24px (lg)

**Custom Icons Needed:**
- Cleaning-specific icons (mop, vacuum, sponge, etc.)
- Mode indicators (point badge, calendar, hybrid)
- Achievement badges

---

## 5. DETAILED SCREEN MOCKUPS

### 5.1 Calendar Day View (Main Interface)

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [●●●]  Cleaning Tracker                                                          [_] [□] [×]    │
├────────────────┬────────────────────────────────────────────────────────────────────────────────┤
│                │                                                                                 │
│  SIDEBAR       │  ┌─────────────────────────────────────────────────────────────────────────┐  │
│  ────────      │  │  THURSDAY, OCTOBER 9, 2025          [Day] [Week] [Month]    ⚙️  📊  ≡  │  │
│                │  └─────────────────────────────────────────────────────────────────────────┘  │
│  [Avatar]      │                                                                                 │
│  Alex Johnson  │  ┌─────────────────────────────────────────────────────────────────────────┐  │
│  45/60 pts     │  │  MODE: ◈ Hybrid Tracking                                                │  │
│  Streak: 3 🔥  │  │                                                                         │  │
│                │  │  Progress Today:  ████████████████░░░░  75%  (45/60 points)            │  │
│  ──────────    │  │  Required Tasks:  ✓✓○  2/3 complete                                    │  │
│                │  └─────────────────────────────────────────────────────────────────────────┘  │
│  📅 Calendar   │                                                                                 │
│   ● Today      │  ┌─────────────────────────────────────────────────────────────────────────┐  │
│   ○ This Week  │  │  SCHEDULED (must complete today)                                        │  │
│                │  │  ─────────────────────────────────────────────────────────────          │  │
│  📊 Progress   │  │                                                                         │  │
│                │  │  ✓ Vacuum living room                                          20 pts  │  │
│  📋 Chores     │  │    Completed at 10:30 AM                                               │  │
│                │  │    [View Details] [Edit] [Reschedule]                                  │  │
│  ⚙️ Settings   │  │                                                                         │  │
│                │  │  ─────────────────────────────────────────────────────────────          │  │
│  ──────────    │  │                                                                         │  │
│                │  │  ✓ Wipe kitchen counters                                       10 pts  │  │
│  QUICK STATS   │  │    Completed at 11:45 AM                                               │  │
│  ──────────    │  │    [View Details] [Edit] [Reschedule]                                  │  │
│                │  │                                                                         │  │
│  This Week     │  │  ─────────────────────────────────────────────────────────────          │  │
│  180/360 pts   │  │                                                                         │  │
│  ██████░░░     │  │  ⬡ Clean bathroom                                              25 pts  │  │
│                │  │    Every 3 days • Due today • Last done Oct 6                          │  │
│  This Month    │  │                                                                         │  │
│  410/1800 pts  │  │    [✓ Mark Complete]  [Edit]  [Skip Today]                             │  │
│  ███░░░░░░     │  │                                                                         │  │
│                │  └─────────────────────────────────────────────────────────────────────────┘  │
│  [+ Quick Add] │                                                                                 │
│                │  ┌─────────────────────────────────────────────────────────────────────────┐  │
│                │  │  BONUS OPPORTUNITIES (optional)                                         │  │
│                │  │  ─────────────────────────────────────────────────────────────          │  │
│                │  │                                                                         │  │
│                │  │  ⬡ Organize closet                        15 pts   [✓ Complete]        │  │
│                │  │  ⬡ Dust shelves                           10 pts   [✓ Complete]        │  │
│                │  │  ⬡ Mop kitchen floor                      20 pts   [✓ Complete]        │  │
│                │  │  ⬡ Clean windows                          15 pts   [✓ Complete]        │  │
│                │  │  ⬡ Vacuum stairs                          15 pts   [✓ Complete]        │  │
│                │  │                                                                         │  │
│                │  │  + Add custom task for today                                            │  │
│                │  │                                                                         │  │
│                │  └─────────────────────────────────────────────────────────────────────────┘  │
│                │                                                                                 │
└────────────────┴─────────────────────────────────────────────────────────────────────────────────┘
```

**Interaction Details:**
- **Hover on Task Card:** Reveals action buttons (Edit, Reschedule, etc.)
- **Click Checkbox:** Animates completion (see animation spec)
- **Right-Click Task:** Context menu appears
- **Drag Task:** Can reorder within section
- **Keyboard:** J/K to navigate, Space to complete focused task

### 5.2 Calendar Week View

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [●●●]  Cleaning Tracker                                                          [_] [□] [×]    │
├────────────────┬────────────────────────────────────────────────────────────────────────────────┤
│                │                                                                                 │
│  [Sidebar]     │  ┌─────────────────────────────────────────────────────────────────────────┐  │
│                │  │  WEEK OF OCT 6-12, 2025             [Day] [Week] [Month]    ⚙️  📊  ≡  │  │
│  [Same as      │  └─────────────────────────────────────────────────────────────────────────┘  │
│   Day View]    │                                                                                 │
│                │  ┌─────────────────────────────────────────────────────────────────────────┐  │
│                │  │  MODE: ◈ Hybrid Tracking              Weekly: 180/360 pts  (50%)        │  │
│                │  └─────────────────────────────────────────────────────────────────────────┘  │
│                │                                                                                 │
│                │  ┌───────────────────────────────────────────────────────────────────────────┐│
│                │  │                                                                           ││
│                │  │   MON 6      TUE 7      WED 8      THU 9      FRI 10     SAT 11  SUN 12  ││
│                │  │  ───────────────────────────────────────────────────────────────────────  ││
│                │  │                                                                           ││
│                │  │   65/60      40/60      15/60       0/60       0/60       0/60     0/60  ││
│                │  │  ████████▓  ███████░░   ███░░░░    ░░░░░░     ░░░░░░     ░░░░░░   ░░░░  ││
│                │  │   108%        67%        25%         0%         0%         0%       0%   ││
│                │  │                                                                           ││
│                │  │  ✓✓✓✓       ✓✓○        ✓○○        ○○○        ○○         ○           ○    ││
│                │  │  4/3 tasks  2/3 tasks  1/3 tasks  0/3 tasks  0/2 tasks  0/1 task  0/0    ││
│                │  │                                        ↑                                  ││
│                │  │  [Past]     [Past]     [Past]      [Today]    [Future]  [Future] [Future]││
│                │  │                                                                           ││
│                │  └───────────────────────────────────────────────────────────────────────────┘│
│                │                                                                                 │
│                │  ┌─────────────────────────────────────────────────────────────────────────┐  │
│                │  │  SELECTED DAY: THURSDAY, OCT 9                                          │  │
│                │  │  ─────────────────────────────────────────────────────────────          │  │
│                │  │                                                                         │  │
│                │  │  Scheduled:                                                             │  │
│                │  │  ⬡ Clean bathroom                                              25 pts  │  │
│                │  │  ⬡ Vacuum bedrooms                                             20 pts  │  │
│                │  │  ⬡ Wipe counters                                               10 pts  │  │
│                │  │                                                                         │  │
│                │  │  [Click day to view full details] [→ Go to Day View]                   │  │
│                │  │                                                                         │  │
│                │  └─────────────────────────────────────────────────────────────────────────┘  │
│                │                                                                                 │
│                │  ┌─────────────────────────────────────────────────────────────────────────┐  │
│                │  │  WEEK SUMMARY                                                           │  │
│                │  │  ─────────────────────────────────────────────────────────────          │  │
│                │  │                                                                         │  │
│                │  │  Total Points: 120/360                  Required Tasks: 7/15            │  │
│                │  │  Bonus Tasks Completed: 3 (+25 pts)     Over-Goal Days: 1               │  │
│                │  │  Current Streak: 3 days 🔥               Best Day: Monday (65 pts)      │  │
│                │  │                                                                         │  │
│                │  └─────────────────────────────────────────────────────────────────────────┘  │
│                │                                                                                 │
└────────────────┴─────────────────────────────────────────────────────────────────────────────────┘
```

**Interaction Details:**
- **Click Day:** Selects day, shows tasks in panel below
- **Double-Click Day:** Opens full day view
- **Hover Day:** Tooltip shows quick summary
- **Arrow Keys:** Navigate between days
- **Click Progress Bar:** Tooltip shows breakdown

### 5.3 Progress Dashboard

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [●●●]  Cleaning Tracker                                                          [_] [□] [×]    │
├────────────────┬────────────────────────────────────────────────────────────────────────────────┤
│                │                                                                                 │
│  [Sidebar]     │  ┌─────────────────────────────────────────────────────────────────────────┐  │
│                │  │  PROGRESS OVERVIEW                                      ⚙️  📊  ≡        │  │
│                │  └─────────────────────────────────────────────────────────────────────────┘  │
│                │                                                                                 │
│                │  ┌─────────────────────────┬─────────────────────────┬───────────────────────┐│
│                │  │  CURRENT STREAK         │  BEST STREAK            │  TOTAL POINTS         ││
│                │  │                         │                         │                       ││
│                │  │        🔥               │        🏆               │         ⭐            ││
│                │  │        3                │        6                │       1,240           ││
│                │  │       days              │       days              │      all time         ││
│                │  │                         │  (Oct 1-6, 2025)        │                       ││
│                │  │  [Keep it going!]       │                         │  [View Breakdown]     ││
│                │  │                         │                         │                       ││
│                │  └─────────────────────────┴─────────────────────────┴───────────────────────┘│
│                │                                                                                 │
│                │  ┌───────────────────────────────────────────────────────────────────────────┐│
│                │  │  POINTS OVER TIME                    [Last 7 Days] [This Month] [All Time] ││
│                │  │  ────────────────────────────────────────────────────────────────────      ││
│                │  │                                                                           ││
│                │  │   80 ┤                       ●                                            ││
│                │  │      │                                                                    ││
│                │  │   60 ┤  ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┼ ─ ─ ─ ─  Daily Goal (60)                 ││
│                │  │      │           ●     ●     │     ●                                      ││
│                │  │   40 ┤      ●    │     │     │     │                                      ││
│                │  │      │      │    │     │     │     │                                      ││
│                │  │   20 ┤      │    │     │     │     │                                      ││
│                │  │      │      │    │     │     │     │                                      ││
│                │  │    0 └──────┴────┴─────┴─────┴─────┴────────────                         ││
│                │  │        MON  TUE  WED   THU   FRI   SAT   SUN                             ││
│                │  │                                ↑                                          ││
│                │  │                             Today                                         ││
│                │  │                                                                           ││
│                │  │  Avg per day: 36 pts    Highest: 65 pts (Mon)    Lowest: 0 pts (Thu)     ││
│                │  │                                                                           ││
│                │  └───────────────────────────────────────────────────────────────────────────┘│
│                │                                                                                 │
│                │  ┌────────────────────────────────┬──────────────────────────────────────────┐│
│                │  │  TOP CHORES (This Month)       │  COMPLETION RATE                         ││
│                │  │  ────────────────────────────  │  ──────────────────────────────────────  ││
│                │  │                                │                                          ││
│                │  │  Vacuum living room            │  Required Tasks                          ││
│                │  │  ████████████░░  12 times      │  ███████████████████░  78%  (23/30)      ││
│                │  │  240 pts earned                │                                          ││
│                │  │                                │  Bonus Tasks                             ││
│                │  │  Wipe kitchen counters         │  █████░░░░░░░░░░░░░░  33%  (5/15)        ││
│                │  │  ███████████░░░  11 times      │                                          ││
│                │  │  110 pts earned                │  Overall                                 ││
│                │  │                                │  ████████████░░░░░░░  62%  (28/45)       ││
│                │  │  Clean bathroom                │                                          ││
│                │  │  ████████░░░░░░  6 times       │  [View All Stats]                        ││
│                │  │  150 pts earned                │                                          ││
│                │  │                                │                                          ││
│                │  │  Mop kitchen floor             │                                          ││
│                │  │  ██████░░░░░░░░  5 times       │                                          ││
│                │  │  100 pts earned                │                                          ││
│                │  │                                │                                          ││
│                │  │  [View All Chores]             │                                          ││
│                │  │                                │                                          ││
│                │  └────────────────────────────────┴──────────────────────────────────────────┘│
│                │                                                                                 │
└────────────────┴─────────────────────────────────────────────────────────────────────────────────┘
```

**Interaction Details:**
- **Hover on Graph:** Tooltip shows exact values
- **Click Time Period Tabs:** Graph animates to show different data
- **Click "View Breakdown":** Opens modal with detailed point history
- **Click Chore Name:** Opens chore detail view

### 5.4 Settings (Mode Selection)

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [●●●]  Cleaning Tracker                                                          [_] [□] [×]    │
├────────────────┬────────────────────────────────────────────────────────────────────────────────┤
│                │                                                                                 │
│  [Sidebar]     │  ┌─────────────────────────────────────────────────────────────────────────┐  │
│                │  │  SETTINGS                                               ⚙️                │  │
│                │  └─────────────────────────────────────────────────────────────────────────┘  │
│                │                                                                                 │
│                │  ┌───────────────┬───────────────────────────────────────────────────────────┐│
│                │  │  SIDEBAR      │  CONTENT                                                  ││
│                │  │               │                                                           ││
│                │  │  General      │  ┌─────────────────────────────────────────────────────┐ ││
│                │  │  ● Tracking   │  │  TRACKING MODE                                      │ ││
│                │  │  Appearance   │  │  ────────────────────────────────────────────────   │ ││
│                │  │  Notifications│  │                                                     │ ││
│                │  │  Data & Sync  │  │  Choose how you want to track your cleaning:       │ ││
│                │  │  Advanced     │  │                                                     │ ││
│                │  │               │  │  ┌───────────────────────────────────────────────┐ │ ││
│                │  │               │  │  │  ○ Point Mode                                 │ │ ││
│                │  │               │  │  │     Track cleaning through point accumulation │ │ ││
│                │  │               │  │  │                                               │ │ ││
│                │  │               │  │  │     • Focus on daily/weekly point goals       │ │ ││
│                │  │               │  │  │     • Complete any chore, any time            │ │ ││
│                │  │               │  │  │     • Gamified progress system                │ │ ││
│                │  │               │  │  └───────────────────────────────────────────────┘ │ ││
│                │  │               │  │                                                     │ ││
│                │  │               │  │  ┌───────────────────────────────────────────────┐ │ ││
│                │  │               │  │  │  ○ Schedule Mode                              │ │ ││
│                │  │               │  │  │     Track specific chores on specific days    │ │ ││
│                │  │               │  │  │                                               │ │ ││
│                │  │               │  │  │     • Follow a structured routine             │ │ ││
│                │  │               │  │  │     • See what's due each day                 │ │ ││
│                │  │               │  │  │     • Simple task completion tracking         │ │ ││
│                │  │               │  │  └───────────────────────────────────────────────┘ │ ││
│                │  │               │  │                                                     │ ││
│                │  │               │  │  ┌───────────────────────────────────────────────┐ │ ││
│                │  │               │  │  │  ● Hybrid Mode (RECOMMENDED)                  │ │ ││
│                │  │               │  │  │     Combine scheduled chores with bonus       │ │ ││
│                │  │               │  │  │                                               │ │ ││
│                │  │               │  │  │     • Required tasks appear on scheduled days │ │ ││
│                │  │               │  │  │     • Earn bonus points with extra chores     │ │ ││
│                │  │               │  │  │     • Flexible yet structured                 │ │ ││
│                │  │               │  │  └───────────────────────────────────────────────┘ │ ││
│                │  │               │  │                                                     │ ││
│                │  │               │  │  [Switch Mode]                                      │ ││
│                │  │               │  │                                                     │ ││
│                │  │               │  └─────────────────────────────────────────────────────┘ ││
│                │  │               │                                                           ││
│                │  └───────────────┴───────────────────────────────────────────────────────────┘│
│                │                                                                                 │
└────────────────┴─────────────────────────────────────────────────────────────────────────────────┘
```

### 5.5 Quick Entry Window (Global Hotkey)

```
                              ┌───────────────────────────────────────┐
                              │ Quick Add Task         Cmd+Shift+C    │
                              ├───────────────────────────────────────┤
                              │                                       │
                              │  Search or create task...             │
                              │  ┌─────────────────────────────────┐ │
                              │  │ clean bat█                       │ │
                              │  └─────────────────────────────────┘ │
                              │                                       │
                              │  Results:                             │
                              │  ─────────────────────────────────   │
                              │                                       │
                              │  ⬡ Clean bathroom            25 pts  │
                              │    Due today • Every 3 days           │
                              │    [✓ Mark Complete]                  │
                              │                                       │
                              │  ⬡ Clean bathtub             15 pts  │
                              │    Bonus task • Last done Oct 2       │
                              │    [✓ Mark Complete]                  │
                              │                                       │
                              │  ──────────────────────────────────  │
                              │                                       │
                              │  + Create new task: "clean bat"       │
                              │                                       │
                              │  ──────────────────────────────────  │
                              │                                       │
                              │  Esc to cancel                        │
                              │                                       │
                              └───────────────────────────────────────┘
                                        ↑
                                  Centered overlay
                                  Blurred background
                                  Spotlight-style interaction
                                  Fuzzy search
```

**Keyboard Navigation:**
- Type to search
- ↑/↓ to navigate results
- Enter to complete selected task
- Cmd+Enter to create new
- Esc to dismiss

---

## 6. RESPONSIVE BEHAVIOR

### 6.1 Window Size Breakpoints

**< 1024px (Minimum):**
- Sidebar collapsed to icons only (60px)
- Single-column layouts
- Reduced padding/margins
- Hide non-essential info
- Mobile-like experience

**1024-1440px (Standard):**
- Default layouts
- Sidebar visible (240px)
- Standard padding
- Comfortable experience

**1440-1920px (Comfortable):**
- Increased whitespace
- Multi-column where beneficial (Progress view)
- Larger font sizes available
- More info visible at once

**> 1920px (Spacious):**
- Maximum width containers with margins
- Optional multi-pane views
- Data-dense visualizations
- Advanced layout options

### 6.2 Sidebar Responsive Behavior

**Auto-Collapse Rules:**
```javascript
const SIDEBAR_BREAKPOINT = 1024;

function handleResize() {
  const width = window.innerWidth;

  if (width < SIDEBAR_BREAKPOINT) {
    collapseSidebar();
  } else {
    expandSidebar();
  }
}

// But respect user preference if manually toggled
```

**Collapsed Sidebar (60px):**
```
┌──────┐
│      │
│  [A] │  ← Avatar
│      │
│ ──── │
│      │
│  📅  │  ← Calendar icon
│      │
│  📊  │  ← Progress icon
│      │
│  📋  │  ← Chores icon
│      │
│  ⚙️  │  ← Settings icon
│      │
│ ──── │
│      │
│  +   │  ← Quick add
│      │
└──────┘
```

**Tooltip on Hover:**
```
┌──────┐     ┌──────────────┐
│      │     │ Calendar     │
│  📅  │────→│              │
│      │     └──────────────┘
└──────┘
```

### 6.3 Content Area Responsive Layouts

**Day View:**
- < 1024px: Single column, scrollable
- >= 1024px: Standard layout
- >= 1440px: Optional two-column (scheduled | bonus)

**Week View:**
- < 1024px: Vertical list of days instead of horizontal
- >= 1024px: Standard horizontal week
- >= 1920px: Show two weeks at once

**Progress Dashboard:**
- < 1024px: Stacked cards, single column
- 1024-1440px: 2-column grid
- >= 1440px: 3-column grid with larger visualizations

---

## 7. ACCESSIBILITY

### 7.1 Keyboard Navigation (Full Map)

**Global:**
```
Tab / Shift+Tab           Navigate focusable elements
Esc                       Close modals/dialogs, cancel actions
Cmd/Ctrl + /              Open command palette (searchable actions)
Cmd/Ctrl + ,              Open settings
Cmd/Ctrl + Shift + C      Quick task entry (global)
```

**Navigation:**
```
Cmd/Ctrl + 1              Calendar view
Cmd/Ctrl + 2              Progress view
Cmd/Ctrl + 3              Chores view
Cmd/Ctrl + 4              Settings view
Cmd/Ctrl + B              Toggle sidebar
```

**Calendar:**
```
←/→                       Previous/next day (day view)
Shift + ←/→              Previous/next week (week view)
Cmd/Ctrl + ←/→           Previous/next month (month view)
T                         Jump to today
1/2/3                     Switch to day/week/month view
```

**Task List:**
```
J / ↓                     Next task
K / ↑                     Previous task
Space                     Complete/uncomplete focused task
Enter                     Open focused task details
E                         Edit focused task
N                         New task
Delete / Backspace       Archive focused task (with confirm)
Cmd/Ctrl + D             Duplicate focused task
```

**Forms/Dialogs:**
```
Tab / Shift+Tab           Navigate fields
Enter                     Submit form / primary action
Esc                       Cancel / close
```

### 7.2 Screen Reader Support

**ARIA Landmarks:**
```html
<nav aria-label="Main navigation">
  <!-- Sidebar navigation -->
</nav>

<main aria-label="Main content">
  <!-- Primary content area -->
</main>

<aside aria-label="Quick stats">
  <!-- Sidebar stats widget -->
</aside>
```

**Live Regions (for dynamic updates):**
```html
<!-- Points update announcement -->
<div
  role="status"
  aria-live="polite"
  aria-atomic="true"
  class="sr-only"
>
  Task completed. You now have 45 out of 60 points.
</div>

<!-- Streak achievement -->
<div
  role="alert"
  aria-live="assertive"
  aria-atomic="true"
>
  Congratulations! You've reached a 7-day streak!
</div>
```

**Task Card Accessibility:**
```html
<div
  role="article"
  aria-labelledby="task-title-123"
  aria-describedby="task-details-123"
>
  <h3 id="task-title-123">Clean bathroom</h3>
  <p id="task-details-123">
    25 points. Scheduled for today. Every 3 days. Last completed October 6.
  </p>

  <button
    aria-label="Mark 'Clean bathroom' as complete"
    aria-pressed="false"
  >
    Complete
  </button>
</div>
```

**Progress Bar Accessibility:**
```html
<div
  role="progressbar"
  aria-valuenow="45"
  aria-valuemin="0"
  aria-valuemax="60"
  aria-label="Daily progress"
>
  <div class="progress-fill" style="width: 75%"></div>
</div>
<span class="sr-only">45 out of 60 points. 75% complete.</span>
```

### 7.3 Color Contrast & High Contrast Mode

**WCAG AA Compliance:**
- Normal text: 4.5:1 contrast ratio minimum
- Large text (18px+): 3:1 contrast ratio minimum
- Interactive elements: 3:1 against adjacent colors

**High Contrast Mode (Windows/macOS):**
```css
@media (prefers-contrast: high) {
  :root {
    --color-text-primary: #000000;
    --color-bg-primary: #ffffff;
    --color-border: #000000;
    --color-primary: #0000ff;
  }

  /* Thicker borders for better definition */
  .task-card {
    border-width: 3px;
  }

  /* Remove subtle shadows */
  * {
    box-shadow: none !important;
  }
}
```

### 7.4 Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  /* Keep essential state changes visible, just instant */
  .task-card.completed {
    transition: background-color 100ms linear;
  }

  /* Skip confetti and celebration animations */
  .confetti,
  .celebration {
    display: none !important;
  }
}
```

### 7.5 Focus Indicators

```css
/* Custom focus ring (more visible than default) */
:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
  border-radius: 4px;
}

/* Skip link (for keyboard users) */
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: var(--color-primary);
  color: white;
  padding: 8px;
  text-decoration: none;
  z-index: 100;
}

.skip-link:focus {
  top: 0;
}
```

---

## 8. IMPLEMENTATION RECOMMENDATIONS

### 8.1 Technology Stack

**Recommended Framework:**
```
Electron + React + TypeScript
├── Electron (v28+)          Desktop app framework
├── React (v18+)             UI framework
├── TypeScript (v5+)         Type safety
├── Vite                     Build tool (fast HMR)
└── Electron Builder         Packaging/distribution
```

**Why This Stack:**
- **Electron:** Cross-platform desktop with native OS integration
- **React:** Component-based, large ecosystem, great DX
- **TypeScript:** Catch errors early, better refactoring
- **Vite:** Lightning-fast development, modern build tool

**Alternative Consideration:**
```
Tauri + Svelte/React
└── Tauri: Lighter than Electron (uses system WebView)
    Pros: Smaller bundle, lower memory
    Cons: Less mature, some platform inconsistencies
```

### 8.2 UI Component Libraries

**Recommended: shadcn/ui + Radix UI**
```
Why:
✓ Unstyled primitives (full design control)
✓ Excellent accessibility (ARIA, keyboard nav)
✓ Copy-paste components (own your code)
✓ Tailwind CSS integration
✓ TypeScript support
✓ Active development

Install:
npx shadcn-ui@latest init
npx shadcn-ui@latest add button
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add dropdown-menu
...etc
```

**Alternative: Mantine**
```
Why:
✓ More batteries-included
✓ Built-in dark mode
✓ Comprehensive components
✓ Great documentation

Consideration:
✗ Less design freedom (more opinionated)
✗ Harder to match exact design
```

**What NOT to Use:**
- Material UI (too opinionated, hard to customize)
- Ant Design (too enterprise-y, doesn't match aesthetic)
- Bootstrap (dated, not modern enough)

### 8.3 Animation Libraries

**Recommended: Framer Motion**
```javascript
import { motion, AnimatePresence } from 'framer-motion';

// Task completion animation
<motion.div
  initial={{ scale: 1 }}
  animate={{ scale: 0.95 }}
  transition={{ duration: 0.1 }}
  whileTap={{ scale: 0.95 }}
>
  <TaskCard />
</motion.div>

// Page transitions
<AnimatePresence mode="wait">
  <motion.div
    key={currentView}
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.25 }}
  >
    {currentView}
  </motion.div>
</AnimatePresence>

// Progress bar
<motion.div
  className="progress-fill"
  initial={{ width: prevProgress }}
  animate={{ width: currentProgress }}
  transition={{ duration: 0.4, ease: [0.4, 0.0, 0.6, 1] }}
/>
```

**Why Framer Motion:**
- Declarative API (easy to read/write)
- Excellent performance (uses transforms)
- Built-in gesture support (drag, hover, tap)
- Layout animations (magic move)
- Server-safe (SSR compatible)

**Alternative: React Spring**
```javascript
// More physics-based, spring animations
// Use if you want more natural motion
```

### 8.4 State Management

**Recommended: Zustand + React Query**
```javascript
// Zustand for UI state
import create from 'zustand';

const useAppStore = create((set) => ({
  sidebarOpen: true,
  currentView: 'calendar',
  selectedDate: new Date(),

  toggleSidebar: () => set((state) => ({
    sidebarOpen: !state.sidebarOpen
  })),

  setView: (view) => set({ currentView: view }),
  setDate: (date) => set({ selectedDate: date }),
}));

// React Query for server state
import { useQuery, useMutation } from '@tanstack/react-query';

function useTasks(date) {
  return useQuery({
    queryKey: ['tasks', date],
    queryFn: () => fetchTasks(date),
  });
}

function useCompleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: completeTask,
    onSuccess: () => {
      queryClient.invalidateQueries(['tasks']);
    },
  });
}
```

**Why This Combo:**
- Zustand: Minimal boilerplate, simple API, no providers
- React Query: Cache management, automatic refetch, optimistic updates
- Together: Clean separation of UI state vs server state

### 8.5 Data Persistence

**Local-First Architecture:**
```
SQLite (via better-sqlite3 in Electron main process)
├── Advantages:
│   ✓ Fast, reliable, battle-tested
│   ✓ SQL queries (complex analytics)
│   ✓ ACID transactions
│   ✓ Single file (easy backup)
│   ✓ Works offline by default
│
├── Schema:
│   tasks:
│     - id, name, points, schedule_type, recurrence, ...
│   completions:
│     - id, task_id, completed_at, notes, ...
│   settings:
│     - key, value (JSON)
│
└── IPC Communication:
    Renderer → Main (via contextBridge)
    Main executes SQL → Returns results
```

**Alternative: IndexedDB (browser-based)**
```javascript
// Use Dexie.js wrapper
import Dexie from 'dexie';

const db = new Dexie('CleaningTracker');
db.version(1).stores({
  tasks: '++id, name, points, scheduleType',
  completions: '++id, taskId, completedAt',
  settings: 'key',
});

// Good if you want web version too
// Less powerful than SQLite for complex queries
```

### 8.6 File Structure

```
cleaning-tracker/
├── electron/
│   ├── main.ts              # Electron main process
│   ├── preload.ts           # Context bridge
│   └── ipc/                 # IPC handlers
│       ├── tasks.ts
│       ├── settings.ts
│       └── analytics.ts
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn components
│   │   │   ├── button.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── ...
│   │   ├── tasks/
│   │   │   ├── TaskCard.tsx
│   │   │   ├── TaskList.tsx
│   │   │   └── QuickEntry.tsx
│   │   ├── calendar/
│   │   │   ├── DayView.tsx
│   │   │   ├── WeekView.tsx
│   │   │   └── MonthView.tsx
│   │   └── layout/
│   │       ├── Sidebar.tsx
│   │       ├── Header.tsx
│   │       └── AppLayout.tsx
│   ├── views/
│   │   ├── CalendarView.tsx
│   │   ├── ProgressView.tsx
│   │   ├── ChoresView.tsx
│   │   └── SettingsView.tsx
│   ├── hooks/
│   │   ├── useTasks.ts
│   │   ├── useSettings.ts
│   │   └── useKeyboard.ts
│   ├── stores/
│   │   └── appStore.ts      # Zustand store
│   ├── lib/
│   │   ├── utils.ts
│   │   ├── date.ts
│   │   └── points.ts
│   ├── styles/
│   │   ├── globals.css
│   │   └── themes.css
│   ├── App.tsx
│   └── main.tsx
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

### 8.7 Performance Optimization

**React Optimizations:**
```javascript
// 1. Memoize expensive calculations
const sortedTasks = useMemo(() => {
  return tasks.sort((a, b) => a.points - b.points);
}, [tasks]);

// 2. Prevent unnecessary re-renders
const TaskCard = React.memo(({ task, onComplete }) => {
  return <div>...</div>;
});

// 3. Virtual scrolling for long lists (react-window)
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={600}
  itemCount={tasks.length}
  itemSize={80}
  width="100%"
>
  {({ index, style }) => (
    <div style={style}>
      <TaskCard task={tasks[index]} />
    </div>
  )}
</FixedSizeList>
```

**Electron Optimizations:**
```javascript
// 1. Lazy load heavy modules
const { dialog } = require('electron'); // Only when needed

// 2. Use webPreferences for performance
new BrowserWindow({
  webPreferences: {
    nodeIntegration: false,     // Security + perf
    contextIsolation: true,     // Security
    backgroundThrottling: false, // Keep animations smooth
  },
});

// 3. Offload heavy work to main process
// Don't do heavy computation in renderer
```

### 8.8 Testing Strategy

**Unit Tests (Vitest):**
```javascript
// Test pure functions, hooks
import { describe, it, expect } from 'vitest';
import { calculateStreak } from './utils';

describe('calculateStreak', () => {
  it('calculates current streak correctly', () => {
    const completions = [
      { date: '2025-10-09' },
      { date: '2025-10-08' },
      { date: '2025-10-07' },
    ];

    expect(calculateStreak(completions)).toBe(3);
  });
});
```

**Component Tests (Vitest + Testing Library):**
```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import { TaskCard } from './TaskCard';

it('completes task on click', async () => {
  const onComplete = vi.fn();
  render(<TaskCard task={mockTask} onComplete={onComplete} />);

  fireEvent.click(screen.getByRole('button', { name: /complete/i }));

  expect(onComplete).toHaveBeenCalledWith(mockTask.id);
});
```

**E2E Tests (Playwright):**
```javascript
// Test full user flows
import { test, expect } from '@playwright/test';

test('complete daily tasks', async ({ page }) => {
  await page.goto('/');

  // Click first task checkbox
  await page.click('[data-testid="task-checkbox-1"]');

  // Verify points updated
  await expect(page.locator('[data-testid="points-display"]'))
    .toHaveText('20/60 pts');

  // Verify task marked complete
  await expect(page.locator('[data-testid="task-1"]'))
    .toHaveClass(/completed/);
});
```

---

## 9. DEVELOPMENT ROADMAP

### Phase 1: Foundation (Weeks 1-3)
**Goal:** Basic app structure, core functionality

- [ ] Set up Electron + React + TypeScript project
- [ ] Configure build tools (Vite, Electron Builder)
- [ ] Implement basic window management
- [ ] Create database schema (SQLite)
- [ ] Build IPC communication layer
- [ ] Design system setup (colors, typography, spacing)
- [ ] Core component library (buttons, inputs, cards)

### Phase 2: Core Features (Weeks 4-6)
**Goal:** MVP functionality

- [ ] Task CRUD operations
- [ ] Calendar day view
- [ ] Basic task completion flow
- [ ] Point tracking system
- [ ] Mode selection (Point/Schedule/Hybrid)
- [ ] Settings page
- [ ] Data persistence

### Phase 3: Enhanced UX (Weeks 7-9)
**Goal:** Polish and desktop-native features

- [ ] Animations and transitions (Framer Motion)
- [ ] Keyboard shortcuts
- [ ] Context menus
- [ ] Week and month views
- [ ] Progress dashboard
- [ ] Streak tracking
- [ ] Drag-and-drop scheduling

### Phase 4: Desktop Integration (Weeks 10-11)
**Goal:** Native OS features

- [ ] Menu bar / system tray widget
- [ ] Global hotkeys
- [ ] Native notifications
- [ ] Auto-launch on startup (optional)
- [ ] Touch Bar support (macOS)
- [ ] Quick entry window

### Phase 5: Polish & Testing (Weeks 12-13)
**Goal:** Production-ready

- [ ] Accessibility audit (keyboard nav, screen readers)
- [ ] Dark mode refinement
- [ ] Performance optimization
- [ ] Error handling and edge cases
- [ ] Onboarding flow
- [ ] User testing and feedback

### Phase 6: Distribution (Week 14)
**Goal:** Ship it!

- [ ] Build and package for macOS/Windows/Linux
- [ ] Code signing (macOS, Windows)
- [ ] Auto-updater setup
- [ ] Website/landing page
- [ ] Documentation
- [ ] Release!

---

## 10. DESIGN RATIONALE & PHILOSOPHY

### 10.1 Why These Design Choices?

**Professional Desktop Aesthetic:**
We're targeting users who appreciate well-crafted software (Notion, Linear, Figma users). Clean, modern, purposeful design builds trust and encourages daily use.

**Hardware Synth Influence:**
Like a well-designed synthesizer, every control should be:
- Immediately understandable (knob = parameter)
- Tactile and satisfying (animations, feedback)
- Powerful but not overwhelming (progressive disclosure)
- Beautiful as a functional object

**Minimalism with Warmth:**
Not cold minimalism - we celebrate achievements, show personality in animations, use color meaningfully. But we don't clutter or distract from the core task.

**Desktop-First, Not Web-Ported:**
Every interaction leverages desktop strengths:
- Keyboard shortcuts (power users love this)
- Right-click menus (expected on desktop)
- Multi-window (utilize screen real estate)
- Native notifications (OS integration)
- Global hotkeys (access anywhere)

### 10.2 Emotional Design

**Micro-Moments of Joy:**
- Satisfying checkbox animation
- Points counting up
- Confetti on streak milestones
- Smooth, physics-based motion

**Achievement Recognition:**
- Streak fire emoji (🔥)
- Celebration animations (but not obnoxious)
- Progress visualization (see your work pay off)

**Stress Reduction:**
- No guilt-inducing red (warm red for overdue, not alarming)
- Flexible system (modes adapt to you)
- Data always visible (no surprises)
- Undo-friendly (easy to fix mistakes)

### 10.3 Information Hierarchy

**Primary:** Today's tasks (largest, most prominent)
**Secondary:** Weekly progress (visible but not dominating)
**Tertiary:** Settings, archives (accessible but tucked away)

**Visual Weight:**
- Scheduled tasks > Bonus tasks (in hybrid mode)
- Overdue > Upcoming
- Today > Tomorrow
- Current streak > Best streak

---

## 11. FUTURE ENHANCEMENTS

### 11.1 Advanced Features (Post-Launch)

**Smart Scheduling:**
```
AI-powered suggestions:
"You typically vacuum on Mondays. Schedule it?"
"Bathroom cleaning overdue by 2 days. Add to today?"
"You've exceeded your goal 3 days in a row. Consider raising it?"
```

**Habits & Routines:**
```
Pre-built routines:
- "Morning Reset" (wipe counters, make bed, etc.)
- "Deep Clean Saturday" (bathroom, vacuum, mop, etc.)
- "Quick Tidy" (5-minute tasks)

One-click to complete entire routine
```

**Time Tracking:**
```
Optional: Track how long tasks take
Helps with:
- Scheduling (know you have 30 min → see what fits)
- Optimization (finding faster methods)
- Realistic point values (adjust based on time)
```

**Collaboration (Household Mode):**
```
Multi-user on same household:
- Shared task pool
- Individual point tracking
- Fair distribution (who does what)
- Gamification (friendly competition)
```

**Integration Ecosystem:**
```
Calendar sync:
- Export to Google Calendar / Apple Calendar
- Block time for chores

Smart home:
- "Alexa, mark vacuum as complete"
- Trigger reminders via smart speakers

API / Webhooks:
- Zapier integration
- IFTTT recipes
- Custom automations
```

### 11.2 Platform Expansion

**Mobile App (iOS/Android):**
- Quick task completion on-the-go
- Push notifications
- Syncs with desktop app

**Web Version:**
- Access anywhere
- View-only or full functionality
- Progressive Web App (offline capable)

**Browser Extension:**
- Quick glance at today's tasks
- Mark complete from browser toolbar

---

## 12. DESIGN SYSTEM DOCUMENTATION

### Component Specifications

See implementation files for full component specs:
- `/src/components/ui/` - Base components (buttons, inputs, etc.)
- `/src/components/tasks/` - Task-specific components
- `/src/components/calendar/` - Calendar components

Each component should include:
- **Props interface** (TypeScript)
- **Variants** (different styles/states)
- **Accessibility notes** (ARIA, keyboard)
- **Usage examples**
- **Do's and Don'ts**

---

## CONCLUSION

This desktop app design prioritizes:

1. **Professional Polish** - Feels like a $20+ app, not a weekend project
2. **Desktop-Native** - Leverages platform capabilities fully
3. **Delightful Interactions** - Animations, feedback, celebrations
4. **Accessibility** - Keyboard-first, screen reader support
5. **Performance** - 60fps animations, instant feedback
6. **Flexibility** - Three modes to match different mental models

**Next Steps:**
1. Review this document with stakeholders
2. Create interactive prototype (Figma or working code)
3. User testing with 5-10 target users
4. Iterate based on feedback
5. Begin Phase 1 implementation

---

**Document Control:**
- **Version:** 1.0
- **Author:** UX Design Team
- **Date:** 2025-10-06
- **Status:** Initial Design
- **Next Review:** After prototype testing

---

**Appendix: Tools & Resources**

Design Tools:
- Figma (prototyping, design handoff)
- Excalidraw (wireframes, quick sketches)

Development:
- Electron docs: https://www.electronjs.org/docs
- React docs: https://react.dev
- Framer Motion: https://www.framer.com/motion/
- shadcn/ui: https://ui.shadcn.com/
- Radix UI: https://www.radix-ui.com/

Inspiration:
- Linear (keyboard-first, smooth animations)
- Notion (clean, multi-purpose, flexible)
- Figma (performance, native feel in Electron)
- Raycast (fast, beautiful, Mac-native)
- Things 3 (delightful task completion)

---

End of Desktop UX Deep Design Document.
