# Cleaning Tracker Design System

Complete design system implementation for the Cleaning Habit Tracker desktop application.

## Overview

This design system provides a comprehensive foundation for building the cleaning tracker application with:

- **TailwindCSS v3.4** with custom design tokens
- **shadcn/ui components** built on Radix UI primitives
- **Framer Motion v11** for animations
- **Light & Dark mode** with system preference detection
- **Full accessibility** support (WCAG AA compliant)
- **Responsive design** optimized for desktop (1024px+)

## Technology Stack

```
├── React 19.1.0 - UI framework
├── TypeScript 5.8.3 - Type safety
├── Tailwind CSS 3.4.14 - Utility-first styling
├── Radix UI - Accessible component primitives
├── Framer Motion 11.11.11 - Animation library
├── Lucide React - Icon system
└── Zustand 5.0 - State management (for app state, not included in demo)
```

## Installation

The design system is pre-configured. To install dependencies:

```bash
npm install
```

Note: Due to npm cache issues, you may need to clear the cache first:
```bash
sudo chown -R $(whoami) ~/.npm
npm cache clean --force
npm install
```

## Running the Demo

```bash
npm run dev
```

This starts the Vite development server at `http://localhost:1420`

## Design Tokens

### Color System

All colors are implemented as CSS variables using HSL values for maximum flexibility.

#### Light Mode Base Colors
```css
--background: 0 0% 100%           /* #ffffff */
--foreground: 222.2 84% 4.9%      /* #111827 */
--primary: 221.2 83.2% 53.3%      /* #2563eb blue */
--secondary: 210 40% 96.1%        /* #f9fafb gray */
--success: 158.1 64.4% 51.6%      /* #059669 green */
--warning: 38 92% 50%             /* #f59e0b amber */
--destructive: 0 84.2% 60.2%      /* #dc2626 red */
```

#### Dark Mode Base Colors
```css
--background: 222.2 84% 4.9%      /* #0f172a */
--foreground: 210 40% 98%         /* #f1f5f9 */
--primary: 217.2 91.2% 59.8%      /* #3b82f6 */
/* ... etc (see src/styles/globals.css) */
```

#### App-Specific Colors
```css
/* Tracking Modes */
--mode-point: #f59e0b           /* Gold/amber for point mode */
--mode-schedule: #2563eb        /* Blue for schedule mode */
--mode-hybrid: #8b5cf6          /* Purple for hybrid mode */

/* Task States */
--task-completed: #059669       /* Green */
--task-overdue: #dc2626         /* Red */
--task-scheduled: #2563eb       /* Blue */
--task-bonus: #8b5cf6           /* Purple */
```

### Typography Scale

Based on a 1.25 ratio scale:

```css
--text-xs: 0.75rem      /* 12px */
--text-sm: 0.875rem     /* 14px */
--text-base: 1rem       /* 16px */
--text-lg: 1.125rem     /* 18px */
--text-xl: 1.25rem      /* 20px */
--text-2xl: 1.5rem      /* 24px */
--text-3xl: 1.875rem    /* 30px */
--text-4xl: 2.25rem     /* 36px */
```

Usage with utility classes:
```tsx
<h1 className="text-display">Display Heading</h1>
<h2 className="text-heading-1">Main Heading</h2>
<h3 className="text-heading-2">Section Heading</h3>
<p className="text-body">Body text</p>
<span className="text-caption">Caption text</span>
<code className="text-mono">Monospace text</code>
```

### Spacing System

Based on a 4px grid:

```css
--space-1: 4px
--space-2: 8px
--space-3: 12px
--space-4: 16px
--space-6: 24px
--space-8: 32px
--space-12: 48px
--space-16: 64px
--space-20: 80px
--space-24: 96px
```

Usage:
```tsx
<div className="p-4 gap-2">     {/* padding: 16px, gap: 8px */}
<div className="space-y-6">     {/* vertical spacing: 24px */}
```

