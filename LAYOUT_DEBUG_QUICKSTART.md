# Layout Debugging - Quick Start Guide

## TL;DR

```javascript
// In browser console:
window.debugLayout.enable()
// Reload page
// Check console for detailed logs
// Look at colored borders on screen
```

## What This Does

Adds colored borders and detailed logging to help you understand what's happening with the layout.

## Color Guide

When you see borders on screen:
- **Red** = Root container (AppLayout)
- **Blue** = Content wrapper
- **Green** = Main content area
- **Orange** = Page animation wrapper
- **Cyan** = Page (Dashboard/Calendar/Tasks page)
- **Yellow** = PageContent wrapper
- **Purple** = Feature components (Dashboard, Calendar, TaskList)
- **Pink** = Sidebar
- **Lime** = TopBar

## What Gets Logged

For each component:
```
[DEBUG] ComponentName mounted
  Dimensions: 1920x1080
  Position: top=0, left=0
  Display: flex
  Flex: 1 1 auto
  ClassName: ...
  Children: 2
```

Plus detailed info about:
- Heights/widths (actual, scroll, client, offset)
- Flex properties
- Overflow settings
- Padding/margin
- And more...

## Common Layout Issues & What to Look For

### Issue: Content Cut Off at Bottom

**Look for:**
- `scrollHeight` > `clientHeight` (content is larger than container)
- `overflow: hidden` (hiding the overflow)
- `height: [fixed value]` instead of `height: auto` or `flex: 1`
- `flexShrink: 1` causing compression

**Example:**
```
[DEBUG] Dashboard
  Dimensions:
    Client: 1920x600     ← Container height
    Scroll: 1920x800     ← Content height (larger!)
  Overflow:
    overflowY: hidden    ← Content is being clipped!
```

### Issue: Page Not Filling Screen Height

**Look for:**
- Missing `flex: 1` on intermediate containers
- `height: auto` instead of flex growth
- `minHeight: 0` preventing expansion

**Check this chain:**
1. AppLayout (root) - should have `min-h-screen`
2. Content wrapper - should have `flex: 1`
3. Main - should have `flex: 1`
4. Motion.div - should have `flex: 1`
5. Page component - should have `flex: 1`

**Example:**
```
[DEBUG] DashboardPage
  Flex Styles:
    flex: 0 1 auto       ← Not growing! Should be "1 1 auto"
    flexGrow: 0          ← Not growing!
```

### Issue: Unexpected Scrollbars

**Look for:**
- `overflow: scroll` when it should be `auto` or `visible`
- Content larger than container
- Fixed heights conflicting with dynamic content

**Example:**
```
[DEBUG] PageContent
  Dimensions:
    Client: 1920x1000
    Scroll: 1920x1000    ← Same = no overflow
  Overflow:
    overflowY: scroll    ← But scrollbar still appears!
```

### Issue: Component Not Taking Expected Width

**Look for:**
- Parent not flex/grid container
- Missing `flex: 1` or `width: 100%`
- `maxWidth` constraint

**Example:**
```
[DEBUG] Dashboard
  Size Styles:
    width: 800px
    maxWidth: 800px      ← Constrained!
  Parent display: block  ← Not flex, so flex: 1 won't work
```

## Debugging Workflow

1. **Enable debugging**
   ```javascript
   window.debugLayout.enable()
   ```

2. **Reload page**

3. **Navigate to problem page**

4. **Look at visual borders**
   - Which component has the issue?
   - Is it taking up the expected space?

5. **Check console logs**
   - Find the component by name
   - Look at dimensions
   - Check flex properties
   - Verify overflow settings

6. **Trace the hierarchy**
   - Start at root (red border)
   - Follow down to problem component
   - Check each level has proper flex settings

7. **Compare dimensions**
   - `BoundingRect` = what you see
   - `Scroll` = total content
   - `Client` = visible content
   - If Scroll > Client = overflow

8. **Make your fix**

9. **Verify in console**
   - Dimension changes should log automatically
   - Or reload to see fresh logs

10. **Disable debugging**
    ```javascript
    window.debugLayout.disable()
    ```

## Quick Commands

```javascript
// Enable
window.debugLayout.enable()

// Disable
window.debugLayout.disable()

// Toggle
window.debugLayout.toggle()

// Check status
window.debugLayout.isEnabled()
```

## Example: Debugging Dashboard Height Issue

**Symptoms:** Dashboard content is cut off at bottom

**Steps:**
1. Enable debugging: `window.debugLayout.enable()`
2. Reload and go to Dashboard
3. Look at purple border (Dashboard component)
4. Check console for "Dashboard" logs
5. Find: `Scroll: 1920x800` but `Client: 1920x600`
6. This means content (800px) is larger than container (600px)
7. Check: `overflow: hidden` - content is being clipped!
8. **Fix:** Change to `overflow: auto` or `height: auto`
9. Verify: Reload, check logs again
10. Disable debugging: `window.debugLayout.disable()`

## Tips

- **Start at the top** - Check AppLayout first, then work down
- **Use visual borders** - Instantly see what's taking space
- **Watch the resize logs** - Components log when they change size
- **Compare siblings** - If one works and another doesn't, compare their logs
- **Check the parent** - Often the parent is the problem, not the child
- **Reload after changes** - Some CSS changes need a reload to see in logs

## Interpreting Flex Values

| flex value | flexGrow | flexShrink | flexBasis | Meaning |
|------------|----------|------------|-----------|---------|
| `0 1 auto` | 0 | 1 | auto | Won't grow, will shrink |
| `1 1 auto` | 1 | 1 | auto | Will grow and shrink |
| `1 1 0%` | 1 | 1 | 0% | Will grow/shrink, ignore content size |
| `0 0 auto` | 0 | 0 | auto | Fixed size, won't grow or shrink |

**For full-height layouts, you typically want `flex: 1 1 auto` or `flex: 1`**

## Common CSS Classes and Their Meanings

| Class | Meaning | Flex Equivalent |
|-------|---------|----------------|
| `flex-1` | Grow to fill space | `flex: 1 1 0%` |
| `flex-auto` | Grow/shrink based on content | `flex: 1 1 auto` |
| `flex-none` | Don't grow or shrink | `flex: 0 0 auto` |
| `min-h-screen` | Minimum height = viewport | `min-height: 100vh` |
| `h-full` | 100% height | `height: 100%` |
| `h-screen` | Viewport height | `height: 100vh` |

## Files

- **Debug hook**: `/Users/why/repos/cleaning_desktop/src/hooks/use-debug.ts`
- **Full documentation**: `/Users/why/repos/cleaning_desktop/src/hooks/DEBUG_README.md`
- **Component list**: `/Users/why/repos/cleaning_desktop/DEBUG_COMPONENTS_SUMMARY.md`
- **This guide**: `/Users/why/repos/cleaning_desktop/LAYOUT_DEBUG_QUICKSTART.md`

## Still Stuck?

1. Take screenshot of visual borders
2. Copy relevant console logs
3. Note which component (by color) seems wrong
4. Check if it's a flex, height, or overflow issue
5. Trace up the hierarchy to find where flex chain breaks

## Remember

**Always disable debugging when done:**
```javascript
window.debugLayout.disable()
```

It adds performance overhead and clutters the console!
