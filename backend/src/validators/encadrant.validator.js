/**
 * encadrant.validator.js
 * ------------------------------------------------------------------
 * express-validator chains for encadrant creation/update/assignment
 * endpoints.
 * ------------------------------------------------------------------
 */
const { body } = require('express-validator');
const { strongPasswordField, paginationValidator } = require('./common.validator');

const emailField = body('email')
  .trim()
  .notEmpty()
  .withMessage('Email is required.')
  .isEmail()
  .withMessage('Must be a valid email address.')
  .normalizeEmail();

const createEncadrantValidator = [
  emailField,
  strongPasswordField('password'),
  body('firstName').trim().notEmpty().withMessage('First name is required.'),
  body('lastName').trim().notEmpty().withMessage('Last name is required.'),
  body('department').optional().trim().isString(),
  body('specialty').optional().trim().isString(),
  body('phone').optional().trim().isMobilePhone().withMessage('Must be a valid phone number.'),
];

const updateEncadrantValidator = [
  body('department').optional().trim().isString(),
  body('specialty').optional().trim().isString(),
  body('phone').optional().trim().isMobilePhone().withMessage('Must be a valid phone number.'),
];

const assignStagiairesValidator = [
  body('stagiaireIds')
    .isArray({ min: 1 })
    .withMessage('stagiaireIds must be a non-empty array.'),
  body('stagiaireIds.*').isUUID().withMessage('Each stagiaireId must be a valid UUID.'),
];

const listEncadrantsValidator = [...paginationValidator];

module.exports = {
  createEncadrantValidator,
  updateEncadrantValidator,
  assignStagiairesValidator,
  listEncadrantsValidator,
};
