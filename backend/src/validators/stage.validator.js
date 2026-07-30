/**
 * stage.validator.js
 * ------------------------------------------------------------------
 * express-validator chains for internship (Stage) endpoints.
 * ------------------------------------------------------------------
 */
const { body, query } = require('express-validator');
const { paginationValidator } = require('./common.validator');
const { ALL_STAGE_STATUSES } = require('../constants/stageStatus');

const createStageValidator = [
  body('title').trim().notEmpty().withMessage('title is required.'),
  body('description').optional().trim().isString(),
  body('company').optional().trim().isString(),
  body('startDate').notEmpty().isISO8601().withMessage('startDate must be a valid ISO 8601 date.').toDate(),
  body('endDate').notEmpty().isISO8601().withMessage('endDate must be a valid ISO 8601 date.').toDate(),
  body('stagiaireId').notEmpty().isUUID().withMessage('stagiaireId must be a valid UUID.'),
  body('encadrantId').optional().isUUID().withMessage('encadrantId must be a valid UUID.'),
];

const updateStageValidator = [
  body('title').optional().trim().notEmpty().withMessage('title cannot be empty.'),
  body('description').optional().trim().isString(),
  body('company').optional().trim().isString(),
  body('startDate').optional().isISO8601().withMessage('startDate must be a valid ISO 8601 date.').toDate(),
  body('endDate').optional().isISO8601().withMessage('endDate must be a valid ISO 8601 date.').toDate(),
];

const updateStatusValidator = [
  body('status').notEmpty().isIn(ALL_STAGE_STATUSES).withMessage(`status must be one of: ${ALL_STAGE_STATUSES.join(', ')}`),
];

const assignEncadrantValidator = [
  body('encadrantId').notEmpty().isUUID().withMessage('encadrantId must be a valid UUID.'),
];

const listStagesValidator = [
  ...paginationValidator,
  query('status').optional().isIn(ALL_STAGE_STATUSES).withMessage(`status must be one of: ${ALL_STAGE_STATUSES.join(', ')}`),
  query('stagiaireId').optional().isUUID(),
  query('encadrantId').optional().isUUID(),
];

module.exports = {
  createStageValidator,
  updateStageValidator,
  updateStatusValidator,
  assignEncadrantValidator,
  listStagesValidator,
};
