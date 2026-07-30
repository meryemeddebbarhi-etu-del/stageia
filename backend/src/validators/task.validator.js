/**
 * task.validator.js
 * ------------------------------------------------------------------
 * express-validator chains for task endpoints.
 * ------------------------------------------------------------------
 */
const { body, query } = require('express-validator');
const { paginationValidator } = require('./common.validator');
const { ALL_TASK_STATUSES, ALL_TASK_PRIORITIES } = require('../constants/taskEnums');

const createTaskValidator = [
  body('title').trim().notEmpty().withMessage('title is required.'),
  body('description').optional().trim().isString(),
  body('status').optional().isIn(ALL_TASK_STATUSES).withMessage(`status must be one of: ${ALL_TASK_STATUSES.join(', ')}`),
  body('priority').optional().isIn(ALL_TASK_PRIORITIES).withMessage(`priority must be one of: ${ALL_TASK_PRIORITIES.join(', ')}`),
  body('dueDate').optional().isISO8601().withMessage('dueDate must be a valid ISO 8601 date.').toDate(),
  body('stageId').notEmpty().isUUID().withMessage('stageId must be a valid UUID.'),
];

const updateTaskValidator = [
  body('title').optional().trim().notEmpty().withMessage('title cannot be empty.'),
  body('description').optional().trim().isString(),
  body('status').optional().isIn(ALL_TASK_STATUSES).withMessage(`status must be one of: ${ALL_TASK_STATUSES.join(', ')}`),
  body('priority').optional().isIn(ALL_TASK_PRIORITIES).withMessage(`priority must be one of: ${ALL_TASK_PRIORITIES.join(', ')}`),
  body('dueDate').optional().isISO8601().withMessage('dueDate must be a valid ISO 8601 date.').toDate(),
  body('progress').optional().isInt({ min: 0, max: 100 }).withMessage('progress must be an integer between 0 and 100.'),
];

const listTasksValidator = [
  ...paginationValidator,
  query('stageId').optional().isUUID(),
  query('status').optional().isIn(ALL_TASK_STATUSES),
  query('priority').optional().isIn(ALL_TASK_PRIORITIES),
];

module.exports = { createTaskValidator, updateTaskValidator, listTasksValidator };
