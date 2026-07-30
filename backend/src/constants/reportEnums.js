/**
 * reportEnums.js
 * ------------------------------------------------------------------
 * Mirrors the Prisma `ReportType` / `ReportStatus` enums.
 * ------------------------------------------------------------------
 */
const REPORT_TYPE = Object.freeze({
  WEEKLY: 'WEEKLY',
  MONTHLY: 'MONTHLY',
  FINAL: 'FINAL',
  DELIVERABLE: 'DELIVERABLE',
});

const REPORT_STATUS = Object.freeze({
  SUBMITTED: 'SUBMITTED',
  UNDER_REVIEW: 'UNDER_REVIEW',
  VALIDATED: 'VALIDATED',
  REJECTED: 'REJECTED',
});

const ALL_REPORT_TYPES = Object.freeze(Object.values(REPORT_TYPE));
const ALL_REPORT_STATUSES = Object.freeze(Object.values(REPORT_STATUS));

module.exports = { REPORT_TYPE, REPORT_STATUS, ALL_REPORT_TYPES, ALL_REPORT_STATUSES };
