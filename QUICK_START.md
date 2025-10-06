# Quick Start Guide

Fast reference for using the Cleaning Tracker design system.

## Installation

```bash
# Fix npm permissions first (if needed)
sudo chown -R $(whoami) ~/.npm
npm cache clean --force

# Install dependencies
npm install

# Start dev server
npm run dev
```

## Import Components

```tsx
// UI Components
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

// Hooks & Utils
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

// Icons
import { Moon, Sun, CheckCircle2 } from "lucide-react";

// Animations
import { motion } from "framer-motion";
import { taskCardVariants } from "@/lib/animations";
```

## Common Patterns

### Basic Card

```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>
    Content here
  </CardContent>
</Card>
```

### Button with Icon

```tsx
<Button variant="success">
  <CheckCircle2 className="mr-2 h-4 w-4" />
  Complete Task
</Button>
```

### Progress Bar

```tsx
<Progress value={45} max={60} />
```

### Modal Dialog

```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button>Open</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
    </DialogHeader>
    <div>Content</div>
  </DialogContent>
</Dialog>
```

### Theme Toggle

```tsx
function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme();

  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme}>
      {resolvedTheme === "dark" ? <Sun /> : <Moon />}
    </Button>
  );
}
```

### Animated Component

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>
  <Card>Content</Card>
</motion.div>
```

## Color Classes

```tsx
// Backgrounds
<div className="bg-primary text-primary-foreground">
<div className="bg-success text-success-foreground">
<div className="bg-destructive text-destructive-foreground">

// App-specific
<div className="bg-mode-point">         {/* Gold */}
<div className="bg-mode-schedule">      {/* Blue */}
<div className="bg-mode-hybrid">        {/* Purple */}
<div className="bg-task-completed">     {/* Green */}
<div className="bg-task-overdue">       {/* Red */}
```

## Typography Classes

```tsx
<h1 className="text-display">Display</h1>
<h2 className="text-heading-1">H1</h2>
<h3 className="text-heading-2">H2</h3>
<h4 className="text-heading-3">H3</h4>
<p className="text-body">Body</p>
<small className="text-caption">Caption</small>
<code className="text-mono">Mono</code>
```

## Spacing

```tsx
<div className="p-4 gap-2">     {/* padding: 16px, gap: 8px */}
<div className="space-y-6">     {/* vertical: 24px */}
<div className="mt-8 mb-12">    {/* margin: 32px, 48px */}
```

## Responsive

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
<div className="hidden md:block">        {/* Show on md+ */}
<div className="md:hidden">              {/* Hide on md+ */}
```

## Animation Presets

```tsx
import { taskCardVariants, modalVariants, pageTransitionVariants } from "@/lib/animations";

<motion.div variants={taskCardVariants} whileHover="hover">
  <TaskCard />
</motion.div>

<motion.div
  variants={pageTransitionVariants}
  initial="initial"
  animate="animate"
  exit="exit"
>
  <Page />
</motion.div>
```

## Utility Functions

```tsx
import { cn, formatDate, calculateProgress } from "@/lib/utils";

// Merge classes
const classes = cn("text-sm", isActive && "font-bold");

// Format date
formatDate(new Date());  // "Monday, October 6, 2025"

// Calculate percentage
calculateProgress(45, 60);  // 75
```

## File Paths

```
Components:    src/components/ui/*.tsx
Hooks:         src/hooks/*.ts
Utils:         src/lib/*.ts
Styles:        src/styles/globals.css
Context:       src/contexts/*.tsx
```

## Documentation

- **Full Guide:** `DESIGN_SYSTEM.md`
- **Implementation Details:** `IMPLEMENTATION_REPORT.md`
- **UX Specs:** `DESKTOP_UX_DEEP_DESIGN.md`
- **Examples:** `IMPLEMENTATION_STARTER.md`

## Common Issues

**npm install fails:**
```bash
sudo chown -R $(whoami) ~/.npm
npm cache clean --force
npm install
```

**Import errors:**
Check `tsconfig.json` has path aliases configured:
```json
{
  "paths": {
    "@/*": ["./src/*"]
  }
}
```

**Dark mode not working:**
Ensure `<ThemeProvider>` wraps your app in `main.tsx`

**Animations not smooth:**
Check for `prefers-reduced-motion` in dev tools

## Resources

- [Tailwind Docs](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)
