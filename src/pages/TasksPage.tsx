import { TaskList } from '@/components/tasks';
import { useChores } from '@/hooks/use-chores';
import { PageContent } from '@/components/layout/PageContent';
import { PageHeader } from '@/components/layout/PageHeader';
import { LoadingState } from '@/components/layout/LoadingState';
import { useDebug } from '@/hooks/use-debug';

export function TasksPage() {
  const { data: chores = [], isLoading } = useChores();

  const debugRef = useDebug({
    componentName: 'TasksPage',
    borderColor: 'cyan',
  });

  return (
    <div ref={debugRef} className="h-full">
      <PageContent>
        {isLoading ? (
          <LoadingState message="Loading tasks..." />
        ) : (
          <>
            <PageHeader
              title="Tasks"
              description="Manage your cleaning chores and routines"
            />
            <TaskList tasks={chores} showStats={true} />
          </>
        )}
      </PageContent>
    </div>
  );
}
