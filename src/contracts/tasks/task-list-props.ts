import type { Task } from './task.ts';

/**
 * Task-list data and actions supplied by the feature hook.
 */
export interface TaskListProps {
  /**
   * Rows after applying the completion filter.
   */ tasks: Task[];
  /**
   * Whether stored data has been hydrated successfully.
   */ ready: boolean;
  /**
   * Toggle completion for one task identity.
   */ toggle: (id: string) => void;
  /**
   * Remove one task identity.
   */ remove: (id: string) => void;
}
