# Quick Start Guide: Building Your Habit Tracker Desktop App

## TL;DR - The Recommendation

**Use Stack 1: Tauri + React + TypeScript + Vite**

Why? Smallest bundle (3-5 MB), fastest startup (<0.5s), lowest memory (30-40 MB), modern DX, perfect for indie/startup projects.

---

## 5-Minute Decision Tree

### Choose Tauri if:
- ✅ You want best performance (bundle size, memory, startup time)
- ✅ You're building as indie developer or startup (cost-effective)
- ✅ You're comfortable with modern tech stacks
- ✅ You don't need heavy Node.js native modules
- ✅ Local-first architecture is your priority

### Choose Electron if:
- ✅ You need maximum ecosystem support
- ✅ Enterprise/corporate requirements
- ✅ Team has existing Electron experience
- ✅ You need complex native module integrations
- ✅ Cross-platform consistency is critical

### Choose Flutter if:
- ✅ You already have Flutter mobile app
- ✅ True native look/feel is priority
- ✅ Single codebase for mobile + desktop
- ✅ Team knows Dart

---

## Getting Started with Tauri (Recommended)

### Prerequisites

```bash
# 1. Install Node.js 20+
node --version  # Should be v20+

# 2. Install pnpm
npm install -g pnpm

# 3. Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# 4. Platform-specific dependencies

# macOS: Xcode Command Line Tools
xcode-select --install

# Linux (Ubuntu/Debian):
sudo apt update
sudo apt install libwebkit2gtk-4.1-dev \
  build-essential \
  curl \
  wget \
  file \
  libxdo-dev \
  libssl-dev \
  libayatana-appindicator3-dev \
  librsvg2-dev

# Windows: Install Microsoft Visual Studio C++ Build Tools
# Download from: https://visualstudio.microsoft.com/downloads/
```

### Create Project (2 minutes)

```bash
# Create new Tauri app
npm create tauri-app@latest

# Answer prompts:
# - Project name: habit-tracker
# - Frontend: React
# - Language: TypeScript
# - Package manager: pnpm

cd habit-tracker
```

### Install Core Dependencies (3 minutes)

```bash
# UI & Styling
pnpm add tailwindcss postcss autoprefixer
pnpm add @radix-ui/react-dialog @radix-ui/react-dropdown-menu
pnpm add lucide-react class-variance-authority clsx tailwind-merge

# State & Data
pnpm add @tanstack/react-query zustand
pnpm add @tauri-apps/plugin-sql drizzle-orm
pnpm add date-fns

# Calendar & Charts
pnpm add react-big-calendar recharts
pnpm add framer-motion

# Dev dependencies
pnpm add -D @tanstack/react-query-devtools drizzle-kit
pnpm add -D vitest @vitest/ui @testing-library/react
pnpm add -D @biomejs/biome

# Tauri plugins
cd src-tauri
cargo add tauri-plugin-sql --features sqlite
cd ..
```

### Setup TailwindCSS (1 minute)

```bash
pnpm dlx tailwindcss init -p
```

