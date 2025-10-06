import { useEffect, useRef, useState, RefObject } from 'react';

interface DebugOptions {
  componentName: string;
  borderColor?: string;
  enabled?: boolean;
  logDimensions?: boolean;
  logStyles?: boolean;
  logChildren?: boolean;
}

// Check if debugging is enabled
const isDebugEnabled = (): boolean => {
  if (typeof window === 'undefined') return false;

  // Check localStorage first
  const localStorageDebug = localStorage.getItem('DEBUG_LAYOUT');
  if (localStorageDebug !== null) {
    return localStorageDebug === 'true';
  }

  // Check environment variable
  return import.meta.env.DEV && import.meta.env.VITE_DEBUG_LAYOUT === 'true';
};

// Get computed styles for an element
const getComputedStylesForLogging = (element: HTMLElement) => {
  const computed = window.getComputedStyle(element);
  return {
    display: computed.display,
    position: computed.position,
    width: computed.width,
    height: computed.height,
    minWidth: computed.minWidth,
    minHeight: computed.minHeight,
    maxWidth: computed.maxWidth,
    maxHeight: computed.maxHeight,
    flex: computed.flex,
    flexDirection: computed.flexDirection,
    flexGrow: computed.flexGrow,
    flexShrink: computed.flexShrink,
    flexBasis: computed.flexBasis,
    alignItems: computed.alignItems,
    justifyContent: computed.justifyContent,
    overflow: computed.overflow,
    overflowX: computed.overflowX,
    overflowY: computed.overflowY,
    boxSizing: computed.boxSizing,
    padding: computed.padding,
    margin: computed.margin,
  };
};

// Get element dimensions
const getDimensions = (element: HTMLElement) => {
  const rect = element.getBoundingClientRect();
  return {
    width: rect.width,
    height: rect.height,
    top: rect.top,
    left: rect.left,
    right: rect.right,
    bottom: rect.bottom,
    scrollWidth: element.scrollWidth,
    scrollHeight: element.scrollHeight,
    clientWidth: element.clientWidth,
    clientHeight: element.clientHeight,
    offsetWidth: element.offsetWidth,
    offsetHeight: element.offsetHeight,
  };
};

// Log component information
const logComponentInfo = (
  componentName: string,
  element: HTMLElement,
  options: DebugOptions
) => {
  const dimensions = options.logDimensions !== false ? getDimensions(element) : null;
  const styles = options.logStyles !== false ? getComputedStylesForLogging(element) : null;
  const childrenCount = options.logChildren !== false ? element.children.length : null;
  const className = element.className;

  console.group(`[DEBUG] ${componentName}`);

  if (dimensions) {
    console.log('Dimensions:', {
      'BoundingRect': `${Math.round(dimensions.width)}x${Math.round(dimensions.height)}`,
      'Position': `top=${Math.round(dimensions.top)}, left=${Math.round(dimensions.left)}, right=${Math.round(dimensions.right)}, bottom=${Math.round(dimensions.bottom)}`,
      'Scroll': `${dimensions.scrollWidth}x${dimensions.scrollHeight}`,
      'Client': `${dimensions.clientWidth}x${dimensions.clientHeight}`,
      'Offset': `${dimensions.offsetWidth}x${dimensions.offsetHeight}`,
    });
  }

  if (styles) {
    console.log('Layout Styles:', {
      display: styles.display,
      position: styles.position,
      boxSizing: styles.boxSizing,
    });

    console.log('Size Styles:', {
      width: styles.width,
      height: styles.height,
      minWidth: styles.minWidth,
      minHeight: styles.minHeight,
      maxWidth: styles.maxWidth,
      maxHeight: styles.maxHeight,
    });

    if (styles.display === 'flex' || styles.display === 'inline-flex') {
      console.log('Flex Styles:', {
        flex: styles.flex,
        flexDirection: styles.flexDirection,
        flexGrow: styles.flexGrow,
        flexShrink: styles.flexShrink,
        flexBasis: styles.flexBasis,
        alignItems: styles.alignItems,
        justifyContent: styles.justifyContent,
      });
    }

    console.log('Spacing:', {
      padding: styles.padding,
      margin: styles.margin,
    });

    console.log('Overflow:', {
      overflow: styles.overflow,
      overflowX: styles.overflowX,
      overflowY: styles.overflowY,
    });
  }

  if (className) {
    console.log('ClassName:', className);
  }

  if (childrenCount !== null) {
    console.log('Children:', childrenCount);
  }

  console.groupEnd();
};

