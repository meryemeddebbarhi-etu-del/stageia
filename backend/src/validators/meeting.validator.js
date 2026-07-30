/**
 * meeting.validator.js
 * ------------------------------------------------------------------
 * express-validator chains for meeting endpoints.
 * ------------------------------------------------------------------
 */
const { body, query } = require('express-validator');
const { paginationValidator } = require('./common.validator');
const { ALL_MEETING_STATUSES } = require('../constants/meetingStatus');

const createMeetingValidator = [
  body('title').trim().notEmpty().withMessage('title is required.'),
  body('description').optional().trim().isString(),
  body('scheduledAt').notEmpty().isISO8601().withMessage('scheduledAt must be a valid ISO 8601 date-time.').toDate(),
  body('durationMinutes').optional().isInt({ min: 5, max: 480 }).withMessage('durationMinutes must be between 5 and 480.'),
  body('location').optional().trim().isString(),
  body('stageId').notEmpty().isUUID().withMessage('stageId must be a valid UUID.'),
  body('participantUserIds').optional().isArray().withMessage('participantUserIds must be an array.'),
  body('participantUserIds.*').optional().isUUID().withMessage('Each participant id must be a valid UUID.'),
];

const updateMeetingValidator = [
  body('title').optional().trim().notEmpty().withMessage('title cannot be empty.'),
  body('description').optional().trim().isString(),
  body('scheduledAt').optional().isISO8601().withMessage('scheduledAt must be a valid ISO 8601 date-time.').toDate(),
  body('durationMinutes').optional().isInt({ min: 5, max: 480 }),
  body('location').optional().trim().isString(),
];

const addNotesValidator = [body('notes').trim().notEmpty().withMessage('notes cannot be empty.')];

const updateParticipantsValidator = [
  body('participantUserIds').isArray().withMessage('participantUserIds must be an array.'),
  body('participantUserIds.*').isUUID().withMessage('Each participant id must be a valid UUID.'),
];

const listMeetingsValidator = [
  ...paginationValidator,
  query('stageId').optional().isUUID(),
  query('status').optional().isIn(ALL_MEETING_STATUSES),
  query('mine').optional().isBoolean(),
  query('fromDate').optional().isISO8601().toDate(),
  query('toDate').optional().isISO8601().toDate(),
];

module.exports = {
  createMeetingValidator,
  updateMeetingValidator,
  addNotesValidator,
  updateParticipantsValidator,
  listMeetingsValidator,
};
