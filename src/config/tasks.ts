import type { Task } from '../contracts/tasks/task.ts';

/**
 * Existing storage identity; retained so previous tasks remain available.
 */
export const TASKS_KEY = 'focus.tasks.v1';

/**
 * Stable initial snapshot used only when the device has no stored tasks.
 */
export const initialTasks: Task[] = [
  { id: '1', title: 'Preparar mi portafolio', done: false },
  { id: '2', title: 'Practicar React Native', done: false },
  { id: '3', title: 'Tomar un descanso', done: true },
];
