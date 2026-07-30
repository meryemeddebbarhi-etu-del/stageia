/**
 * pagination.js
 * ------------------------------------------------------------------
 * Shared pagination defaults/limits. One place to tune "how many
 * rows per page by default" for the whole API instead of a magic
 * number copy-pasted into every list endpoint.
 * ------------------------------------------------------------------
 */
module.exports = Object.freeze({
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
});
