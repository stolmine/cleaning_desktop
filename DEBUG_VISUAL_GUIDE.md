# Layout Debugging System - Visual Guide

## What You'll See When Debug Mode Is Enabled

### Visual Indicators on Screen

```
┌─────────────────────────────────────────────────────────────────────┐
│ AppLayout (root) [RED BORDER]                                        │
│ ┌────────┐ ┌─────────────────────────────────────────────────────┐ │
│ │        │ │ TopBar [LIME BORDER]                                 │ │
│ │        │ ├─────────────────────────────────────────────────────┤ │
│ │ Side   │ │ Motion.div [ORANGE BORDER]                          │ │
│ │ bar    │ │ ┌─────────────────────────────────────────────────┐ │ │
│ │        │ │ │ DashboardPage [CYAN BORDER]                      │ │ │
│ │ [PINK] │ │ │ ┌─────────────────────────────────────────────┐ │ │ │
│ │        │ │ │ │ Dashboard [PURPLE BORDER]                    │ │ │ │
│ │        │ │ │ │                                              │ │ │ │
│ │        │ │ │ │  [Your dashboard content here]               │ │ │ │
│ │        │ │ │ │                                              │ │ │ │
│ │        │ │ │ └─────────────────────────────────────────────┘ │ │ │
│ │        │ │ └─────────────────────────────────────────────────┘ │ │
│ │        │ └─────────────────────────────────────────────────────┘ │
│ └────────┘                                                          │
└─────────────────────────────────────────────────────────────────────┘

Each component will have:
- Colored border (3px solid)
- Label in top-left corner
- Outline for visibility
```

## Console Output Structure

```
[DEBUG] Layout debugging utilities available via window.debugLayout
  ↓
[DEBUG] AppLayout (root) mounted
  ↓ Dimensions:
  │   BoundingRect: 1920x1080
  │   Position: top=0, left=0, right=1920, bottom=1080
  │   Scroll: 1920x1080
  │   Client: 1920x1080
  │   Offset: 1920x1080
  ↓ Layout Styles:
  │   display: flex
  │   position: static
  │   boxSizing: border-box
  ↓ Size Styles:
  │   width: 1920px
  │   height: 1080px
  │   minWidth: 0px
  │   minHeight: 100vh
  │   maxWidth: none
  │   maxHeight: none
  ↓ Flex Styles:
  │   flex: 0 1 auto
  │   flexDirection: row
  │   flexGrow: 0
  │   flexShrink: 1
  │   flexBasis: auto
  │   alignItems: normal
  │   justifyContent: normal
  ↓ Spacing:
  │   padding: 0px
  │   margin: 0px
  ↓ Overflow:
  │   overflow: visible
  │   overflowX: visible
  │   overflowY: visible
  ↓ ClassName: flex min-h-screen bg-background
  └ Children: 2
```

## Color-Coded Component Hierarchy

```
🔴 RED         → AppLayout (root)
  │
  ├─ 🟣 PINK     → Sidebar
  │
  └─ 🔵 BLUE     → AppLayout (content wrapper)
      │
      ├─ 🟢 LIME     → TopBar
      │
      └─ 🟢 GREEN    → AppLayout (main)
          │
          └─ 🟠 ORANGE  → AppLayout (motion.div)
              │
              └─ 🔷 CYAN    → Page Component
                  │
                  └─ Choice of:
                      │
                      ├─ 🟡 YELLOW  → PageContent
                      │   │
                      │   ├─ 🟣 PURPLE → Calendar
                      │   └─ 🟣 PURPLE → TaskList
                      │
                      └─ 🟣 PURPLE → Dashboard (direct)
```

## Understanding the Visual Output

### Normal Layout (No Issues)

```
┌──────────────────────────────────────────┐  ← Red border fills screen
│ Root                                      │
│ ┌────┐ ┌────────────────────────────┐   │
│ │ S  │ │ Top                         │   │  ← Lime border at top
│ │ i  │ ├────────────────────────────┤   │
│ │ d  │ │ ┌────────────────────────┐ │   │
│ │ e  │ │ │ Page Content            │ │   │  ← Purple border fills area
│ │ b  │ │ │                         │ │   │
│ │ a  │ │ │ All content visible     │ │   │  ← Everything fits
│ │ r  │ │ │                         │ │   │
│ │    │ │ └────────────────────────┘ │   │
│ └────┘ └────────────────────────────┘   │
└──────────────────────────────────────────┘
```

