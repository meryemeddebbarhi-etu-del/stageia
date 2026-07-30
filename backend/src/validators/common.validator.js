/**
 * common.validator.js
 * ------------------------------------------------------------------
 * Validation chains reused across every resource's routes (users,
 * stagiaires, encadrants, cohortes, and every future list/detail
 * endpoint) so pagination and ID validation rules are defined ONCE.
 * ------------------------------------------------------------------
 */
const { param, query, body } = require('express-validator');

/**
 * Password policy: minimum 8 characters, at least one uppercase
 * letter, one lowercase letter, and one number. Shared by every
 * endpoint that accepts a password (auth register, admin-created
 * users, stagiaires, encadrants) so the rule can never drift between
 * them.
 */
const strongPasswordField = (field = 'password') =>
  body(field)
    .isString()
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long.')
    .matches(/[a-z]/)
    .withMessage('Password must contain at least one lowercase letter.')
    .matches(/[A-Z]/)
    .withMessage('Password must contain at least one uppercase letter.')
    .matches(/\d/)
    .withMessage('Password must contain at least one number.');

/**
 * Validates `?page=&limit=&sortBy=&sortOrder=&search=` on any list
 * endpoint. Each field is optional - the pagination util applies
 * sane defaults for anything omitted.
 */
const paginationValidator = [
  query('page').optional().isInt({ min: 1 }).withMessage('page must be a positive integer.'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('limit must be between 1 and 100.'),
  query('sortOrder').optional().isIn(['asc', 'desc']).withMessage("sortOrder must be 'asc' or 'desc'."),
  query('search').optional().trim().isString(),
];

/**
 * Validates that a route's `:id` param is a well-formed UUID -
 * catches malformed IDs before they ever reach Prisma.
 */
const idParamValidator = [param('id').isUUID().withMessage('id must be a valid UUID.')];

module.exports = { paginationValidator, idParamValidator, strongPasswordField };
