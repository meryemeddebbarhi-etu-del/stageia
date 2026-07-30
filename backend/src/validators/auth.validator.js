/**
 * auth.validator.js
 * ------------------------------------------------------------------
 * express-validator chains for every auth endpoint. Validators only
 * describe WHAT valid input looks like - they never touch the
 * database or throw HTTP errors themselves. The generic
 * `validate` middleware (middlewares/validate.middleware.js) reads
 * the accumulated results and turns them into a single ApiError.
 * ------------------------------------------------------------------
 */
const { body } = require('express-validator');
const { ALL_ROLES } = require('../constants/roles');
const { strongPasswordField } = require('./common.validator');

const emailField = body('email')
  .trim()
  .notEmpty()
  .withMessage('Email is required.')
  .isEmail()
  .withMessage('Must be a valid email address.')
  .normalizeEmail();

const registerValidator = [
  emailField,
  strongPasswordField('password'),
  body('firstName').trim().notEmpty().withMessage('First name is required.'),
  body('lastName').trim().notEmpty().withMessage('Last name is required.'),
  body('role')
    .optional()
    .isIn(ALL_ROLES)
    .withMessage(`Role must be one of: ${ALL_ROLES.join(', ')}`),
];

const loginValidator = [
  emailField,
  body('password').notEmpty().withMessage('Password is required.'),
];

module.exports = { registerValidator, loginValidator };
