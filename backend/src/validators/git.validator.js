/**
 * git.validator.js
 * ------------------------------------------------------------------
 * express-validator chains for Git integration endpoints.
 * ------------------------------------------------------------------
 */
const { body } = require('express-validator');
const { paginationValidator } = require('./common.validator');

const linkRepositoryValidator = [
  body('url')
    .trim()
    .notEmpty()
    .withMessage('url is required.')
    .matches(/^https?:\/\/github\.com\/[^/]+\/[^/]+/)
    .withMessage('url must be a GitHub repository URL (https://github.com/owner/repo).'),
  body('defaultBranch').optional().trim().isString(),
];

const listCommitsValidator = [...paginationValidator];

module.exports = { linkRepositoryValidator, listCommitsValidator };
