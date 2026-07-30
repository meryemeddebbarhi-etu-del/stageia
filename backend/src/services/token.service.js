/**
 * token.service.js
 * ------------------------------------------------------------------
 * Owns every JWT operation (signing/verifying access & refresh
 * tokens). No other file in the app calls `jsonwebtoken` directly -
 * this isolation means switching algorithms, claims, or even the
 * JWT library later only touches this one service.
 *
 * Token design:
 *  - Access token: short-lived (JWT_ACCESS_EXPIRES_IN, default 15m),
 *    carries { sub, email, role }, verified on every request by
 *    `authenticateJWT`. Stateless - never checked against the DB,
 *    which is what makes it fast.
 *  - Refresh token: longer-lived (JWT_REFRESH_EXPIRES_IN, default
 *    7d), carries only { sub, jti }. Its hash is persisted in the
 *    `RefreshToken` table (see refreshToken.repository.js) so it can
 *    be revoked/rotated - a stateless-only refresh token could never
 *    be invalidated before it naturally expires.
 * ------------------------------------------------------------------
 */
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const config = require('../config/env');

/**
 * @param {{ id: string, email: string, role: string }} user
 * @returns {string} signed access token JWT
 */
function generateAccessToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, role: user.role },
    config.jwt.accessSecret,
    { expiresIn: config.jwt.accessExpiresIn }
  );
}

/**
 * @param {{ id: string }} user
 * @returns {{ token: string, jti: string, expiresAt: Date }}
 */
function generateRefreshToken(user) {
  const jti = uuidv4();
  const token = jwt.sign({ sub: user.id, jti }, config.jwt.refreshSecret, {
    expiresIn: config.jwt.refreshExpiresIn,
  });

  // Decode (not verify - we just signed it) to read the exact `exp`
  // claim, so the DB row and the JWT itself never disagree about
  // when the token expires.
  const { exp } = jwt.decode(token);
  return { token, jti, expiresAt: new Date(exp * 1000) };
}

/**
 * @throws {jwt.JsonWebTokenError | jwt.TokenExpiredError}
 */
function verifyAccessToken(token) {
  return jwt.verify(token, config.jwt.accessSecret);
}

/**
 * @throws {jwt.JsonWebTokenError | jwt.TokenExpiredError}
 */
function verifyRefreshToken(token) {
  return jwt.verify(token, config.jwt.refreshSecret);
}

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
};
