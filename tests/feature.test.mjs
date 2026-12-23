import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  isTasks,
  filterTasks,
  toggleTask,
  removeTask,
} from '../src/services/tasks/task.service.ts';
const tasks = [
  { id: 'a', title: 'Build', done: false },
  { id: 'b', title: 'Ship', done: true },
];
test('filters and toggles by identity without changing the source', () => {
  assert.equal(filterTasks(tasks, 'Hechas').length, 1);
  assert.equal(toggleTask(tasks, 'a')[0].done, true);
  assert.equal(tasks[0].done, false);
  assert.deepEqual(
    removeTask(tasks, 'a').map((t) => t.id),
    ['b'],
  );
});
test('invalid persisted task shapes are rejected', () => {
  assert.equal(isTasks(tasks), true);
  assert.equal(isTasks([{ id: 'a', title: 'Build', done: 'yes' }]), false);
  assert.equal(isTasks(null), false);
});
