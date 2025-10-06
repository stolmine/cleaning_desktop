import { PageContent } from '@/components/layout/PageContent';
import { PageHeader } from '@/components/layout/PageHeader';
import { EmptyState } from '@/components/layout/EmptyState';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, CheckSquare } from 'lucide-react';

export function TasksPage() {
  const hasChores = false;

  return (
    <PageContent>
      <PageHeader
        title="Tasks"
        description="Manage your cleaning chores and routines"
        actions={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Task
          </Button>
        }
      />

      {hasChores ? (
        <Card>
          <CardHeader>
            <CardTitle>Your Cleaning Tasks</CardTitle>
            <CardDescription>All your chores in one place</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Task list will appear here</p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="pt-6">
            <EmptyState
              icon={CheckSquare}
              title="No tasks yet"
              description="Get started by creating your first cleaning task. Define the task name, points value, and schedule."
              action={{
                label: 'Create First Task',
                onClick: () => console.log('Create task'),
              }}
            />
          </CardContent>
        </Card>
      )}

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Features Coming Soon</CardTitle>
          <CardDescription>Full task management capabilities</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            <li>Create and edit tasks with names, points, and schedules</li>
            <li>Organize tasks by category or room</li>
            <li>Set recurring schedules (daily, weekly, custom)</li>
            <li>Track completion history for each task</li>
            <li>Archive or delete completed tasks</li>
            <li>Drag and drop to reorder tasks</li>
          </ul>
        </CardContent>
      </Card>
    </PageContent>
  );
}
