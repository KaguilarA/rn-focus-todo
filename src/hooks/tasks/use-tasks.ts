import { useState } from 'react';
import type { Task } from '../../contracts/tasks/task.ts';
import type { TaskFilter } from '../../contracts/tasks/task-filter.ts';
import { TASKS_KEY, initialTasks } from '../../config/tasks.ts';
import { filterTasks, isTasks, removeTask, toggleTask } from '../../services/tasks/task.service.ts';
import { usePersistentState } from '../storage/use-persistent-state.ts';

/**
 * Coordinate task input, local persistence and completion actions for the task screen.
 */
export function useTasks() {
  const store = usePersistentState<Task[]>(TASKS_KEY, initialTasks, isTasks);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState<TaskFilter>('Todas');
  const tasks = store.value;
  const visible = filterTasks(tasks, filter);
  const done = tasks.filter((t) => t.done).length;
  function add() {
    if (!text.trim() || !store.ready) return;
    store.update((current) => [
      ...current,
      { id: Date.now().toString(), title: text.trim(), done: false },
    ]);
    setText('');
  }
  function toggle(id: string) {
    store.update((current) => toggleTask(current, id));
  }
  function remove(id: string) {
    store.update((current) => removeTask(current, id));
  }
  return { store, text, setText, filter, setFilter, tasks, visible, done, add, toggle, remove };
}
