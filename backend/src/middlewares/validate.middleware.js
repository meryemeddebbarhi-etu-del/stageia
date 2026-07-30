/**
 * validate.middleware.js
 * ------------------------------------------------------------------
 * Generic bridge between express-validator and the app's centralized
 * error handling. Every route that has a validator chain (see
 * validators/auth.validator.js) appends this middleware right after
 * it:
 *
 *   router.post('/login', loginValidator, validate, authController.login)
 *
 * `validate` collects whatever errors the chain accumulated on
 * `req`, and - if any - forwards a single `ApiError(400)` with a
 * structured `errors` array (field + message) to the central error
 * handler. If there are no errors, it simply calls `next()` and the
 * controller runs. This is the ONE place validation errors are
 * translated into an HTTP response - controllers never call
 * `validationResult` themselves.
 * ------------------------------------------------------------------
 */
const { validationResult } = require('express-validator');
const ApiError = require('../utils/ApiError');

function validate(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  const errors = result.array().map((err) => ({
    field: err.path,
    message: err.msg,
  }));

  next(ApiError.badRequest('Validation failed.', errors));
}

module.exports = validate;
