import { Plus, Moon, Sun, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/use-theme';
import { formatDate } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { useDebug } from '@/hooks/use-debug';

export function TopBar() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const [currentDate, setCurrentDate] = useState(new Date());

  const debugRef = useDebug({
    componentName: 'TopBar',
    borderColor: 'lime',
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header ref={debugRef} className="flex h-14 items-center justify-between border-b bg-card px-6">
      <div className="flex items-center gap-3">
        <Sparkles className="h-5 w-5 text-primary" />
        <h1 className="text-heading-3 font-semibold">Cleaning Tracker</h1>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">
          {formatDate(currentDate)}
        </span>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="New task">
            <Plus className="h-5 w-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {resolvedTheme === 'dark' ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
