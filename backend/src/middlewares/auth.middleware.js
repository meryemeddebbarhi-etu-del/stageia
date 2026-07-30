/**
 * auth.middleware.js
 * ------------------------------------------------------------------
 * Two middlewares that gate access to protected routes:
 *
 *  1. `authenticateJWT` - verifies the `Authorization: Bearer <token>`
 *     header, and attaches `req.user = { id, email, role }` for
 *     downstream handlers. Stateless: it never queries the database,
 *     which is exactly why access tokens are short-lived (see
 *     token.service.js) - a revoked/deactivated user stays "valid"
 *     to this middleware until their access token naturally expires.
 *     Endpoints needing an up-to-the-second guarantee (e.g. `/me`)
 *     re-fetch the user from the DB in the service layer.
 *
 *  2. `authorizeRoles(...roles)` - a factory that returns a
 *     middleware restricting a route to specific roles. Always used
 *     AFTER `authenticateJWT`, e.g.:
 *
 *       router.delete('/stages/:id',
 *         authenticateJWT,
 *         authorizeRoles(ROLES.ADMIN),
 *         stageController.remove)
 * ------------------------------------------------------------------
 */
const tokenService = require('../services/token.service');
const ApiError = require('../utils/ApiError');

function authenticateJWT(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    return next(ApiError.unauthorized('Authentication token is missing.'));
  }

  const token = header.slice('Bearer '.length).trim();

  let payload;
  try {
    payload = tokenService.verifyAccessToken(token);
  } catch (err) {
    return next(ApiError.unauthorized('Invalid or expired access token.'));
  }

  req.user = { id: payload.sub, email: payload.email, role: payload.role };
  next();
}

function authorizeRoles(...allowedRoles) {
  return function authorizeRolesMiddleware(req, res, next) {
    if (!req.user) {
      return next(ApiError.unauthorized('Authentication required.'));
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(ApiError.forbidden('You do not have permission to perform this action.'));
    }
    next();
  };
}

module.exports = { authenticateJWT, authorizeRoles };
