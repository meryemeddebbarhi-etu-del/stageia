/**
 * error.middleware.js
 * ------------------------------------------------------------------
 * Two Express middlewares that close the request lifecycle:
 *
 *  1. `notFoundHandler` - runs when no route matched the request at
 *     all (e.g. GET /api/does-not-exist). Turns it into a proper
 *     ApiError(404) instead of Express's default HTML page.
 *
 *  2. `errorHandler` - the CENTRAL error handler. Every thrown
 *     `ApiError` (or unexpected exception) from any controller,
 *     service, or middleware ends up here because:
 *       - `asyncHandler` forwards rejected promises via `next(err)`
 *       - `express-async-errors` catches any stray unhandled ones
 *     This is the ONLY place in the app that decides the shape of an
 *     error HTTP response - no controller ever writes its own
 *     try/catch + res.status(...).json(...) for errors.
 *
 * Must be registered LAST in app.js, after all routes.
 * ------------------------------------------------------------------
 */
const config = require('../config/env');
const ApiError = require('../utils/ApiError');
const HTTP_STATUS = require('../constants/httpStatus');
const logger = require('../utils/logger');

function notFoundHandler(req, res, next) {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  let error = err;

  // Normalize non-ApiError exceptions (programmer errors, library
  // errors, JSON parse errors, etc.) into an ApiError so the response
  // shape is always consistent.
  if (!(error instanceof ApiError)) {
    const statusCode = error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
    const message = error.message || 'Internal server error';
    error = new ApiError(statusCode, message, [], false);
  }

  // Operational errors (400/404/409...) are expected traffic - log at
  // warn level. Non-operational errors (bugs, crashes) are logged at
  // error level with the full stack trace for debugging.
  if (error.isOperational) {
    logger.warn(`${req.method} ${req.originalUrl} -> ${error.statusCode} ${error.message}`);
  } else {
    logger.error(`${req.method} ${req.originalUrl} ->`, error.stack || error);
  }

  res.status(error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
    success: false,
    message: error.message,
    errors: error.errors && error.errors.length ? error.errors : undefined,
    // Stack traces are only ever leaked in development, never in production.
    stack: config.isDevelopment ? error.stack : undefined,
  });
}

module.exports = { notFoundHandler, errorHandler };
