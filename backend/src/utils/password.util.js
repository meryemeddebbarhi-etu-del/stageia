/**
 * password.util.js
 * ------------------------------------------------------------------
 * Thin wrapper around bcrypt so the salt round count is read once
 * from config (BCRYPT_SALT_ROUNDS) instead of being a magic number
 * scattered across services, and so a future switch to a different
 * hashing library only touches this one file.
 * ------------------------------------------------------------------
 */
const bcrypt = require('bcrypt');
const config = require('../config/env');

/**
 * Hash a plain-text password. Never store/compare plain passwords
 * anywhere else in the codebase.
 */
async function hashPassword(plainPassword) {
  return bcrypt.hash(plainPassword, config.security.bcryptSaltRounds);
}

/**
 * Compare a plain-text password against a stored bcrypt hash.
 * Returns a boolean - never throws on mismatch.
 */
async function comparePassword(plainPassword, hashedPassword) {
  return bcrypt.compare(plainPassword, hashedPassword);
}

module.exports = { hashPassword, comparePassword };
