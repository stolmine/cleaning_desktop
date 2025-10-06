import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Calendar,
  CheckSquare,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useUIStore } from '@/store/ui-store';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useDebug } from '@/hooks/use-debug';

interface NavItem {
  path: string;
  label: string;
  icon: React.ElementType;
  shortcut: string;
}

const navItems: NavItem[] = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard, shortcut: '⌘1' },
  { path: '/calendar', label: 'Calendar', icon: Calendar, shortcut: '⌘2' },
  { path: '/tasks', label: 'Tasks', icon: CheckSquare, shortcut: '⌘3' },
  { path: '/settings', label: 'Settings', icon: Settings, shortcut: '⌘4' },
];

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  const debugRef = useDebug({
    componentName: 'Sidebar',
    borderColor: 'pink',
  });

  return (
    <motion.aside
      ref={debugRef}
      className={cn(
        'flex flex-col border-r bg-card transition-all duration-300',
        sidebarCollapsed ? 'w-[60px]' : 'w-[240px]'
      )}
      initial={false}
      animate={{
        width: sidebarCollapsed ? 60 : 240,
      }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="flex h-14 items-center justify-between border-b px-3">
        {!sidebarCollapsed && (
          <motion.span
            className="text-heading-3 font-semibold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            Cleaning
          </motion.span>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="h-8 w-8"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      <nav className="flex-1 space-y-1 p-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 transition-all',
                  'hover:bg-accent hover:text-accent-foreground',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isActive && 'bg-primary text-primary-foreground hover:bg-primary/90',
                  sidebarCollapsed && 'justify-center px-2'
                )
              }
            >
              <Icon className="h-5 w-5 shrink-0" />
              {!sidebarCollapsed && (
                <motion.div
                  className="flex flex-1 items-center justify-between"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-sm font-medium">{item.label}</span>
                  <span className="text-xs text-muted-foreground">{item.shortcut}</span>
                </motion.div>
              )}
            </NavLink>
          );
        })}
      </nav>
    </motion.aside>
  );
}
