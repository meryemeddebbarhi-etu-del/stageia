/**
 * meetingStatus.js
 * ------------------------------------------------------------------
 * Mirrors the Prisma `MeetingStatus` enum.
 * ------------------------------------------------------------------
 */
const MEETING_STATUS = Object.freeze({
  SCHEDULED: 'SCHEDULED',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
});

const ALL_MEETING_STATUSES = Object.freeze(Object.values(MEETING_STATUS));

module.exports = { MEETING_STATUS, ALL_MEETING_STATUSES };
