# Debug-Instrumented Components

This document lists all components that have been instrumented with the debug hook.

## Debug Hook Location
`/Users/why/repos/cleaning_desktop/src/hooks/use-debug.ts`

## Instrumented Components

### Layout Components

#### 1. AppLayout (`/src/components/layout/AppLayout.tsx`)
- **Level 1 (Root)**: `AppLayout (root)` - Red border
- **Level 2 (Content Wrapper)**: `AppLayout (content wrapper)` - Blue border
- **Level 3 (Main)**: `AppLayout (main)` - Green border
- **Level 4 (Motion.div)**: `AppLayout (motion.div)` - Orange border

#### 2. Sidebar (`/src/components/layout/Sidebar.tsx`)
- **Component**: `Sidebar` - Pink border
- **Element**: `<motion.aside>`

#### 3. TopBar (`/src/components/layout/TopBar.tsx`)
- **Component**: `TopBar` - Lime border
- **Element**: `<header>`

#### 4. PageContent (`/src/components/layout/PageContent.tsx`)
- **Component**: `PageContent` - Yellow border
- **Element**: `<div>` container

### Page Components

#### 5. DashboardPage (`/src/pages/DashboardPage.tsx`)
- **Component**: `DashboardPage` - Cyan border
- **Element**: `<div>` wrapper with `flex-1 flex flex-col`

#### 6. CalendarPage (`/src/pages/CalendarPage.tsx`)
- **Component**: `CalendarPage` - Cyan border
- **Element**: `<div>` wrapper with `flex-1 flex flex-col`

#### 7. TasksPage (`/src/pages/TasksPage.tsx`)
- **Component**: `TasksPage` - Cyan border
- **Element**: `<div>` wrapper with `flex-1 flex flex-col`

### Feature Components

#### 8. Dashboard (`/src/components/dashboard/Dashboard.tsx`)
- **Component**: `Dashboard` - Purple border
- **Element**: `<div>` with `container mx-auto p-6 space-y-6`

#### 9. Calendar (`/src/components/calendar/Calendar.tsx`)
- **Component**: `Calendar` - Purple border
- **Element**: `<div>` with `space-y-6`

#### 10. TaskList (`/src/components/tasks/TaskList.tsx`)
- **Component**: `TaskList` - Purple border
- **Element**: `<div>` with `space-y-6`

## Component Hierarchy

```
AppLayout (root) [RED]
├── Sidebar [PINK]
└── Content Wrapper [BLUE]
    ├── TopBar [LIME]
    └── Main [GREEN]
        └── Motion.div [ORANGE]
            └── Page Components [CYAN]
                ├── DashboardPage
                │   └── Dashboard [PURPLE]
                ├── CalendarPage
                │   └── PageContent [YELLOW]
                │       └── Calendar [PURPLE]
                └── TasksPage
                    └── PageContent [YELLOW]
                        └── TaskList [PURPLE]
```

## Color Legend

| Color  | Level/Purpose           | Example Components                      |
|--------|------------------------|------------------------------------------|
| Red    | Root container         | AppLayout (root)                        |
| Blue   | Content wrapper        | AppLayout (content wrapper)             |
| Green  | Main content area      | AppLayout (main)                        |
| Orange | Animation wrapper      | AppLayout (motion.div)                  |
| Cyan   | Page components        | DashboardPage, CalendarPage, TasksPage  |
| Yellow | Page content wrapper   | PageContent                             |
| Purple | Feature components     | Dashboard, Calendar, TaskList           |
| Pink   | Navigation             | Sidebar                                 |
| Lime   | Header/TopBar          | TopBar                                  |

## Debug Information Logged

For each component, when debugging is enabled, you'll see:

1. **Mount/Unmount Events**
   - "[DEBUG] {ComponentName} mounted"
   - "[DEBUG] {ComponentName} unmounted"

2. **Dimensions**
   - BoundingRect (width x height)
   - Position (top, left, right, bottom)
   - Scroll dimensions
   - Client dimensions
   - Offset dimensions

3. **Layout Styles**
   - display
   - position
   - boxSizing

4. **Size Styles**
   - width, height
   - minWidth, minHeight
   - maxWidth, maxHeight

5. **Flex Styles** (if display: flex)
   - flex
   - flexDirection
   - flexGrow, flexShrink, flexBasis
   - alignItems, justifyContent

6. **Spacing**
   - padding
   - margin

7. **Overflow**
   - overflow
   - overflowX, overflowY

8. **Additional Info**
   - className
   - Number of children

9. **Resize Events**
   - Logged whenever component dimensions change

## How to Enable Debugging

```javascript
// In browser console
window.debugLayout.enable()
// Then reload the page
```

## How to Disable Debugging

```javascript
// In browser console
window.debugLayout.disable()
// Then reload the page
```

## Expected Output Example

When you navigate to the Dashboard page, you should see logs in this order:

1. AppLayout (root) mounted
2. Sidebar mounted
3. AppLayout (content wrapper) mounted
4. TopBar mounted
5. AppLayout (main) mounted
6. AppLayout (motion.div) mounted
7. DashboardPage mounted
8. Dashboard mounted
9. [Multiple resize events as layout stabilizes]

Each log will include detailed dimension and style information.

## Adding Debug to New Components

To add debugging to a new component:

```typescript
import { useDebug } from '@/hooks/use-debug';

export function MyComponent() {
  const debugRef = useDebug({
    componentName: 'MyComponent',
    borderColor: 'cyan', // Choose a unique color
  });

  return (
    <div ref={debugRef}>
      {/* component content */}
    </div>
  );
}
```

## Notes

- Debug hook uses ResizeObserver to monitor dimension changes
- Visual borders are added with CSS and don't affect layout
- Labels are positioned absolutely in the top-left corner
- Debugging has minimal performance impact when disabled
- All console output is grouped for easy reading
- Generic type support: `useDebug<HTMLDivElement>()` for type safety