### Border Radius

```css
--radius-sm: 4px
--radius-md: 6px
--radius-lg: 8px
--radius-xl: 12px
--radius-2xl: 16px
--radius-full: 9999px
```

### Shadows

Light mode shadows:
```css
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05)
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1)
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1)
--shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.1)
```

## Components

### Button

```tsx
import { Button } from "@/components/ui/button";

// Variants
<Button variant="default">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="success">Success</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon">Icon</Button>

// With icons (Lucide React)
<Button>
  <CheckCircle2 className="mr-2 h-4 w-4" />
  Complete
</Button>
```

### Card

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description text</CardDescription>
  </CardHeader>
  <CardContent>
    Main content goes here
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

### Progress Bar

Animated progress bar with shimmer effect:

```tsx
import { Progress } from "@/components/ui/progress";

<Progress
  value={45}
  max={60}
  showLabel={true}
  animate={true}
/>
```

### Dialog (Modal)

With Framer Motion animations:

```tsx
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
      <DialogDescription>Dialog description</DialogDescription>
    </DialogHeader>
    <div>Content goes here</div>
  </DialogContent>
</Dialog>
```

### Input

```tsx
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

<div>
  <Label htmlFor="name">Name</Label>
  <Input id="name" placeholder="Enter name..." />
</div>
```

### Checkbox

```tsx
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

<div className="flex items-center space-x-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">Accept terms</Label>
</div>
```

### Dropdown Menu

```tsx
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Open Menu</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuItem>Settings</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

## Animations

### Animation Presets

Located in `src/lib/animations.ts`:

```typescript
import { taskCardVariants, modalVariants, pageTransitionVariants } from "@/lib/animations";

// Task card with hover effect
<motion.div variants={taskCardVariants} whileHover="hover">
  <TaskCard />
</motion.div>

// Modal with entrance/exit animations
<motion.div variants={modalVariants} initial="hidden" animate="visible" exit="exit">
  <Modal />
</motion.div>
```

### Easing Functions

```typescript
const EASINGS = {
  fast: [0.4, 0.0, 0.2, 1],      // 150ms - Quick interactions
  standard: [0.4, 0.0, 0.2, 1],  // 250ms - Standard UI transitions
  emphasized: [0.0, 0.0, 0.2, 1], // 300ms - Important changes
  spring: [0.34, 1.56, 0.64, 1], // 400ms - Playful, bouncy
  smooth: [0.4, 0.0, 0.6, 1],    // 200ms - Physics-based
};
```

### Custom Animations

```typescript
// Points counter animation
import { animatePointsIncrement } from "@/lib/animations";

animatePointsIncrement(0, 100, 500, (value) => {
  setPoints(value);
});
```

## Theme System

### Using the Theme Provider

The theme provider is already set up in `src/main.tsx`:

```tsx
import { ThemeProvider } from "./contexts/ThemeContext";

<ThemeProvider>
  <App />
</ThemeProvider>
```

### Using the Theme Hook

```tsx
import { useTheme } from "@/hooks/use-theme";

function ThemeToggle() {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();

  return (
    <Button onClick={toggleTheme}>
      {resolvedTheme === "dark" ? <Sun /> : <Moon />}
    </Button>
  );
}
```

Theme options:
- `"light"` - Always light mode
- `"dark"` - Always dark mode
- `"system"` - Follow system preference (default)

## Utility Functions

Located in `src/lib/utils.ts`:

```typescript
import { cn, formatDate, calculateProgress, calculateStreak } from "@/lib/utils";

// Merge Tailwind classes
const classes = cn("text-sm", isActive && "font-bold");

// Format dates
formatDate(new Date());  // "Monday, October 6, 2025"

// Calculate progress percentage
calculateProgress(45, 60);  // 75

