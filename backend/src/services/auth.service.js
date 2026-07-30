/**
 * auth.service.js
 * ------------------------------------------------------------------
 * All authentication BUSINESS LOGIC lives here - never in the
 * controller. The controller only translates HTTP <-> service calls;
 * this file is what actually decides "is this login valid",
 * "should this token be rotated", etc. Keeping it here means the
 * same logic could be reused by, say, a future CLI or a seed script,
 * without touching Express at all.
 * ------------------------------------------------------------------
 */
const userRepository = require('../repositories/user.repository');
const refreshTokenRepository = require('../repositories/refreshToken.repository');
const tokenService = require('./token.service');
const { hashPassword, comparePassword } = require('../utils/password.util');
const { sha256 } = require('../utils/crypto.util');
const ApiError = require('../utils/ApiError');
const logger = require('../utils/logger');

/**
 * Issues a fresh access/refresh token pair for a user and persists
 * the refresh token's hash so it can later be revoked or rotated.
 * Shared by register(), login(), and refresh() to avoid duplicating
 * this sequence three times.
 */
async function issueTokenPair(user, { ip } = {}) {
  const accessToken = tokenService.generateAccessToken(user);
  const { token: refreshToken, expiresAt } = tokenService.generateRefreshToken(user);

  await refreshTokenRepository.create({
    hashedToken: sha256(refreshToken),
    userId: user.id,
    expiresAt,
    createdByIp: ip,
  });

  return { accessToken, refreshToken, refreshTokenExpiresAt: expiresAt };
}

/**
 * Registers a new account.
 * @param {{email, password, firstName, lastName, role}} payload
 */
async function register(payload, meta = {}) {
  const alreadyExists = await userRepository.existsByEmail(payload.email);
  if (alreadyExists) {
    throw ApiError.conflict('An account with this email already exists.');
  }

  const hashedPassword = await hashPassword(payload.password);

  const user = await userRepository.create({
    email: payload.email,
    password: hashedPassword,
    firstName: payload.firstName,
    lastName: payload.lastName,
    role: payload.role, // validated against the Role enum by the validator/DB
  });

  const tokens = await issueTokenPair(user, meta);
  logger.info(`New user registered: ${user.email} (${user.role})`);

  return { user, ...tokens };
}

/**
 * Authenticates a user by email/password.
 */
async function login({ email, password }, meta = {}) {
  const userWithPassword = await userRepository.findByEmailWithPassword(email);

  // Intentionally the SAME error message whether the email doesn't
  // exist or the password is wrong - never reveal which one failed,
  // to avoid leaking which emails are registered (user enumeration).
  const invalidCredentialsError = ApiError.unauthorized('Invalid email or password.');

  if (!userWithPassword) throw invalidCredentialsError;

  const passwordMatches = await comparePassword(password, userWithPassword.password);
  if (!passwordMatches) throw invalidCredentialsError;

  if (!userWithPassword.isActive) {
    throw ApiError.forbidden('This account has been deactivated. Contact an administrator.');
  }

  const user = await userRepository.updateLastLogin(userWithPassword.id);
  const tokens = await issueTokenPair(user, meta);

  return { user, ...tokens };
}

/**
 * Rotates a refresh token: verifies it, checks it against the DB
 * (so a logged-out/revoked token is rejected even if the JWT
 * signature is still technically valid), revokes it, and issues a
 * brand new access/refresh pair.
 *
 * Reuse detection: if a refresh token's JWT signature is valid but
 * it is NOT found in the DB (or is already revoked), that means it
 * was already rotated (or logged out) once before. Presenting it
 * again strongly suggests the token was stolen and both the
 * attacker and the legitimate user are racing to use it. As a
 * precaution we revoke every active session for that user, forcing
 * a fresh login everywhere.
 */
async function refresh(rawToken, meta = {}) {
  const invalidTokenError = ApiError.unauthorized('Invalid or expired refresh token.');

  let payload;
  try {
    payload = tokenService.verifyRefreshToken(rawToken);
  } catch (err) {
    throw invalidTokenError;
  }

  const hashedToken = sha256(rawToken);
  const storedToken = await refreshTokenRepository.findByHashedToken(hashedToken);

  if (!storedToken || storedToken.revokedAt || storedToken.expiresAt < new Date()) {
    if (storedToken?.revokedAt) {
      // Possible token reuse after rotation/logout - see doc comment above.
      await refreshTokenRepository.revokeAllActiveForUser(payload.sub);
      logger.warn(`Refresh token reuse detected for user ${payload.sub}. All sessions revoked.`);
    }
    throw invalidTokenError;
  }

  if (!storedToken.user.isActive) {
    throw ApiError.forbidden('This account has been deactivated. Contact an administrator.');
  }

  const newTokens = await issueTokenPair(storedToken.user, meta);

  // Rotation: the old token is revoked and linked to its replacement.
  await refreshTokenRepository.revoke(storedToken.id, {
    revokedByIp: meta.ip,
  });

  const { password, ...safeUser } = storedToken.user;
  return { user: safeUser, ...newTokens };
}

/**
 * Logs out by revoking the presented refresh token. Idempotent by
 * design: calling logout with an already-invalid/missing token is
 * not an error - the end state (no active session) is the same.
 */
async function logout(rawToken) {
  if (!rawToken) return;

  const hashedToken = sha256(rawToken);
  const storedToken = await refreshTokenRepository.findByHashedToken(hashedToken);

  if (storedToken && !storedToken.revokedAt) {
    await refreshTokenRepository.revoke(storedToken.id, {});
  }
}

/**
 * Returns the current user's fresh profile (never trust only the
 * JWT payload for anything but identity - role/isActive could have
 * changed since the access token was issued).
 */
async function getCurrentUser(userId) {
  const user = await userRepository.findById(userId);
  if (!user || !user.isActive) {
    throw ApiError.unauthorized('User no longer exists or is inactive.');
  }
  return user;
}

module.exports = { register, login, refresh, logout, getCurrentUser };
