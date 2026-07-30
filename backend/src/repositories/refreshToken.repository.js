/**
 * refreshToken.repository.js
 * ------------------------------------------------------------------
 * Data-access layer for the `RefreshToken` model. Encapsulates the
 * "session store" that makes refresh tokens revocable, so
 * auth.service.js never writes raw Prisma queries.
 * ------------------------------------------------------------------
 */
const { prisma } = require('../config/database');

/**
 * @param {{ hashedToken: string, userId: string, expiresAt: Date, createdByIp?: string }} data
 */
function create(data) {
  return prisma.refreshToken.create({ data });
}

/**
 * Looks up an active session by the SHA-256 hash of the raw token.
 * Includes the related user so the service layer can validate
 * `isActive` / build a fresh token pair without a second query.
 */
function findByHashedToken(hashedToken) {
  return prisma.refreshToken.findUnique({
    where: { hashedToken },
    include: { user: true },
  });
}

/**
 * Marks a token as revoked (used on logout and on rotation, where
 * the old token is revoked and linked to the token that replaced it -
 * this chain is what enables refresh-token-reuse detection).
 */
function revoke(id, { revokedByIp, replacedByTokenId } = {}) {
  return prisma.refreshToken.update({
    where: { id },
    data: {
      revokedAt: new Date(),
      revokedByIp,
      replacedByTokenId,
    },
  });
}

/**
 * Revokes every active session for a user. Used as a safety response
 * when a refresh token is reused after rotation (a strong signal the
 * token was stolen) - see auth.service.js `refresh()`.
 */
function revokeAllActiveForUser(userId) {
  return prisma.refreshToken.updateMany({
    where: { userId, revokedAt: null },
    data: { revokedAt: new Date() },
  });
}

module.exports = { create, findByHashedToken, revoke, revokeAllActiveForUser };
