/**
 * stageStatus.js
 * ------------------------------------------------------------------
 * Mirrors the Prisma `StageStatus` enum, so services/validators
 * reference this constant instead of hardcoded strings.
 * ------------------------------------------------------------------
 */
const STAGE_STATUS = Object.freeze({
  PENDING: 'PENDING',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
});

const ALL_STAGE_STATUSES = Object.freeze(Object.values(STAGE_STATUS));

module.exports = { STAGE_STATUS, ALL_STAGE_STATUSES };