```javascript
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

```css
/* src/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Project Structure

```
habit-tracker/
├── src/                          # React frontend
│   ├── components/
│   │   ├── ui/                  # Copy shadcn/ui components here
│   │   ├── HabitCalendar.tsx
│   │   ├── HabitCard.tsx
│   │   ├── HabitList.tsx
│   │   └── HabitStats.tsx
│   ├── hooks/
│   │   ├── useHabits.ts
│   │   └── useCompletions.ts
│   ├── stores/
│   │   └── uiStore.ts           # Zustand for UI state
│   ├── db/
│   │   ├── schema.ts            # Drizzle schema
│   │   └── index.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── App.tsx
│   └── main.tsx
├── src-tauri/                    # Rust backend
│   ├── src/
│   │   └── main.rs
│   ├── Cargo.toml
│   ├── tauri.conf.json
│   └── icons/
├── public/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── biome.json
```

### Run Development Server (30 seconds)

```bash
# Terminal 1: Start Vite dev server
pnpm dev

# Terminal 2: Start Tauri dev window
pnpm tauri dev

# Or use single command (if configured):
pnpm tauri:dev
```

**First run takes 5-10 minutes to compile Rust. Subsequent runs: < 10 seconds.**

### Build for Production (2-5 minutes)

```bash
pnpm tauri build

# Output locations:
# macOS: src-tauri/target/release/bundle/dmg/
# Windows: src-tauri/target/release/bundle/msi/
# Linux: src-tauri/target/release/bundle/appimage/
```

---

## Development Workflow

### Day 1: Setup (4 hours)
1. ✅ Initialize project (Done above)
2. ✅ Install dependencies (Done above)
3. Configure database schema
4. Set up basic routing/navigation
5. Create UI component structure

### Day 2-3: Core Features (2 days)
1. Implement habit CRUD operations
2. Create calendar view
3. Add habit completion tracking
4. Set up state management

### Day 4-5: Visualization (2 days)
1. Add statistics charts
2. Implement streak tracking
3. Create progress indicators
4. Add animations

### Day 6-7: Polish (2 days)
1. Implement system tray
2. Add keyboard shortcuts
3. Dark mode support
4. Settings page

### Week 2: Testing & Release (1 week)
1. Write tests
2. Set up auto-updates
3. Configure code signing
4. Build and distribute

---

## Essential Code Snippets

### Database Schema

```typescript
// src/db/schema.ts
import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const habits = sqliteTable('habits', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  description: text('description'),
  color: text('color').default('#3b82f6'),
  createdAt: text('created_at').default('CURRENT_TIMESTAMP'),
});

export const completions = sqliteTable('completions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  habitId: integer('habit_id').notNull().references(() => habits.id),
  date: text('date').notNull(),
  note: text('note'),
  createdAt: text('created_at').default('CURRENT_TIMESTAMP'),
});
```

### Database Hook

```typescript
// src/hooks/useHabits.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { invoke } from '@tauri-apps/api/tauri';

export function useHabits() {
  return useQuery({
    queryKey: ['habits'],
    queryFn: async () => {
      return await invoke('get_habits');
    },
  });
}

export function useCreateHabit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (habit: { name: string; color?: string }) => {
      return await invoke('create_habit', { habit });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['habits'] });
    },
  });
}
```

### UI Store (Zustand)

```typescript
// src/stores/uiStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIStore {
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  toggleTheme: () => void;
  toggleSidebar: () => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      theme: 'light',
      sidebarOpen: true,
      toggleTheme: () => set((state) => ({
        theme: state.theme === 'light' ? 'dark' : 'light'
      })),
      toggleSidebar: () => set((state) => ({
        sidebarOpen: !state.sidebarOpen
      })),
    }),
    { name: 'ui-store' }
  )
);
```

### Habit Card Component

```typescript
// src/components/HabitCard.tsx
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface HabitCardProps {
  habit: {
    id: number;
    name: string;
    color: string;
    streak?: number;
  };
  onComplete: () => void;
}

export function HabitCard({ habit, onComplete }: HabitCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white rounded-xl shadow-md p-4 cursor-pointer"
      onClick={onComplete}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-4 h-4 rounded-full"
          style={{ backgroundColor: habit.color }}
        />
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{habit.name}</h3>
          {habit.streak && (
            <p className="text-sm text-gray-500">
              🔥 {habit.streak} day streak
            </p>
          )}
        </div>
        <CheckCircle2 className="w-6 h-6 text-gray-400" />
      </div>
    </motion.div>
  );
}
```

---

## Common Commands

```bash
# Development
pnpm dev                    # Start Vite dev server
pnpm tauri dev             # Start Tauri dev window

# Building
pnpm build                 # Build frontend
pnpm tauri build          # Build & package app

# Testing
pnpm test                  # Run unit tests
pnpm test:ui              # Run tests with UI
pnpm test:e2e             # Run E2E tests

# Code Quality
pnpm biome check --write   # Format & lint
pnpm typecheck            # Check TypeScript

# Database
pnpm drizzle-kit generate  # Generate migrations
pnpm drizzle-kit migrate   # Run migrations
pnpm drizzle-kit studio    # Open Drizzle Studio
```

---

## Performance Optimization Tips

### 1. Lazy Load Routes
```typescript
import { lazy, Suspense } from 'react';

const Settings = lazy(() => import('./pages/Settings'));

<Suspense fallback={<Loading />}>
  <Settings />
</Suspense>
```

### 2. Virtualize Long Lists
```typescript
import { useVirtualizer } from '@tanstack/react-virtual';

const rowVirtualizer = useVirtualizer({
  count: habits.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 50,
});
```

### 3. Optimize Re-renders
```typescript
import { memo } from 'react';

export const HabitCard = memo(function HabitCard({ habit }) {
  // Component only re-renders if habit changes
});
```

### 4. Use Query Caching
```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10,   // 10 minutes
    },
  },
});
```

### 5. Debounce Expensive Operations
```typescript
import { useDebouncedCallback } from 'use-debounce';

const handleSearch = useDebouncedCallback((query: string) => {
  // Expensive search operation
}, 300);
```

---

## Common Pitfalls & Solutions

### 1. Rust Compilation Slow
**Problem:** First `tauri dev` takes 10 minutes
**Solution:** Normal! Subsequent builds are fast. Use `--release` for production only.

### 2. Database Locked Error
**Problem:** SQLite database locked
**Solution:** Ensure you're not accessing from multiple processes. Use transactions properly.

```typescript
// ❌ Bad: Multiple concurrent writes
await db.insert(habits).values(habit1);
await db.insert(habits).values(habit2);

// ✅ Good: Single transaction
await db.transaction(async (tx) => {
  await tx.insert(habits).values(habit1);
  await tx.insert(habits).values(habit2);
});
```

### 3. WebView Not Loading
**Problem:** Tauri window shows blank screen
**Solution:** Check Vite dev server is running on correct port (default 5173)

### 4. State Not Persisting
**Problem:** State resets on app restart
**Solution:** Use Zustand persist middleware or Tauri's store plugin

```typescript
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set) => ({
      // your state
    }),
    { name: 'app-storage' }
  )
);
```

### 5. Memory Leaks with TanStack Query
**Problem:** Memory grows over time
**Solution:** Set proper garbage collection time

```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: 1000 * 60 * 10, // 10 minutes
    },
  },
});
```

---

## Debugging Tools

### 1. React Query Devtools
```typescript
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

<ReactQueryDevtools initialIsOpen={false} />
```

### 2. Chrome DevTools
In Tauri dev mode, right-click → Inspect Element

### 3. Rust Console Logs
```rust
// src-tauri/src/main.rs
println!("Debug: {:?}", value);
```

### 4. Tauri Logger
```rust
use tauri::Manager;

fn main() {
  tauri::Builder::default()
    .plugin(tauri_plugin_log::Builder::default().build())
    .run(tauri::generate_context!())
    .expect("error while running tauri application");
}
```

---

## Next Steps

### 1. Add shadcn/ui Components
Visit https://ui.shadcn.com and copy components you need

### 2. Implement Auto-Updates
```bash
cd src-tauri
cargo add tauri-plugin-updater
```

### 3. Add System Tray
```bash
cd src-tauri
cargo add tauri-plugin-tray
```

### 4. Set Up CI/CD
Copy `.github/workflows/release.yml` from examples

### 5. Configure Code Signing
- macOS: Apple Developer account ($99/year)
- Windows: Azure Trusted Signing (~$10/month)
- Linux: No signing required

---

## Resources

### Documentation
- Tauri: https://v2.tauri.app
- React: https://react.dev
- TanStack Query: https://tanstack.com/query
- Drizzle ORM: https://orm.drizzle.team
- shadcn/ui: https://ui.shadcn.com
- Recharts: https://recharts.org

### Community
- Tauri Discord: https://discord.gg/tauri
- r/tauri: https://reddit.com/r/tauri
- Stack Overflow: Tag [tauri]

### Learning
- Tauri by Example: https://github.com/tauri-apps/tauri/tree/dev/examples
- React Docs: https://react.dev/learn
- TypeScript Handbook: https://www.typescriptlang.org/docs

### Inspiration
- Made with Tauri: https://madewithtauri.com
- Awesome Tauri: https://github.com/tauri-apps/awesome-tauri

---

## Estimated Timeline

### Solo Developer (Part-time, 20 hrs/week)
- **Week 1-2:** Setup, database, basic CRUD (20 hours)
- **Week 3-4:** Calendar, completions, UI (20 hours)
- **Week 5-6:** Charts, statistics, animations (20 hours)
- **Week 7-8:** System tray, settings, polish (20 hours)
- **Week 9-10:** Testing, CI/CD, release (20 hours)
- **Total:** 10 weeks, 100 hours

### Team of 2-3 (Full-time)
- **Week 1:** Setup, architecture, database (40 hours)
- **Week 2:** Core features, calendar (40 hours)
- **Week 3:** Statistics, charts, animations (40 hours)
- **Week 4:** Testing, deployment, release (40 hours)
- **Total:** 4 weeks, 160 hours team time

---

## Cost Breakdown (Year 1)

### Development Tools: $0
- All tools are free and open-source

### Code Signing
- macOS: $99/year (Apple Developer)
- Windows: $120/year (Azure Trusted Signing)
- Linux: $0
- **Total:** $219/year

### Optional Services
- Domain: $12/year
- Hosting (update server): $5-20/month ($60-240/year)
- Analytics: $0-50/month
- **Total:** $72-540/year

### **Grand Total: $291-759/year**

Compare to Electron app bandwidth costs: Can save $100s-1000s/month due to smaller bundle size!

---

## Support & Help

If you get stuck:
1. Check this guide's Common Pitfalls section
2. Search GitHub Issues: https://github.com/tauri-apps/tauri/issues
3. Ask in Tauri Discord: https://discord.gg/tauri
4. Stack Overflow with tag [tauri]

**Remember:** First-time setup is always slower. Once you're familiar with the stack, you can build new features in hours, not days!

---

**Good luck building your habit tracker! 🚀**

*Last updated: October 2025*
