import type { Task } from '../../contracts/tasks/task.ts';
import type { TaskFilter } from '../../contracts/tasks/task-filter.ts';

/**
 * Validate the persisted task array before presenting it to native controls.
 */
export function isTasks(value: unknown): value is Task[] {
  return (
    Array.isArray(value) &&
    value.every(
      (t) =>
        typeof t === 'object' &&
        t !== null &&
        typeof t.id === 'string' &&
        typeof t.title === 'string' &&
        typeof t.done === 'boolean',
    )
  );
}

/**
 * Select tasks without mutating the original snapshot or its ordering.
 */
export function filterTasks(tasks: Task[], filter: TaskFilter): Task[] {
  return tasks.filter((t) => filter === 'Todas' || (filter === 'Hechas' ? t.done : !t.done));
}

/**
 * Toggle the task selected by identity while preserving other records.
 */
export function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}

/**
 * Remove only the selected task from the next local snapshot.
 */
export function removeTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((t) => t.id !== id);
}
