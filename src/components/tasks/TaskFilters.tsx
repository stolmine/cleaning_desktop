import { Filter, X, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { TaskFilter, TaskSort } from '@/lib/task-utils';

export interface TaskFiltersProps {
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  sort: TaskSort;
  onSortChange: (sort: TaskSort) => void;
  categories: string[];
}

export function TaskFilters({
  filter,
  onFilterChange,
  sort,
  onSortChange,
  categories,
}: TaskFiltersProps) {
  const hasActiveFilters =
    filter.category || filter.scheduleType || filter.status;

  const clearFilters = () => {
    onFilterChange({});
  };

  const toggleSortDirection = () => {
    onSortChange({
      ...sort,
      direction: sort.direction === 'asc' ? 'desc' : 'asc',
    });
  };

  return (
    <div className="flex items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
            {hasActiveFilters && (
              <span className="ml-2 h-4 w-4 rounded-full bg-primary text-[10px] text-primary-foreground flex items-center justify-center">
                {[filter.category, filter.scheduleType, filter.status].filter(
                  Boolean
                ).length}
              </span>
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>Filter By</DropdownMenuLabel>
          <DropdownMenuSeparator />

          {categories.length > 0 && (
            <>
              <DropdownMenuLabel className="text-xs text-muted-foreground">
                Category
              </DropdownMenuLabel>
              <DropdownMenuRadioGroup
                value={filter.category || 'all'}
                onValueChange={(value) =>
                  onFilterChange({
                    ...filter,
                    category: value === 'all' ? undefined : value,
                  })
                }
              >
                <DropdownMenuRadioItem value="all">
                  All Categories
                </DropdownMenuRadioItem>
                {categories.map((category) => (
                  <DropdownMenuRadioItem key={category} value={category}>
                    {category}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
              <DropdownMenuSeparator />
            </>
          )}

          <DropdownMenuLabel className="text-xs text-muted-foreground">
            Schedule Type
          </DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={filter.scheduleType || 'all'}
            onValueChange={(value) =>
              onFilterChange({
                ...filter,
                scheduleType:
                  value === 'all' ? undefined : (value as any),
              })
            }
          >
            <DropdownMenuRadioItem value="all">
              All Types
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="fixed">
              Fixed Schedule
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="adaptive">
              Adaptive
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="flexible">
              Hybrid
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="none">
              Point-only
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>

          <DropdownMenuSeparator />

          <DropdownMenuLabel className="text-xs text-muted-foreground">
            Status
          </DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={filter.status || 'all'}
            onValueChange={(value) =>
              onFilterChange({
                ...filter,
                status: value === 'all' ? undefined : (value as any),
              })
            }
          >
            <DropdownMenuRadioItem value="all">
              All Tasks
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="active">
              Active
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="completed">
              Completed
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="overdue">
              Overdue
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>

          {hasActiveFilters && (
            <>
              <DropdownMenuSeparator />
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="w-full"
              >
                <X className="h-4 w-4 mr-2" />
                Clear Filters
              </Button>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <ArrowUpDown className="h-4 w-4 mr-2" />
            Sort
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuLabel>Sort By</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup
            value={sort.field}
            onValueChange={(value) =>
              onSortChange({ ...sort, field: value as any })
            }
          >
            <DropdownMenuRadioItem value="dueDate">
              Due Date
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="points">
              Points
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="name">
              Name
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="streak">
              Streak
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <Button
        variant="ghost"
        size="icon"
        onClick={toggleSortDirection}
        title={
          sort.direction === 'asc' ? 'Ascending order' : 'Descending order'
        }
      >
        {sort.direction === 'asc' ? (
          <ArrowUp className="h-4 w-4" />
        ) : (
          <ArrowDown className="h-4 w-4" />
        )}
        <span className="sr-only">Toggle sort direction</span>
      </Button>
    </div>
  );
}
