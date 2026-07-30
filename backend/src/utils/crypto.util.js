/**
 * crypto.util.js
 * ------------------------------------------------------------------
 * Deterministic SHA-256 hashing used ONLY for refresh tokens.
 *
 * Why SHA-256 here and not bcrypt (used for passwords):
 *  - Refresh tokens are already high-entropy random-looking JWTs, so
 *    they don't need bcrypt's slow, salted hashing (which is designed
 *    to defeat brute-forcing of low-entropy human passwords).
 *  - We need to look the token up in the database by exact match
 *    (`WHERE hashedToken = ?`) on every refresh request. Bcrypt's
 *    random per-hash salt makes that lookup impossible; SHA-256 is
 *    deterministic, so the same input always hashes to the same
 *    value and can be indexed/queried directly.
 *  - The database still never stores the raw token, so a leaked DB
 *    dump alone cannot be replayed as a valid session.
 * ------------------------------------------------------------------
 */
const crypto = require('crypto');

function sha256(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

module.exports = { sha256 };
