/**
 * stagiaire.validator.js
 * ------------------------------------------------------------------
 * express-validator chains for stagiaire creation/update/assignment
 * endpoints.
 * ------------------------------------------------------------------
 */
const { body, query } = require('express-validator');
const { strongPasswordField, paginationValidator } = require('./common.validator');

const emailField = body('email')
  .trim()
  .notEmpty()
  .withMessage('Email is required.')
  .isEmail()
  .withMessage('Must be a valid email address.')
  .normalizeEmail();

// Moroccan CIN: 1-2 leading letters followed by 4-7 digits (e.g. "AB123456").
// Kept permissive (alphanumeric, 4-12 chars) to also accommodate other national ID formats.
const cinField = body('cin')
  .trim()
  .notEmpty()
  .withMessage('CIN is required.')
  .isLength({ min: 4, max: 12 })
  .withMessage('CIN must be between 4 and 12 characters.')
  .matches(/^[A-Za-z0-9]+$/)
  .withMessage('CIN must contain only letters and numbers.');

const createStagiaireValidator = [
  emailField,
  strongPasswordField('password'),
  body('firstName').trim().notEmpty().withMessage('First name is required.'),
  body('lastName').trim().notEmpty().withMessage('Last name is required.'),
  cinField,
  body('phone').optional().trim().isMobilePhone().withMessage('Must be a valid phone number.'),
  body('school').optional().trim().isString(),
  body('fieldOfStudy').optional().trim().isString(),
  body('cohorteId').optional().isUUID().withMessage('cohorteId must be a valid UUID.'),
  body('encadrantId').optional().isUUID().withMessage('encadrantId must be a valid UUID.'),
];

const updateStagiaireValidator = [
  body('cin').optional().trim().isLength({ min: 4, max: 12 }).matches(/^[A-Za-z0-9]+$/)
    .withMessage('CIN must be 4-12 alphanumeric characters.'),
  body('phone').optional().trim().isMobilePhone().withMessage('Must be a valid phone number.'),
  body('school').optional().trim().isString(),
  body('fieldOfStudy').optional().trim().isString(),
];

const assignCohorteValidator = [
  body('cohorteId').notEmpty().isUUID().withMessage('cohorteId must be a valid UUID.'),
];

const assignEncadrantValidator = [
  body('encadrantId').notEmpty().isUUID().withMessage('encadrantId must be a valid UUID.'),
];

const listStagiairesValidator = [
  ...paginationValidator,
  query('cohorteId').optional().isUUID().withMessage('cohorteId must be a valid UUID.'),
  query('encadrantId').optional().isUUID().withMessage('encadrantId must be a valid UUID.'),
];

module.exports = {
  createStagiaireValidator,
  updateStagiaireValidator,
  assignCohorteValidator,
  assignEncadrantValidator,
  listStagiairesValidator,
};