// Calculate streak from completions
calculateStreak([
  { date: "2025-10-09" },
  { date: "2025-10-08" },
]);  // 2
```

## Accessibility

### Keyboard Navigation

All components support full keyboard navigation:
- `Tab` / `Shift+Tab` - Navigate focusable elements
- `Enter` / `Space` - Activate buttons and checkboxes
- `Esc` - Close modals and dropdowns
- Arrow keys - Navigate menus

### Focus Indicators

Custom focus rings that are visible only when navigating with keyboard:

```css
:focus-visible {
  outline: 3px solid hsl(var(--primary));
  outline-offset: 2px;
  border-radius: 4px;
}
```

### Screen Reader Support

All components include proper ARIA labels and roles:

```tsx
<Button aria-label="Toggle dark mode">
  <Moon />
</Button>

<div role="progressbar" aria-valuenow={45} aria-valuemax={60}>
  <Progress value={45} max={60} />
</div>
```

### Reduced Motion

Respects `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### High Contrast Mode

Adapts to `prefers-contrast: high`:

```css
@media (prefers-contrast: high) {
  /* Thicker borders, remove subtle shadows */
  .card { border-width: 3px; }
  * { box-shadow: none !important; }
}
```

## File Structure

```
src/
├── components/
│   └── ui/
│       ├── button.tsx          # Button component
│       ├── card.tsx            # Card components
│       ├── checkbox.tsx        # Checkbox component
│       ├── dialog.tsx          # Modal dialog
│       ├── dropdown-menu.tsx   # Dropdown menu
│       ├── input.tsx           # Text input
│       ├── label.tsx           # Form label
│       └── progress.tsx        # Progress bar
├── contexts/
│   └── ThemeContext.tsx        # Theme provider
├── hooks/
│   └── use-theme.ts            # Theme hook
├── lib/
│   ├── animations.ts           # Animation presets
│   └── utils.ts                # Utility functions
├── styles/
│   └── globals.css             # Global styles & design tokens
├── App.tsx                     # Demo application
└── main.tsx                    # Entry point
```

## Adding New Components

To add new shadcn/ui components:

1. Copy component from [shadcn/ui](https://ui.shadcn.com/)
2. Place in `src/components/ui/`
3. Ensure imports use `@/lib/utils` and design tokens
4. Add any custom variants needed for the app

Example:
```bash
# Manually copy component code from shadcn/ui docs
# Or use their CLI (if you install it):
# npx shadcn-ui@latest add badge
```

## Design Patterns

### Consistent Spacing

Use the spacing scale consistently:

```tsx
// Good
<div className="space-y-4 p-6">  {/* 16px and 24px */}

// Avoid arbitrary values
<div className="space-y-[17px] p-[25px]">
```

### Color Usage

Use semantic color variables:

```tsx
// Good
<div className="bg-primary text-primary-foreground">
<div className="bg-success text-success-foreground">

// Avoid direct color values
<div className="bg-blue-600 text-white">
```

### Responsive Design

Design for desktop-first (1024px+):

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
```

## Performance

### Optimizations Included

1. **Framer Motion** - Uses GPU-accelerated transforms
2. **CSS Variables** - Fast theme switching without re-render
3. **Tree-shaking** - Only components you use are bundled
4. **Memoization** - Animation functions use RAF for 60fps

### Best Practices

```tsx
// Memoize expensive calculations
const sortedTasks = useMemo(() =>
  tasks.sort((a, b) => a.points - b.points),
  [tasks]
);

// Avoid inline object creation in props
const variants = useMemo(() => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
}), []);
```

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Next Steps

1. Build application views using these components
2. Implement state management with Zustand
3. Add Tauri backend integration
4. Create additional custom components as needed

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [Radix UI Primitives](https://www.radix-ui.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)

## Support

For issues or questions about the design system, refer to:
- `DESKTOP_UX_DEEP_DESIGN.md` - Full design specifications
- `IMPLEMENTATION_STARTER.md` - Implementation examples
- Component source code in `src/components/ui/`
