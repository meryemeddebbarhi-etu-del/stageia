/**
 * pagination.util.js
 * ------------------------------------------------------------------
 * Two small, reusable helpers used by every "list X" service in the
 * app (users, stagiaires, encadrants, cohortes, and every future
 * list endpoint):
 *
 *  - `getPaginationParams(query)` turns the already-validated
 *    `page`/`limit` query params into Prisma's `skip`/`take`.
 *  - `buildPaginationMeta(total, page, limit)` builds the `meta`
 *    object attached to `ApiResponse` so the frontend's DataTable
 *    component (which expects total/page/totalPages) always gets
 *    the same shape, regardless of which resource it's listing.
 * ------------------------------------------------------------------
 */
const { DEFAULT_PAGE, DEFAULT_LIMIT, MAX_LIMIT } = require('../constants/pagination');

function getPaginationParams(query = {}) {
  const page = Math.max(parseInt(query.page, 10) || DEFAULT_PAGE, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || DEFAULT_LIMIT, 1), MAX_LIMIT);
  const skip = (page - 1) * limit;

  return { page, limit, skip, take: limit };
}

function buildPaginationMeta(total, page, limit) {
  return {
    total,
    page,
    limit,
    totalPages: Math.max(Math.ceil(total / limit), 1),
  };
}

module.exports = { getPaginationParams, buildPaginationMeta };
