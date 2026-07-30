/**
 * cookies.js
 * ------------------------------------------------------------------
 * Single source of truth for cookie names, so the auth controller
 * (which sets the cookie) and any future middleware (which would
 * read it) never risk drifting apart on a hardcoded string.
 * ------------------------------------------------------------------
 */
module.exports = Object.freeze({
  REFRESH_TOKEN_COOKIE: 'stageia_refresh_token',
});
