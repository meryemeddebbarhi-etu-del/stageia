/**
 * report.validator.js
 * ------------------------------------------------------------------
 * express-validator chains for report endpoints. `createReportValidator`
 * validates the text fields of a multipart/form-data request - the
 * file itself is validated separately by upload.middleware.js
 * (MIME type + size), which MUST run before these validators so
 * `req.body` is populated (Multer parses multipart bodies).
 * ------------------------------------------------------------------
 */
const { body, query } = require('express-validator');
const { paginationValidator } = require('./common.validator');
const { ALL_REPORT_TYPES, ALL_REPORT_STATUSES } = require('../constants/reportEnums');

const createReportValidator = [
  body('title').trim().notEmpty().withMessage('title is required.'),
  body('type').optional().isIn(ALL_REPORT_TYPES).withMessage(`type must be one of: ${ALL_REPORT_TYPES.join(', ')}`),
  body('stageId').notEmpty().isUUID().withMessage('stageId must be a valid UUID.'),
];

const reviewReportValidator = [
  body('status')
    .notEmpty()
    .isIn(['UNDER_REVIEW', 'VALIDATED', 'REJECTED'])
    .withMessage('status must be one of: UNDER_REVIEW, VALIDATED, REJECTED'),
  body('reviewComment').optional().trim().isString(),
];

const listReportsValidator = [
  ...paginationValidator,
  query('stageId').optional().isUUID(),
  query('status').optional().isIn(ALL_REPORT_STATUSES),
  query('type').optional().isIn(ALL_REPORT_TYPES),
];

module.exports = { createReportValidator, reviewReportValidator, listReportsValidator };
