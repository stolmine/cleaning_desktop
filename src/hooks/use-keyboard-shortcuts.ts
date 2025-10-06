import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUIStore } from '@/store/ui-store';

interface KeyboardShortcut {
  key: string;
  ctrl?: boolean;
  meta?: boolean;
  shift?: boolean;
  action: () => void;
  description: string;
}

export function useKeyboardShortcuts(
  shortcuts: KeyboardShortcut[] = [],
  enabled: boolean = true
) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const cmdOrCtrl = isMac ? event.metaKey : event.ctrlKey;

      for (const shortcut of shortcuts) {
        const keyMatches = event.key.toLowerCase() === shortcut.key.toLowerCase();
        const modifierMatches =
          (shortcut.ctrl || shortcut.meta ? cmdOrCtrl : true) &&
          (shortcut.shift ? event.shiftKey : !event.shiftKey);

        if (keyMatches && modifierMatches) {
          const target = event.target as HTMLElement;
          const isInput =
            target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.isContentEditable;

          if (!isInput || shortcut.key === 'Escape') {
            event.preventDefault();
            shortcut.action();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts, enabled]);
}

export function useGlobalKeyboardShortcuts() {
  const navigate = useNavigate();
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);

  const shortcuts: KeyboardShortcut[] = [
    {
      key: '1',
      meta: true,
      ctrl: true,
      action: () => navigate('/'),
      description: 'Go to Dashboard',
    },
    {
      key: '2',
      meta: true,
      ctrl: true,
      action: () => navigate('/calendar'),
      description: 'Go to Calendar',
    },
    {
      key: '3',
      meta: true,
      ctrl: true,
      action: () => navigate('/tasks'),
      description: 'Go to Tasks',
    },
    {
      key: '4',
      meta: true,
      ctrl: true,
      action: () => navigate('/settings'),
      description: 'Go to Settings',
    },
    {
      key: 'b',
      meta: true,
      ctrl: true,
      action: toggleSidebar,
      description: 'Toggle Sidebar',
    },
  ];

  useKeyboardShortcuts(shortcuts);
}
