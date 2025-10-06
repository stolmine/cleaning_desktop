# Cleaning Habit Tracker - Desktop Application

A professional, purpose-built desktop application for tracking cleaning habits with flexible modes, beautiful interactions, and native OS integration.

**Design Philosophy:** Notion/Linear/Figma caliber - polished, professional, and delightful to use every day.

---

## Project Overview

This is a **native desktop application** (Electron-based) that helps users build sustainable cleaning habits through three flexible tracking modes:

- **Point Mode:** Gamified achievement system (earn points for any task, any time)
- **Schedule Mode:** Structured routine tracking (specific tasks on specific days)
- **Hybrid Mode:** Best of both worlds (required tasks + bonus opportunities)

### Key Features

- Calendar-based tracking (day/week/month views)
- Real-time progress visualization
- Streak tracking and celebrations
- Adaptive scheduling (tasks adjust based on completion)
- Global keyboard shortcuts
- Menu bar/system tray integration
- Native notifications
- Multi-window support
- Hardware-accelerated animations
- Full dark mode support
- Comprehensive keyboard navigation
- Drag-and-drop scheduling

---

## Documentation Structure

This repository contains comprehensive documentation for building a production-ready desktop habit tracker:

### 📍 START HERE: [INDEX.md](./INDEX.md)
Complete navigation guide to all documentation with summaries and recommendations.

---

### 🎨 UX/Design Documents

#### 1. **layout-guide.md** - Conceptual UX Architecture
The foundational document defining:
- Information architecture
- Mental models for three tracking modes
- Calendar view patterns
- Task visualization system
- Color coding strategy
- Interaction patterns
- Accessibility considerations

**Use this for:** Understanding the "why" behind design decisions and the conceptual framework.

#### 2. **DESKTOP_UX_DEEP_DESIGN.md** - Desktop Implementation Guide
Comprehensive desktop-specific design including:
- Window architecture and layouts
- Desktop-native interactions (drag-drop, context menus, global shortcuts)
- Complete animation specifications with code examples
- Full design system (colors, typography, spacing, components)
- Detailed screen mockups
- Responsive behavior across all breakpoints
- Accessibility implementation (ARIA, keyboard nav, screen readers)

**Use this for:** Implementation details, technical specifications, and desktop-native features.

#### 3. **DESKTOP_VISUAL_REFERENCE.md** - High-Fidelity ASCII Mockups
Pixel-perfect visual reference with:
- Full application window layouts at all breakpoints
- Sidebar states (expanded/collapsed)
- Calendar views comparison (day/week/month)
- Task card states (all variants)
- Modal and dialog patterns
- Animation keyframes
- Dark mode comparisons
- Component specifications with measurements

**Use this for:** Visual reference during implementation, ensuring consistency.

---

### 💻 Technology & Implementation Documents

#### 4. **[TECH_STACK_RESEARCH.md](./TECH_STACK_RESEARCH.md)** - Complete Technology Research (2,621 lines)
Comprehensive 2025 technology stack research including:
- **Three complete stack recommendations** (Tauri, Electron, Flutter)
- **Detailed comparison matrix** across 14 criteria
- **Component library deep dive** (shadcn/ui, Radix UI, React Aria, Fluent UI)
- **Database & ORM comparison** (Drizzle, Prisma, Kysely)
- **State management analysis** (Zustand, TanStack Query, Jotai)
- **Animation libraries** (Framer Motion, React Spring, Auto Animate)
- **Calendar components** (React Big Calendar, FullCalendar)
- **Chart libraries** (Recharts, Chart.js, Victory)
- **Testing frameworks** (Vitest, Playwright, Cypress)
- **Build tools & DevOps** (Vite, Webpack, Turborepo, Nx, Biome)
- **Real-world production examples** (50+ apps analyzed)
- **Performance benchmarks** (bundle size, memory, startup time)
- **Complete setup guides with code examples**

**Use this for:** Making informed architectural decisions, choosing libraries, understanding trade-offs.

#### 5. **[QUICK_START_GUIDE.md](./QUICK_START_GUIDE.md)** - Get Started in 5 Minutes
Quick reference for implementation:
- **5-minute decision tree** (Tauri vs Electron vs Flutter)
- **Prerequisites and installation** (step-by-step)
- **Project setup guide** (create project, install dependencies)
- **Essential code snippets** (database, hooks, components)
- **Common commands** (dev, build, test, lint)
- **Performance optimization tips**
- **Common pitfalls & solutions**
- **Debugging tools**
- **Timeline estimates** (solo & team)
- **Cost breakdown** (annual expenses)

