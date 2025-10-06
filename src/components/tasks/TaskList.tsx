import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ClipboardList } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TaskCard } from './TaskCard';
import { TaskForm } from './TaskForm';
import { TaskFilters } from './TaskFilters';
import { TaskSearch } from './TaskSearch';
import { TaskStats } from './TaskStats';
import { CompletionModal } from './CompletionModal';
import { DeleteConfirmation } from './DeleteConfirmation';
import { listItemVariants } from '@/lib/animations';
import { filterTasks, sortTasks } from '@/lib/task-utils';
import { useCreateChore, useUpdateChore, useDeleteChore } from '@/hooks/use-chores';
import { useCompleteChore } from '@/hooks/use-completions';
import type { Chore, ScheduleState, NewChore, NewCompletion } from '@/db/schema';
import type { TaskFilter, TaskSort } from '@/lib/task-utils';
import { useDebug } from '@/hooks/use-debug';

export interface TaskListProps {
  tasks: (Chore & {
    completed?: boolean;
    scheduleState?: ScheduleState | null;
  })[];
  showStats?: boolean;
}

export function TaskList({ tasks, showStats = true }: TaskListProps) {
  const debugRef = useDebug({
    componentName: 'TaskList',
    borderColor: 'purple',
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<TaskFilter>({});
  const [sort, setSort] = useState<TaskSort>({
    field: 'dueDate',
    direction: 'asc',
  });

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Chore | null>(null);
  const [completingTask, setCompletingTask] = useState<Chore | null>(null);
  const [deletingTask, setDeletingTask] = useState<Chore | null>(null);

  const createChore = useCreateChore();
  const updateChore = useUpdateChore();
  const deleteChore = useDeleteChore();
  const completeChore = useCompleteChore();

  const categories = useMemo(() => {
    const uniqueCategories = new Set(
      tasks.map((t) => t.category).filter((c): c is string => !!c)
    );
    return Array.from(uniqueCategories).sort();
  }, [tasks]);

  const filteredAndSortedTasks = useMemo(() => {
    let result = tasks;

    if (searchQuery) {
      result = filterTasks(result, { search: searchQuery });
    }

    if (Object.keys(filter).length > 0) {
      result = filterTasks(result, filter);
    }

    result = sortTasks(result, sort);

    return result;
  }, [tasks, searchQuery, filter, sort]);

  const handleCreateTask = async (data: NewChore) => {
    await createChore.mutateAsync(data);
  };

  const handleUpdateTask = async (data: NewChore) => {
    if (!editingTask) return;
    await updateChore.mutateAsync({
      id: editingTask.id,
      updates: data,
    });
    setEditingTask(null);
  };

  const handleCompleteTask = async (task: Chore) => {
    setCompletingTask(task);
  };

  const handleConfirmCompletion = async (data: {
    qualityRating?: number;
    timeSpent?: number;
    notes?: string;
  }) => {
    if (!completingTask) return;

    await completeChore.mutateAsync({
      choreId: completingTask.id,
      pointsEarned: completingTask.points,
      completedAt: new Date().toISOString(),
      qualityRating: data.qualityRating,
      timeSpent: data.timeSpent,
      notes: data.notes,
    } as NewCompletion);

    setCompletingTask(null);
  };

  const handleDeleteTask = async () => {
    if (!deletingTask) return;
    await deleteChore.mutateAsync(deletingTask.id);
    setDeletingTask(null);
  };

  return (
    <div ref={debugRef} className="space-y-6">
      {showStats && <TaskStats tasks={tasks} />}

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex-1 w-full sm:max-w-md">
          <TaskSearch value={searchQuery} onChange={setSearchQuery} />
        </div>

        <div className="flex items-center gap-2">
          <TaskFilters
            filter={filter}
            onFilterChange={setFilter}
            sort={sort}
            onSortChange={setSort}
            categories={categories}
          />

          <Button onClick={() => setShowCreateForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Task
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredAndSortedTasks.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <ClipboardList className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                {searchQuery || Object.keys(filter).length > 0
                  ? 'No tasks found'
                  : 'No tasks yet'}
              </h3>
              <p className="text-muted-foreground mb-4 max-w-md">
                {searchQuery || Object.keys(filter).length > 0
                  ? 'Try adjusting your search or filters'
                  : 'Get started by creating your first cleaning task'}
              </p>
              {!searchQuery && Object.keys(filter).length === 0 && (
                <Button onClick={() => setShowCreateForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Task
                </Button>
              )}
            </motion.div>
          ) : (
            filteredAndSortedTasks.map((task, index) => (
              <motion.div
                key={task.id}
                variants={listItemVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                custom={index}
                layout
              >
                <TaskCard
                  task={task}
                  onComplete={
                    !task.completed ? () => handleCompleteTask(task) : undefined
                  }
                  onEdit={() => setEditingTask(task)}
                  onDelete={() => setDeletingTask(task)}
                />
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      <TaskForm
        open={showCreateForm}
        onOpenChange={setShowCreateForm}
        onSubmit={handleCreateTask}
      />

      {editingTask && (
        <TaskForm
          open={true}
          onOpenChange={(open) => !open && setEditingTask(null)}
          task={editingTask}
          onSubmit={handleUpdateTask}
        />
      )}

      {completingTask && (
        <CompletionModal
          open={true}
          onOpenChange={(open) => !open && setCompletingTask(null)}
          task={completingTask}
          onConfirm={handleConfirmCompletion}
          isCompleting={completeChore.isPending}
        />
      )}

      {deletingTask && (
        <DeleteConfirmation
          open={true}
          onOpenChange={(open) => !open && setDeletingTask(null)}
          taskName={deletingTask.name}
          onConfirm={handleDeleteTask}
          isDeleting={deleteChore.isPending}
        />
      )}
    </div>
  );
}
