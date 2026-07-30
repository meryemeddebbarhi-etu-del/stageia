/**
 * cookie.util.js
 * ------------------------------------------------------------------
 * Sets/clears the refresh token cookie with ONE consistent set of
 * options. Login, refresh (rotation), and logout all call these
 * helpers instead of repeating `res.cookie(...)` options three times
 * with a risk of them silently diverging.
 *
 * Cookie design decisions:
 *  - httpOnly: true    -> never readable by frontend JavaScript,
 *                         protecting it from XSS token theft.
 *  - secure: true (prod) -> only sent over HTTPS.
 *  - sameSite: 'none' in production because the React frontend
 *    (Vercel) and this API (Render) live on different domains -
 *    a cross-site cookie requires SameSite=None + Secure=true.
 *    In development both run on localhost, so 'lax' is enough and
 *    avoids needing HTTPS locally.
 *  - path: scoped to the auth routes only, so the browser doesn't
 *    attach this sensitive cookie to every unrelated API request.
 * ------------------------------------------------------------------
 */
const config = require('../config/env');
const { REFRESH_TOKEN_COOKIE } = require('../constants/cookies');

const COOKIE_PATH = `${config.app.apiPrefix}/v1/auth`;

function cookieOptions(maxAgeMs) {
  return {
    httpOnly: true,
    secure: config.isProduction,
    sameSite: config.isProduction ? 'none' : 'lax',
    path: COOKIE_PATH,
    ...(maxAgeMs ? { maxAge: maxAgeMs } : {}),
  };
}

/**
 * @param {import('express').Response} res
 * @param {string} token - the raw (unhashed) refresh token JWT
 * @param {Date} expiresAt - matches the token's own `exp` claim
 */
function setRefreshTokenCookie(res, token, expiresAt) {
  const maxAgeMs = Math.max(expiresAt.getTime() - Date.now(), 0);
  res.cookie(REFRESH_TOKEN_COOKIE, token, cookieOptions(maxAgeMs));
}

function clearRefreshTokenCookie(res) {
  res.clearCookie(REFRESH_TOKEN_COOKIE, cookieOptions());
}

module.exports = { setRefreshTokenCookie, clearRefreshTokenCookie };