/**
 * Debug hook for layout issues
 *
 * Usage:
 * ```tsx
 * const debugRef = useDebug({
 *   componentName: 'MyComponent',
 *   borderColor: 'red',
 * });
 *
 * return <div ref={debugRef}>...</div>
 * ```
 *
 * Or for specific element types:
 * ```tsx
 * const debugRef = useDebug<HTMLDivElement>({
 *   componentName: 'MyComponent',
 *   borderColor: 'red',
 * });
 * ```
 *
 * Enable debugging:
 * - Set localStorage.setItem('DEBUG_LAYOUT', 'true') in browser console
 * - Or set VITE_DEBUG_LAYOUT=true in .env file
 */
export function useDebug<T extends HTMLElement = HTMLDivElement>(
  options: DebugOptions
): RefObject<T | null> {
  const ref = useRef<T | null>(null);
  const { componentName, borderColor, enabled: explicitEnabled } = options;

  // Read debug state once on mount, not on every render
  const [debugEnabled] = useState(() => explicitEnabled ?? isDebugEnabled());

  useEffect(() => {
    if (!debugEnabled || !ref.current) return;

    const element = ref.current;

    // Log on mount
    console.log(`[DEBUG] ${componentName} mounted`);
    logComponentInfo(componentName, element, options);

    // Add visual debugging border
    if (borderColor) {
      const originalBorder = element.style.border;
      element.style.border = `3px solid ${borderColor}`;
      element.style.outline = `1px solid ${borderColor}`;
      element.style.outlineOffset = '-1px';

      // Add a label
      const label = document.createElement('div');
      label.textContent = componentName;
      label.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        background: ${borderColor};
        color: white;
        padding: 2px 6px;
        font-size: 10px;
        font-weight: bold;
        z-index: 10000;
        pointer-events: none;
        font-family: monospace;
      `;

      if (element.style.position === 'static' || !element.style.position) {
        element.style.position = 'relative';
      }

      element.appendChild(label);

      // Cleanup function
      return () => {
        element.style.border = originalBorder;
        element.style.outline = '';
        element.style.outlineOffset = '';
        if (label.parentNode === element) {
          element.removeChild(label);
        }
      };
    }

    // Log on resize
    const resizeObserver = new ResizeObserver(() => {
      console.log(`[DEBUG] ${componentName} resized`);
      logComponentInfo(componentName, element, options);
    });

    resizeObserver.observe(element);

    // Log on unmount
    return () => {
      console.log(`[DEBUG] ${componentName} unmounted`);
      resizeObserver.disconnect();
    };
  }, [componentName, borderColor, debugEnabled]);

  return ref;
}

/**
 * Enable debug mode programmatically
 */
export function enableDebug() {
  localStorage.setItem('DEBUG_LAYOUT', 'true');
  console.log('[DEBUG] Layout debugging enabled. Reload the page to see debug output.');
}

/**
 * Disable debug mode programmatically
 */
export function disableDebug() {
  localStorage.setItem('DEBUG_LAYOUT', 'false');
  console.log('[DEBUG] Layout debugging disabled. Reload the page.');
}

/**
 * Toggle debug mode
 */
export function toggleDebug() {
  const current = isDebugEnabled();
  if (current) {
    disableDebug();
  } else {
    enableDebug();
  }
}

// Make debug functions available globally for easy console access
if (typeof window !== 'undefined') {
  (window as any).debugLayout = {
    enable: enableDebug,
    disable: disableDebug,
    toggle: toggleDebug,
    isEnabled: isDebugEnabled,
  };

  console.log('[DEBUG] Layout debugging utilities available via window.debugLayout');
  console.log('  - window.debugLayout.enable() - Enable debugging');
  console.log('  - window.debugLayout.disable() - Disable debugging');
  console.log('  - window.debugLayout.toggle() - Toggle debugging');
  console.log('  - window.debugLayout.isEnabled() - Check if debugging is enabled');
}
