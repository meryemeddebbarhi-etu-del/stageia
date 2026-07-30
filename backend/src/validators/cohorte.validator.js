/**
 * cohorte.validator.js
 * ------------------------------------------------------------------
 * express-validator chains for cohort creation/update endpoints.
 * ------------------------------------------------------------------
 */
const { body } = require('express-validator');
const { paginationValidator } = require('./common.validator');

const createCohorteValidator = [
  body('name').trim().notEmpty().withMessage('name is required.'),
  body('description').optional().trim().isString(),
  body('startDate').notEmpty().isISO8601().withMessage('startDate must be a valid ISO 8601 date.').toDate(),
  body('endDate').notEmpty().isISO8601().withMessage('endDate must be a valid ISO 8601 date.').toDate(),
];

const updateCohorteValidator = [
  body('name').optional().trim().notEmpty().withMessage('name cannot be empty.'),
  body('description').optional().trim().isString(),
  body('startDate').optional().isISO8601().withMessage('startDate must be a valid ISO 8601 date.').toDate(),
  body('endDate').optional().isISO8601().withMessage('endDate must be a valid ISO 8601 date.').toDate(),
];

const listCohortesValidator = [...paginationValidator];

module.exports = { createCohorteValidator, updateCohorteValidator, listCohortesValidator };
