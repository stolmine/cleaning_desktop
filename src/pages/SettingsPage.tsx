import { PageContent } from '@/components/layout/PageContent';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/use-theme';
import { useDebug } from '@/hooks/use-debug';

export function SettingsPage() {
  const { theme, setTheme } = useTheme();

  const debugRef = useDebug({
    componentName: 'SettingsPage',
    borderColor: 'cyan',
  });

  return (
    <div ref={debugRef} className="flex-1 flex flex-col">
      <PageContent>
      <PageHeader
        title="Settings"
        description="Customize your cleaning tracker experience"
      />

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Customize how the app looks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Theme</Label>
              <div className="flex gap-2">
                <Button
                  variant={theme === 'light' ? 'default' : 'outline'}
                  onClick={() => setTheme('light')}
                  size="sm"
                >
                  Light
                </Button>
                <Button
                  variant={theme === 'dark' ? 'default' : 'outline'}
                  onClick={() => setTheme('dark')}
                  size="sm"
                >
                  Dark
                </Button>
                <Button
                  variant={theme === 'system' ? 'default' : 'outline'}
                  onClick={() => setTheme('system')}
                  size="sm"
                >
                  System
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Goals</CardTitle>
            <CardDescription>Set your daily and weekly targets</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="daily-goal">Daily Points Goal</Label>
              <Input
                id="daily-goal"
                type="number"
                placeholder="60"
                defaultValue="60"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="weekly-goal">Weekly Points Goal</Label>
              <Input
                id="weekly-goal"
                type="number"
                placeholder="420"
                defaultValue="420"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Keyboard Shortcuts</CardTitle>
            <CardDescription>Learn the keyboard shortcuts available</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Go to Dashboard</span>
                <code className="text-mono bg-muted px-2 py-1 rounded">⌘ 1</code>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Go to Calendar</span>
                <code className="text-mono bg-muted px-2 py-1 rounded">⌘ 2</code>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Go to Tasks</span>
                <code className="text-mono bg-muted px-2 py-1 rounded">⌘ 3</code>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Go to Settings</span>
                <code className="text-mono bg-muted px-2 py-1 rounded">⌘ 4</code>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Toggle Sidebar</span>
                <code className="text-mono bg-muted px-2 py-1 rounded">⌘ B</code>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>About</CardTitle>
            <CardDescription>Application information</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Version</span>
                <span>0.1.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Platform</span>
                <span>Tauri Desktop</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageContent>
    </div>
  );
}
