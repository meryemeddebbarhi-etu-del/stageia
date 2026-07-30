/**
 * user.validator.js
 * ------------------------------------------------------------------
 * express-validator chains for the ADMIN user management endpoints.
 * ------------------------------------------------------------------
 */
const { body, query } = require('express-validator');
const { ALL_ROLES } = require('../constants/roles');
const { strongPasswordField, paginationValidator } = require('./common.validator');

const emailField = body('email')
  .trim()
  .notEmpty()
  .withMessage('Email is required.')
  .isEmail()
  .withMessage('Must be a valid email address.')
  .normalizeEmail();

const createUserValidator = [
  emailField,
  strongPasswordField('password'),
  body('firstName').trim().notEmpty().withMessage('First name is required.'),
  body('lastName').trim().notEmpty().withMessage('Last name is required.'),
  body('role')
    .optional()
    .isIn(ALL_ROLES)
    .withMessage(`role must be one of: ${ALL_ROLES.join(', ')}`),
];

const updateUserValidator = [
  body('email').optional().trim().isEmail().withMessage('Must be a valid email address.').normalizeEmail(),
  body('firstName').optional().trim().notEmpty().withMessage('firstName cannot be empty.'),
  body('lastName').optional().trim().notEmpty().withMessage('lastName cannot be empty.'),
  body('role').optional().isIn(ALL_ROLES).withMessage(`role must be one of: ${ALL_ROLES.join(', ')}`),
  body('isActive').optional().isBoolean().withMessage('isActive must be a boolean.'),
];

const listUsersValidator = [
  ...paginationValidator,
  query('role').optional().isIn(ALL_ROLES).withMessage(`role must be one of: ${ALL_ROLES.join(', ')}`),
];

module.exports = { createUserValidator, updateUserValidator, listUsersValidator };