**Use this for:** Starting implementation immediately, quick reference during development.

---

### 📝 Code Examples

#### 6. **examples/tauri-calendar-example.tsx** (443 lines)
Complete calendar implementation with:
- React Big Calendar integration
- TanStack Query for data fetching
- Framer Motion animations
- Drag-and-drop support
- Event creation/deletion
- Multiple view modes
- Custom styling and tooltips

**Use this for:** Reference implementation of calendar features.

#### 7. **examples/habit-statistics-chart.tsx** (557 lines)
Complete analytics dashboard with:
- Line chart (daily progress)
- Bar chart (weekly totals)
- Pie chart (habit distribution)
- Area chart (cumulative progress)
- Heatmap calendar view
- Statistics cards
- Custom tooltips and animations

**Use this for:** Reference implementation of statistics and visualization.

#### 8. **examples/package-json-examples.md** (859 lines)
Complete package.json configurations for:
- Tauri + React (with Cargo.toml)
- Electron + React
- Flutter (pubspec.yaml)
- Monorepo setup (Turborepo)
- CI/CD workflows (GitHub Actions)
- Environment variables
- VSCode settings
- TypeScript configurations

**Use this for:** Setting up your project dependencies and tooling.

---

## Quick Start Guide

### For Designers

1. Read `layout-guide.md` to understand the conceptual framework
2. Review `DESKTOP_UX_DEEP_DESIGN.md` sections 1-7 for desktop-specific patterns
3. Use `DESKTOP_VISUAL_REFERENCE.md` for visual specifications
4. Create high-fidelity mockups in Figma based on these specs

### For Developers

1. Skim `layout-guide.md` for mental models
2. Deep dive into `DESKTOP_UX_DEEP_DESIGN.md` sections 8-11 for tech stack and implementation
3. Reference `DESKTOP_VISUAL_REFERENCE.md` continuously during development
4. Follow the implementation checklist in the visual reference guide

### For Product Managers

1. Read `layout-guide.md` section 2 (Core Mental Models)
2. Review `DESKTOP_UX_DEEP_DESIGN.md` section 1 (Window Architecture)
3. Understand the development roadmap (section 9 in deep design doc)
4. Use visual reference for stakeholder presentations

---

## Design Highlights

### Desktop-Native Features (Not Possible in Obsidian Plugin)

**Multi-Window Workspace:**
- Detachable inspector/detail windows
- Separate stats dashboard window
- Quick entry floating window (global hotkey)

**OS Integration:**
- Menu bar widget (macOS) / System tray (Windows)
- Global keyboard shortcuts (work system-wide)
- Native notifications with action buttons
- Touch Bar support (macOS)
- Taskbar progress overlay (Windows)

**Advanced Interactions:**
- Drag-and-drop task scheduling
- Right-click context menus throughout
- Multi-select with batch operations
- Import/export via drag-and-drop
- Hardware-accelerated 60fps animations

**Professional Polish:**
- Framer Motion animations (smooth, physics-based)
- Confetti celebrations on achievements
- Skeleton loading states (no spinners)
- Optimistic UI updates
- Comprehensive keyboard navigation
- Full accessibility (WCAG AA compliant)

---

## Technology Recommendations

### ⭐ Recommended Stack (2025): Tauri + React

Based on comprehensive research of 30+ sources analyzing 2024-2025 benchmarks, we recommend **Tauri 2.0** over Electron for this project.

**Quick Comparison:**

| Metric | Tauri (Recommended) | Electron |
|--------|---------------------|----------|
| Bundle Size | 3-5 MB | 80-100 MB |
| Memory Usage | 30-40 MB | 150-200 MB |
| Startup Time | < 0.5 seconds | 1-2 seconds |
| Ecosystem | Growing (35% YoY) | Mature |

**Why Tauri?**
- ✅ 95% smaller installer (3-5 MB vs 80-100 MB)
- ✅ 80% less memory usage (30-40 MB vs 150-200 MB)
- ✅ 3-4x faster startup (< 0.5s vs 1-2s)
- ✅ Modern development experience (Vite, Rust)
- ✅ Security-first architecture
- ✅ Cost-effective (lower bandwidth costs)
- ✅ Future-proof (v2.0 just released, mobile support)

**When to choose Electron instead:**
- Enterprise requirements for maximum stability
- Need for specific Electron-only native modules
- Team has extensive Electron experience
- Cross-platform rendering consistency is critical

