# Layout Debugging System

This directory contains a comprehensive debugging system to help identify and resolve layout issues in the application.

## Overview

The debugging system provides:
1. **Visual debugging** - Colored borders around components
2. **Console logging** - Detailed information about component dimensions, styles, and lifecycle
3. **Resize monitoring** - Automatic logging when components resize
4. **Easy toggle** - Enable/disable via localStorage or environment variable

## How to Enable Debugging

### Method 1: Browser Console (Recommended)
Open your browser's developer console and run:

```javascript
window.debugLayout.enable()
```

Then reload the page to see the debug output.

### Method 2: Environment Variable
Add to your `.env` file:

```
VITE_DEBUG_LAYOUT=true
```

Then restart the dev server.

### Method 3: localStorage
In the browser console:

```javascript
localStorage.setItem('DEBUG_LAYOUT', 'true')
```

Then reload the page.

## How to Disable Debugging

In the browser console:

```javascript
window.debugLayout.disable()
```

Or:

```javascript
localStorage.setItem('DEBUG_LAYOUT', 'false')
```

Then reload the page.

## Available Commands

The following commands are available via `window.debugLayout`:

- `window.debugLayout.enable()` - Enable debugging
- `window.debugLayout.disable()` - Disable debugging
- `window.debugLayout.toggle()` - Toggle debugging on/off
- `window.debugLayout.isEnabled()` - Check if debugging is currently enabled

## Visual Debugging Colors

When debugging is enabled, components will have colored borders:

- **Red** - AppLayout (root)
- **Blue** - AppLayout (content wrapper)
- **Green** - AppLayout (main element)
- **Orange** - AppLayout (motion.div)
- **Cyan** - Page components (DashboardPage, CalendarPage, TasksPage)
- **Yellow** - PageContent wrapper
- **Purple** - Feature components (Dashboard, Calendar, TaskList)
- **Pink** - Sidebar
- **Lime** - TopBar

Each component will also display a label in the top-left corner showing its name.

## Console Output

When a component mounts, you'll see detailed information in the console:

```
[DEBUG] AppLayout (root) mounted
  Dimensions:
    BoundingRect: 1920x1080
    Position: top=0, left=0, right=1920, bottom=1080
    Scroll: 1920x1080
    Client: 1920x1080
    Offset: 1920x1080
  Layout Styles:
    display: flex
    position: static
    boxSizing: border-box
  Size Styles:
    width: 1920px
    height: 1080px
    minWidth: 0px
    minHeight: 100vh
    maxWidth: none
    maxHeight: none
  Flex Styles:
    flex: 0 1 auto
    flexDirection: row
    flexGrow: 0
    flexShrink: 1
    flexBasis: auto
    alignItems: normal
    justifyContent: normal
  Spacing:
    padding: 0px
    margin: 0px
  Overflow:
    overflow: visible
    overflowX: visible
    overflowY: visible
  ClassName: flex min-h-screen bg-background
  Children: 2
```

## Debugging Components

Components that currently have debugging enabled:

### Layout Components
- AppLayout (root, content wrapper, main, motion.div)
- Sidebar
- TopBar
- PageContent

### Page Components
- DashboardPage
- CalendarPage
- TasksPage

### Feature Components
- Dashboard
- Calendar
- TaskList

## Adding Debug to New Components

To add debugging to a new component:

```typescript
import { useDebug } from '@/hooks/use-debug';

export function MyComponent() {
  const debugRef = useDebug({
    componentName: 'MyComponent',
    borderColor: 'red', // Choose a unique color
  });

  return (
    <div ref={debugRef}>
      {/* Your component content */}
    </div>
  );
}
```

## Debug Hook Options

The `useDebug` hook accepts the following options:

```typescript
interface DebugOptions {
  componentName: string;      // Required: Name to display in logs
  borderColor?: string;        // Optional: CSS color for border
  enabled?: boolean;           // Optional: Override global enabled state
  logDimensions?: boolean;     // Optional: Log dimensions (default: true)
  logStyles?: boolean;         // Optional: Log computed styles (default: true)
  logChildren?: boolean;       // Optional: Log child count (default: true)
}
```

## Troubleshooting

### Debug output not appearing
1. Make sure you've enabled debugging using one of the methods above
2. Reload the page after enabling
3. Check that the component is actually mounting
4. Open the browser console to see logs

### Visual borders not showing
1. Make sure debugging is enabled
2. Check that `borderColor` is specified in the `useDebug` options
3. Verify the component is rendering

### Too much output
You can disable specific logging types:

```typescript
const debugRef = useDebug({
  componentName: 'MyComponent',
  borderColor: 'red',
  logDimensions: false,  // Disable dimension logging
  logStyles: false,      // Disable style logging
  logChildren: false,    // Disable children count logging
});
```

## Performance Considerations

- Debug mode adds minimal overhead when disabled
- When enabled, there's a small performance impact from:
  - ResizeObserver monitoring
  - Console logging
  - DOM manipulation for visual borders
- **Do not enable in production** - this is a development-only tool

## Tips for Layout Debugging

1. **Start at the top** - Enable debugging and look at the root AppLayout first
2. **Check flex properties** - Look for unexpected flex-shrink or flex-basis values
3. **Watch for height issues** - Check if containers have explicit heights or flex-1
4. **Monitor resizing** - Components log when they resize, helping identify layout shifts
5. **Compare dimensions** - Look for differences between scrollHeight, clientHeight, and offsetHeight
6. **Check overflow** - See if content is being clipped unexpectedly
7. **Verify hierarchy** - Use the visual borders to understand component nesting

## Example Workflow

1. Enable debugging:
   ```javascript
   window.debugLayout.enable()
   ```

2. Reload the page

3. Navigate to the page with the issue

4. Open the browser console

5. Look for:
   - Components that aren't taking up expected space
   - Unexpected overflow values
   - Missing flex properties
   - Height/width discrepancies

6. Use the visual borders to identify:
   - Which component is causing the issue
   - The hierarchy of containers
   - Space allocation

7. Make fixes and test

8. Disable debugging when done:
   ```javascript
   window.debugLayout.disable()
   ```
