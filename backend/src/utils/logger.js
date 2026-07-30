/**
 * logger.js
 * ------------------------------------------------------------------
 * Tiny logging wrapper used instead of calling `console.log` all over
 * the codebase. Two reasons:
 *  1. One place to silence logs in test environments.
 *  2. Provides a `.stream` object that Morgan (HTTP request logger)
 *     writes into, so HTTP logs and application logs share the same
 *     format/output instead of two inconsistent styles.
 *
 * This intentionally stays a thin console wrapper in Module 1. If the
 * project later needs structured logging (JSON logs for Render),
 * this is the only file that would change - nothing else in the app
 * depends on the implementation, only on this module's interface.
 * ------------------------------------------------------------------
 */
const config = require('../config/env');

const logger = {
  info: (...args) => console.log('[INFO]', ...args),
  warn: (...args) => console.warn('[WARN]', ...args),
  error: (...args) => console.error('[ERROR]', ...args),
  debug: (...args) => {
    if (config.isDevelopment) console.debug('[DEBUG]', ...args);
  },
};

// Morgan writes each HTTP log line here (trims the trailing newline Morgan adds).
logger.stream = {
  write: (message) => logger.info(message.trim()),
};

module.exports = logger;
