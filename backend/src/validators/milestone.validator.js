/**
 * milestone.validator.js
 * ------------------------------------------------------------------
 * express-validator chains for milestone endpoints.
 * ------------------------------------------------------------------
 */
const { body, query } = require('express-validator');
const { paginationValidator } = require('./common.validator');

const createMilestoneValidator = [
  body('title').trim().notEmpty().withMessage('title is required.'),
  body('description').optional().trim().isString(),
  body('dueDate').notEmpty().isISO8601().withMessage('dueDate must be a valid ISO 8601 date.').toDate(),
  body('stageId').notEmpty().isUUID().withMessage('stageId must be a valid UUID.'),
];

const updateMilestoneValidator = [
  body('title').optional().trim().notEmpty().withMessage('title cannot be empty.'),
  body('description').optional().trim().isString(),
  body('dueDate').optional().isISO8601().withMessage('dueDate must be a valid ISO 8601 date.').toDate(),
  body('completed').optional().isBoolean().withMessage('completed must be a boolean.'),
];

const listMilestonesValidator = [
  ...paginationValidator,
  query('stageId').optional().isUUID(),
  query('completed').optional().isBoolean(),
];

module.exports = { createMilestoneValidator, updateMilestoneValidator, listMilestonesValidator };
