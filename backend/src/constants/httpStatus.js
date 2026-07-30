/**
 * httpStatus.js
 * ------------------------------------------------------------------
 * Named HTTP status codes. Controllers/services throw `ApiError`
 * with these constants instead of raw numbers (e.g. 404) - this
 * keeps intent readable (`HTTP_STATUS.NOT_FOUND` vs `404`) and gives
 * us one place to add codes as new modules need them.
 * ------------------------------------------------------------------
 */
module.exports = Object.freeze({
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
});