### Problem: Content Cut Off

```
┌──────────────────────────────────────────┐
│ Root                                      │
│ ┌────┐ ┌────────────────────────────┐   │
│ │ S  │ │ Top                         │   │
│ │ i  │ ├────────────────────────────┤   │
│ │ d  │ │ ┌────────────────────────┐ │   │
│ │ e  │ │ │ Page Content            │ │   │  ← Purple border smaller
│ │ b  │ │ │ Visible content         │ │   │     than it should be
│ │ a  │ │ │                         │ │   │
│ │ r  │ │ └────────────────────────┘ │   │  ← Border stops here
│ │    │ │   Hidden content here ⚠️    │   │     but content continues
│ └────┐ └────────────────────────────┘   │     (no border = not visible)
└──────────────────────────────────────────┘
                ↑
        Content outside border = clipped!
```

Console shows:
```
[DEBUG] Dashboard
  Dimensions:
    Client: 1920x400     ← Visible area (small!)
    Scroll: 1920x800     ← Total content (large!)
                            ⚠️ Scroll > Client = overflow!
  Overflow:
    overflowY: hidden    ← Content is being clipped!
```

### Problem: Not Filling Screen

```
┌──────────────────────────────────────────┐
│ Root                                      │
│ ┌────┐ ┌────────────────────────────┐   │
│ │ S  │ │ Top                         │   │
│ │ i  │ ├────────────────────────────┤   │
│ │ d  │ │ ┌────────────────────────┐ │   │
│ │ e  │ │ │ Page Content            │ │   │  ← Purple border doesn't
│ │ b  │ │ │                         │ │   │     fill available space
│ │ a  │ │ └────────────────────────┘ │   │  ← Border stops early
│ │ r  │ │                             │   │
│ │    │ │    Empty space here ⚠️      │   │  ← Wasted space
│ └────┘ └────────────────────────────┘   │
└──────────────────────────────────────────┘
         ↑
   Component not growing to fill space
```

Console shows:
```
[DEBUG] DashboardPage
  Flex Styles:
    flexGrow: 0          ← Not growing! ⚠️
                            Should be 1
```

## Dimension Meanings

```
Element Box Model:
┌────────────────────────────────┐
│        Margin (transparent)     │
│  ┌──────────────────────────┐  │
│  │    Border                 │  │
│  │  ┌────────────────────┐  │  │
│  │  │   Padding          │  │  │
│  │  │  ┌──────────────┐  │  │  │
│  │  │  │   Content    │  │  │  │
│  │  │  │              │  │  │  │
│  │  │  └──────────────┘  │  │  │ ← Client (visible area)
│  │  │                    │  │  │
│  │  └────────────────────┘  │  │
│  │                          │  │ ← Offset (including border)
│  └──────────────────────────┘  │
│                                 │
└─────────────────────────────────┘ ← Bounding Rect (including all)

If there's overflow:
  ┌──────────────────────┐
  │  Visible area        │ ← Client: 300px
  │  (Client)            │
  └──────────────────────┘
  │  Hidden content      │ } Scroll: 500px
  │  (overflow)          │ }
  └──────────────────────┘
       ↑
  Scroll > Client = content is clipped or scrollable
```

## Flex Properties Visual Guide

### flex: 0 1 auto (Default - Won't Grow)
```
Container (flex)
┌─────────────────────────────────┐
│ [Item 1] [Item 2]  <empty>      │ ← Items don't grow to fill
└─────────────────────────────────┘
  flexGrow: 0 = Don't grow
```

### flex: 1 1 auto (Grow to Fill)
```
Container (flex)
┌─────────────────────────────────┐
│ [    Item 1    ] [    Item 2   ]│ ← Items grow to fill space
└─────────────────────────────────┘
  flexGrow: 1 = Grow to fill
```

