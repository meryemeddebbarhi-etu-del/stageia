/**
 * taskEnums.js
 * ------------------------------------------------------------------
 * Mirrors the Prisma `TaskStatus` / `TaskPriority` enums.
 * ------------------------------------------------------------------
 */
const TASK_STATUS = Object.freeze({
  TODO: 'TODO',
  IN_PROGRESS: 'IN_PROGRESS',
  DONE: 'DONE',
  BLOCKED: 'BLOCKED',
});

const TASK_PRIORITY = Object.freeze({
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  URGENT: 'URGENT',
});

const ALL_TASK_STATUSES = Object.freeze(Object.values(TASK_STATUS));
const ALL_TASK_PRIORITIES = Object.freeze(Object.values(TASK_PRIORITY));

module.exports = { TASK_STATUS, TASK_PRIORITY, ALL_TASK_STATUSES, ALL_TASK_PRIORITIES };
