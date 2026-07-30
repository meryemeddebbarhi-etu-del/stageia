/**
 * notificationType.js
 * ------------------------------------------------------------------
 * Mirrors the Prisma `NotificationType` enum.
 * ------------------------------------------------------------------
 */
const NOTIFICATION_TYPE = Object.freeze({
  INFO: 'INFO',
  TASK: 'TASK',
  MEETING: 'MEETING',
  REPORT: 'REPORT',
  MILESTONE: 'MILESTONE',
  SYSTEM: 'SYSTEM',
});

const ALL_NOTIFICATION_TYPES = Object.freeze(Object.values(NOTIFICATION_TYPE));

module.exports = { NOTIFICATION_TYPE, ALL_NOTIFICATION_TYPES };
