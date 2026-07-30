/**
 * notification.validator.js
 * ------------------------------------------------------------------
 * express-validator chains for notification endpoints.
 * ------------------------------------------------------------------
 */
const { body, query } = require('express-validator');
const { paginationValidator } = require('./common.validator');
const { ALL_NOTIFICATION_TYPES } = require('../constants/notificationType');
const { ALL_ROLES } = require('../constants/roles');

const broadcastValidator = [
  body('title').trim().notEmpty().withMessage('title is required.'),
  body('message').trim().notEmpty().withMessage('message is required.'),
  body('type').optional().isIn(ALL_NOTIFICATION_TYPES).withMessage(`type must be one of: ${ALL_NOTIFICATION_TYPES.join(', ')}`),
  body('link').optional().trim().isString(),
  body('role').optional().isIn(ALL_ROLES).withMessage(`role must be one of: ${ALL_ROLES.join(', ')} (omit to notify everyone).`),
];

const listNotificationsValidator = [
  ...paginationValidator,
  query('isRead').optional().isBoolean(),
  query('type').optional().isIn(ALL_NOTIFICATION_TYPES),
];

module.exports = { broadcastValidator, listNotificationsValidator };
