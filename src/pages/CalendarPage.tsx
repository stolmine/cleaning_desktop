import { PageContent } from '@/components/layout/PageContent';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function CalendarPage() {
  return (
    <PageContent>
      <PageHeader
        title="Calendar"
        description="View your cleaning schedule and history"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline">Today</Button>
            <Button variant="outline" size="icon">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Calendar View</CardTitle>
          <CardDescription>Track your cleaning tasks across time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              This is a placeholder calendar page. The full implementation will include:
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Monthly calendar grid with task indicators</li>
              <li>Day-by-day completion status visualization</li>
              <li>Streak tracking across days</li>
              <li>Click to view tasks for specific dates</li>
              <li>Color-coded indicators for different task types</li>
              <li>Heat map showing activity intensity</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </PageContent>
  );
}