### Complete Technology Stack

```
Application:    Tauri 2.0 (or Electron 33)
Frontend:       React 18 + TypeScript 5.7
Build Tool:     Vite 6
UI Framework:   shadcn/ui + Radix UI
State:          Zustand + TanStack Query v5
Database:       @tauri-apps/plugin-sql (SQLite) or better-sqlite3
ORM:            Drizzle ORM (or Prisma)
Styling:        TailwindCSS v4
Animation:      Framer Motion v12
Charts:         Recharts
Calendar:       React Big Calendar
Date Utils:     date-fns v4
Testing:        Vitest + Playwright
Package Mgr:    pnpm
Linting:        Biome
```

**See [TECH_STACK_RESEARCH.md](./TECH_STACK_RESEARCH.md) for:**
- Complete analysis of all options (60+ pages)
- Performance benchmarks
- Real-world examples
- Detailed setup guides

**See [QUICK_START_GUIDE.md](./QUICK_START_GUIDE.md) for:**
- Step-by-step setup instructions
- Decision tree
- Common commands
- Cost breakdown

---

## Design System Summary

### Colors (Light Mode)
- **Primary:** #2563eb (blue)
- **Success:** #059669 (green)
- **Warning:** #f59e0b (amber)
- **Error:** #dc2626 (red)
- **Mode Accents:**
  - Point Mode: #f59e0b (gold)
  - Schedule Mode: #2563eb (blue)
  - Hybrid Mode: #8b5cf6 (purple)

### Typography
- **Font:** System UI stack (-apple-system, Segoe UI, etc.)
- **Scale:** 1.25 ratio (12px → 36px)
- **Weights:** 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Spacing
- **Base:** 8px grid
- **Range:** 4px → 96px
- **Common:** 16px (standard padding), 24px (section separation)

### Border Radius
- **Small:** 4px (badges, small buttons)
- **Medium:** 6px (buttons, inputs)
- **Large:** 8px (cards)
- **XL:** 12px (modals)

### Animations
- **Fast:** 150ms (hover states, button presses)
- **Standard:** 250ms (page transitions)
- **Emphasized:** 300ms (task completion)
- **Easing:** cubic-bezier(0.4, 0.0, 0.2, 1)

Full design system in `DESKTOP_UX_DEEP_DESIGN.md` section 4.

---

## Development Phases

### Phase 1: Foundation (Weeks 1-3)
Basic app structure, database, core components

### Phase 2: Core Features (Weeks 4-6)
Task CRUD, calendar views, completion flow, modes

### Phase 3: Enhanced UX (Weeks 7-9)
Animations, keyboard shortcuts, drag-drop, progress dashboard

### Phase 4: Desktop Integration (Weeks 10-11)
Menu bar, global hotkeys, notifications, multi-window

### Phase 5: Polish & Testing (Weeks 12-13)
Accessibility, dark mode, performance, edge cases

### Phase 6: Distribution (Week 14)
Packaging, code signing, auto-updater, launch

Detailed roadmap in `DESKTOP_UX_DEEP_DESIGN.md` section 9.

---

## Key Design Principles

1. **Professional Desktop Feel**
   - Not a web app in a wrapper
   - Leverages native OS capabilities
   - 60fps animations, instant feedback

2. **Mode Clarity**
   - Always-visible mode indicator
   - Color-coded accents per mode
   - Contextual help on first use

3. **Delightful Interactions**
   - Satisfying task completion animation
   - Streak celebrations with confetti
   - Smooth, physics-based motion

4. **Accessibility First**
   - Full keyboard navigation
   - Screen reader support (ARIA)
   - High contrast mode
   - Reduced motion support

5. **Flexible but Clear**
   - Three modes to match mental models
   - Easy mode switching
   - Data persists across modes
   - Visual hierarchy prevents confusion

---

## Future Enhancements

**Post-Launch Features:**
- AI-powered task suggestions
- Pre-built cleaning routines
- Time tracking (optional)
- Household collaboration mode
- Calendar sync (Google/Apple)
- Smart home integration (Alexa, etc.)
- Mobile apps (iOS/Android)
- Web version (PWA)

See `DESKTOP_UX_DEEP_DESIGN.md` section 11 for details.

---

## File Structure

