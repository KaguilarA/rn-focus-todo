/**
 * One task persisted in the local portfolio demo.
 */
export interface Task {
  /**
   * Stable task identifier, independent of its list position.
   */ id: string;
  /**
   * User-entered task description.
   */ title: string;
  /**
   * Whether the task is complete.
   */ done: boolean;
}
