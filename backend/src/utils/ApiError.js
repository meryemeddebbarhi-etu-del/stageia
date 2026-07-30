/**
 * ApiError.js
 * ------------------------------------------------------------------
 * A single, typed error class for every "expected" failure in the
 * app (validation failed, resource not found, unauthorized, ...).
 *
 * Why this file exists:
 *  - Without it, services would either throw plain strings/Errors
 *    (losing the HTTP status code) or controllers would have to
 *    know HTTP details (breaking the Controller/Service split).
 *  - `ApiError` lets a service say
 *      `throw new ApiError(404, "Stage not found")`
 *    and the central error handler (middlewares/error.middleware.js)
 *    knows exactly how to translate that into an HTTP response,
 *    with zero per-route try/catch boilerplate.
 *  - `isOperational = true` distinguishes "expected" errors (bad
 *    input, missing resource) from real bugs/crashes, so the error
 *    handler can log them differently.
 * ------------------------------------------------------------------
 */
class ApiError extends Error {
  /**
   * @param {number} statusCode - HTTP status code (use constants/httpStatus.js)
   * @param {string} message - human-readable error message
   * @param {Array<object>} [errors] - optional list of field-level errors
   * @param {boolean} [isOperational=true] - false marks unexpected/programmer errors
   */
  constructor(statusCode, message, errors = [], isOperational = true) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message, errors = []) {
    return new ApiError(400, message, errors);
  }

  static unauthorized(message = 'Unauthorized') {
    return new ApiError(401, message);
  }

  static forbidden(message = 'Forbidden') {
    return new ApiError(403, message);
  }

  static notFound(message = 'Resource not found') {
    return new ApiError(404, message);
  }

  static conflict(message = 'Resource already exists') {
    return new ApiError(409, message);
  }

  static internal(message = 'Internal server error') {
    return new ApiError(500, message, [], false);
  }
}

module.exports = ApiError;
