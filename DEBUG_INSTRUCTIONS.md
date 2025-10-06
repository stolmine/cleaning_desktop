# How to Use the Layout Debugging System

## Quick Start

1. **Open the app in your browser**
   ```bash
   npm run dev
   ```

2. **Open the browser developer console** (F12 or Cmd+Option+I on Mac)

3. **Enable debugging** by running this command in the console:
   ```javascript
   window.debugLayout.enable()
   ```

4. **Reload the page** to see the debug output

## What You'll See

### Visual Indicators
Once enabled, you'll see:
- **Colored borders** around key layout components
- **Labels** in the top-left corner of each component showing its name
- Different colors for different hierarchy levels:
  - **Red** - AppLayout (root container)
  - **Blue** - Content wrapper
  - **Green** - Main element
  - **Orange** - Motion.div (page animation wrapper)
  - **Cyan** - Page components (DashboardPage, CalendarPage, TasksPage)
  - **Yellow** - PageContent wrapper
  - **Purple** - Feature components (Dashboard, Calendar, TaskList)
  - **Pink** - Sidebar
  - **Lime** - TopBar

### Console Output
You'll see detailed logs for each component:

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

## Available Commands

Run these in the browser console:

```javascript
// Enable debugging
window.debugLayout.enable()

// Disable debugging
window.debugLayout.disable()

// Toggle debugging on/off
window.debugLayout.toggle()

// Check if debugging is enabled
window.debugLayout.isEnabled()
```

## Understanding the Output

### Key Things to Look For

1. **Height Issues**
   - Check if `height: auto` when you expect a specific height
   - Look for `minHeight: 0px` when content should expand
   - Compare `scrollHeight` vs `clientHeight` - if scrollHeight is larger, content is being clipped

2. **Flex Issues**
   - `flex: 0 1 auto` means the element won't grow to fill space
   - `flex: 1 1 auto` means it will grow and shrink
   - `flexShrink: 1` might cause unwanted compression

3. **Overflow Issues**
   - `overflow: hidden` can clip content
   - `overflow: visible` allows content to spill out
   - Check `overflowY: scroll` if you're seeing unexpected scrollbars

4. **Position Issues**
   - `position: static` is the default
   - `position: relative` allows for absolute positioning of children
   - Check if `top`, `left`, `right`, `bottom` values are what you expect

5. **Dimension Discrepancies**
   - `BoundingRect` - The actual space the element takes up
   - `Scroll` - The total content size (including overflow)
   - `Client` - The visible content size (excluding borders/scrollbars)
   - `Offset` - The total element size (including borders)

## Troubleshooting Layout Issues

### Problem: Content is cut off at the bottom

1. Enable debugging
2. Look at the component that contains the cut-off content
3. Check:
   - Is `height` set to a fixed value?
   - Is `overflow: hidden`?
   - Is `flex: 0 1 auto` preventing growth?
   - Does the parent have `minHeight` instead of `height`?

### Problem: Page doesn't fill the screen height

1. Enable debugging
2. Start from the root (`AppLayout (root)`)
3. Work your way down through:
   - Content wrapper
   - Main element
   - Motion.div
   - Page component
4. Check each for:
   - Does it have `flex: 1` to grow?
   - Does it have `min-h-screen` or equivalent?
   - Is the parent flex container?

### Problem: Unexpected scrollbars

1. Enable debugging
2. Look for components where `scrollHeight > clientHeight`
3. Check:
   - Is content overflowing?
   - Is `overflow: scroll` set unnecessarily?
   - Are there fixed heights conflicting with content size?

### Problem: Component not taking expected width/height

1. Enable debugging
2. Look at the visual borders to see actual space
3. Check:
   - Flex properties (`flexGrow`, `flexShrink`, `flexBasis`)
   - Width/height constraints (`minWidth`, `maxWidth`, etc.)
   - Box sizing (`box-sizing: border-box` vs `content-box`)
   - Parent container sizing

## Monitoring Changes

The debug system automatically logs when components:
- Mount (first render)
- Unmount (removed from DOM)
- Resize (dimensions change)

This helps you understand dynamic layout changes as you interact with the app.

## Performance Note

The debug system adds minimal overhead when disabled. When enabled, there's a small performance impact from:
- ResizeObserver monitoring each component
- Console logging
- DOM manipulation for visual borders

**Always disable debugging when you're done:**
```javascript
window.debugLayout.disable()
```

## Components Being Debugged

Current components with debugging enabled:

### Layout Layer
- AppLayout (4 levels: root, content wrapper, main, motion.div)
- Sidebar
- TopBar
- PageContent

### Page Layer
- DashboardPage
- CalendarPage
- TasksPage

### Feature Layer
- Dashboard
- Calendar
- TaskList

## Example Debugging Session

1. **Notice dashboard content is cut off**
   ```javascript
   window.debugLayout.enable()
   // Reload page
   ```

2. **Navigate to Dashboard**
   - Look at visual borders
   - See purple border around Dashboard component
   - See cyan border around DashboardPage
   - See orange border around motion.div

3. **Check console output**
   - Find "Dashboard" logs
   - Look at height values
   - Check if `scrollHeight` > `clientHeight`

4. **Identify the issue**
   - Dashboard has `height: 600px` but content is 800px
   - `overflow: hidden` is clipping the bottom

5. **Fix the issue**
   - Change to `height: auto` or `min-height: 600px`
   - Or change to `overflow: auto` to add scrollbar

6. **Verify the fix**
   - Check console logs again
   - Verify dimensions are correct
   - Check that content is visible

7. **Clean up**
   ```javascript
   window.debugLayout.disable()
   ```

## Additional Resources

- See `/src/hooks/DEBUG_README.md` for detailed technical documentation
- See `/src/hooks/use-debug.ts` for implementation details
- Check browser DevTools "Elements" tab to inspect computed styles

## Tips

1. **Start at the top** - Begin debugging from the root AppLayout and work down
2. **Use visual borders** - They help you quickly identify which component is problematic
3. **Compare siblings** - If one component looks right and another doesn't, compare their styles
4. **Check the parent** - Often layout issues are caused by the parent container, not the child
5. **Watch for animations** - Motion.div animations can temporarily affect layout
6. **Resize the window** - See if layout issues are related to specific screen sizes
7. **Toggle dark mode** - Sometimes theme colors can hide layout issues

## Need More Help?

If you're still stuck:
1. Take a screenshot of the visual borders
2. Copy relevant console logs
3. Note which component appears to be the problem
4. Check if it's a flex, grid, or positioning issue
5. Look at the parent-child relationship in the component hierarchy