```
cleaning_desktop/
├── README.md                         # Project overview (this file)
├── INDEX.md                          # Complete documentation index ⭐ START HERE
│
├── UX & Design Documents/
│   ├── layout-guide.md              # Conceptual UX architecture
│   ├── DESKTOP_UX_DEEP_DESIGN.md   # Desktop implementation guide
│   └── DESKTOP_VISUAL_REFERENCE.md  # High-fidelity ASCII mockups
│
├── Technology Research/
│   ├── TECH_STACK_RESEARCH.md       # Complete tech stack analysis (2,621 lines)
│   ├── QUICK_START_GUIDE.md         # 5-minute quick start guide
│   └── platform-analysis.md         # Additional platform notes
│
└── examples/
    ├── tauri-calendar-example.tsx           # Calendar component (443 lines)
    ├── habit-statistics-chart.tsx           # Charts & analytics (557 lines)
    └── package-json-examples.md             # Complete configs (859 lines)
```

**Total Documentation:** ~6,000 lines of comprehensive research, design, and code examples

---

## Getting Started

### For New Team Members

1. **Understand the Vision**
   - Read this README completely
   - Review the three tracking modes in `layout-guide.md`

2. **Learn the Design System**
   - Study color palette, typography, spacing
   - Review component specifications
   - Understand animation principles

3. **See It in Action**
   - Review all mockups in visual reference guide
   - Understand responsive behaviors
   - Study animation sequences

4. **Start Building**
   - Follow implementation checklist
   - Reference tech stack recommendations
   - Use component library (shadcn/ui)

### Prerequisites

- **Design:** Figma account (for high-fidelity mockups)
- **Development:** Node.js 18+, npm/yarn, Git
- **Desktop:** macOS/Windows/Linux for testing

---

## Design Rationale

### Why Desktop App?

**Advantages over Obsidian Plugin:**
- Full control over window management
- Native OS integration (menu bar, notifications, global shortcuts)
- Hardware-accelerated animations
- Multi-window support
- No plugin API constraints
- Can run standalone (doesn't require Obsidian)

**Advantages over Web App:**
- Native performance (60fps animations)
- Offline-first (local SQLite database)
- Better system integration
- More professional feel
- Keyboard shortcuts that don't conflict with browser
- Can be installed/launched like any other app

### Why These Design Choices?

**Hardware Synth Aesthetic:**
Like a well-designed synthesizer, every control should be immediately understandable, tactile, satisfying, and beautiful as a functional object.

**Minimalism with Warmth:**
Not cold/sterile - we celebrate achievements, show personality in animations, use color meaningfully. But we don't clutter or distract.

**Desktop-First Philosophy:**
Every interaction leverages desktop strengths: keyboard shortcuts, context menus, multi-window, drag-drop, native notifications.

**Emotional Design:**
- Micro-moments of joy (satisfying animations)
- Achievement recognition (streaks, celebrations)
- Stress reduction (no guilt, flexible system, always undo-able)

Full rationale in `DESKTOP_UX_DEEP_DESIGN.md` section 10.

---

## Contributing

### Design Contributions

1. Read all three design documents
2. Create mockups in Figma following design system
3. Submit for review with rationale
4. Iterate based on feedback

### Code Contributions

1. Follow tech stack recommendations
2. Reference visual specifications
3. Test on all platforms (macOS, Windows, Linux)
4. Ensure accessibility (keyboard nav, screen readers)
5. Write tests (unit, component, E2E)

---

## License

TBD (To Be Determined)

---

## Contact

For questions about design decisions, refer to:
- **Conceptual questions:** `layout-guide.md`
- **Implementation questions:** `DESKTOP_UX_DEEP_DESIGN.md`
- **Visual specifications:** `DESKTOP_VISUAL_REFERENCE.md`

---

## Version History

- **v1.0** (2025-10-06): Initial design documentation
  - Conceptual UX architecture
  - Desktop implementation guide
  - Visual reference mockups

---

## Acknowledgments

**Design Influences:**
- Swiss typography (precision, clarity)
- Hardware synthesizers (Roland, Intellijel, Buchla - functional beauty)
- Modern desktop apps (Notion, Linear, Figma, Raycast - polish)
- Minimalist aesthetics (essential reduction, spatial awareness)

**Inspiration Apps:**
- **Linear:** Keyboard-first, smooth animations
- **Notion:** Clean, multi-purpose, flexible
- **Figma:** Performance, native feel in Electron
- **Raycast:** Fast, beautiful, Mac-native
- **Things 3:** Delightful task completion

---

**Let's build something beautiful and useful.**

End of README.