### flex: 0 0 auto (Fixed - Won't Grow or Shrink)
```
Container (flex, small)
┌───────────────┐
│ [Item 1 overfl│ow] [Item 2]    ← Items maintain size even if it overflows
└───────────────┘
  flexShrink: 0 = Don't shrink
```

## Reading the Console Logs

### Step-by-Step Interpretation

```
[DEBUG] Dashboard mounted
```
✅ Component has rendered

```
  Dimensions:
    BoundingRect: 1680x900
```
✅ Component takes up 1680x900 pixels on screen

```
    Position: top=80, left=240, right=1920, bottom=980
```
✅ Located 80px from top, 240px from left

```
    Scroll: 1680x900
    Client: 1680x900
```
✅ No overflow (scroll and client are equal)

```
    Scroll: 1680x1200
    Client: 1680x900
```
⚠️ Content overflow! 300px of hidden content

```
  Display: flex
```
✅ Component is a flex container

```
  Flex: 1 1 auto
  flexGrow: 1
```
✅ Component will grow to fill available space

```
  Flex: 0 1 auto
  flexGrow: 0
```
⚠️ Component won't grow - might not fill space

```
  Overflow:
    overflowY: hidden
```
⚠️ Vertical overflow is hidden - content might be clipped

```
  Overflow:
    overflowY: auto
```
✅ Scrollbar will appear if needed

## Common Patterns to Look For

### Good Pattern (Full Height Layout)
```
[DEBUG] AppLayout (root)
  Flex: 0 1 auto
  minHeight: 100vh          ← Fills screen
  └─ [DEBUG] Content Wrapper
      Flex: 1 1 auto         ← Grows to fill
      └─ [DEBUG] Main
          Flex: 1 1 auto     ← Grows to fill
          └─ [DEBUG] Page
              Flex: 1 1 auto ← Grows to fill
```

### Bad Pattern (Won't Fill Height)
```
[DEBUG] AppLayout (root)
  Flex: 0 1 auto
  minHeight: 100vh          ← Fills screen
  └─ [DEBUG] Content Wrapper
      Flex: 0 1 auto         ⚠️ Won't grow!
      └─ [DEBUG] Main
          Flex: 0 1 auto     ⚠️ Won't grow!
          └─ [DEBUG] Page
              Flex: 0 1 auto ⚠️ Won't grow!
```

## Quick Reference - What to Check

### ✅ Healthy Component
- BoundingRect shows expected size
- Client ≈ Scroll (no significant overflow)
- flexGrow: 1 (if it should fill space)
- overflow: auto or visible (if content should scroll)
- Parent is flex container (if using flex: 1)

### ⚠️ Problem Component
- BoundingRect is 0x0 or very small
- Scroll >> Client (content overflow)
- flexGrow: 0 (when it should fill space)
- overflow: hidden (when content needs to show)
- Fixed height with large content

## Tips for Using Visual Debug

1. **Follow the colors** from root (red) to your component
2. **Check if borders fill expected areas** - gaps indicate issues
3. **Look for borders that stop abruptly** - content might be clipped
4. **Compare sibling components** - similar components should have similar borders
5. **Resize window** - see if borders adjust appropriately
6. **Check label position** - labels stay at top-left of component

## Example Debugging Session

**Problem**: Dashboard content is cut off

**Visual Check**:
```
Purple border (Dashboard) is smaller than expected
→ Content extends beyond purple border
→ No border where content should be = clipped
```

**Console Check**:
```
[DEBUG] Dashboard
  Scroll: 1920x1200  ← Content size
  Client: 1920x800   ← Visible size
                        (1200 > 800 = overflow!)
  overflow: hidden   ← Clipping the overflow
```

**Solution**: Change `overflow: hidden` to `overflow: auto`

**Verify**:
```
Purple border now extends to show all content
Scrollbar appears if needed
Console shows Client increases or scroll appears
```

## Remember

**Enable**: `window.debugLayout.enable()`
**Reload**: Refresh to see borders and logs
**Disable**: `window.debugLayout.disable()`

The visual indicators and console logs work together to give you a complete picture of the layout!
