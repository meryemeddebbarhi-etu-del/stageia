/**
 * user.repository.js
 * ------------------------------------------------------------------
 * Data-access layer for the `User` model. This is the ONLY file that
 * is allowed to call `prisma.user.*` - services never import Prisma
 * directly. That boundary means:
 *   - Business logic (auth.service.js, user.service.js) stays
 *     readable and DB-agnostic.
 *   - If the persistence layer ever changes, only repositories change.
 *   - Query shape (which fields to select) lives in one place, so
 *     e.g. "never accidentally leak the password hash" is enforced
 *     here via `safeSelect`, not re-implemented in every service.
 *
 * Soft delete: every read here filters `deletedAt: null` by default,
 * so a soft-deleted user quietly disappears from logins, listings,
 * and lookups without a real DELETE ever running (see User.deletedAt
 * in schema.prisma for why).
 * ------------------------------------------------------------------
 */
const { prisma } = require('../config/database');

// Fields safe to return to the client - explicitly excludes `password`.
const safeSelect = {
  id: true,
  email: true,
  firstName: true,
  lastName: true,
  role: true,
  isActive: true,
  lastLoginAt: true,
  createdAt: true,
  updatedAt: true,
};

/**
 * Finds a user by email INCLUDING the password hash - used only by
 * the login flow, which needs it to compare against bcrypt.
 */
function buildEmailFilter(email) {
  return { email: { equals: email, mode: 'insensitive' } };
}

function findByEmailWithPassword(email) {
  return prisma.user.findFirst({ where: { ...buildEmailFilter(email), deletedAt: null } });
}

function findByEmail(email) {
  return prisma.user.findFirst({ where: { ...buildEmailFilter(email), deletedAt: null }, select: safeSelect });
}

function findById(id) {
  return prisma.user.findFirst({ where: { id, deletedAt: null }, select: safeSelect });
}

/**
 * Checked against ALL rows (including soft-deleted) because the
 * `email` column carries a real database-level UNIQUE constraint
 * regardless of `deletedAt` - a soft-deleted account still occupies
 * its email address.
 */
function existsByEmail(email) {
  return prisma.user.findFirst({ where: buildEmailFilter(email), select: { id: true } }).then(Boolean);
}

/**
 * @param {{ email: string, password: string, firstName: string, lastName: string, role?: string }} data
 * @param {import('@prisma/client').PrismaClient | import('@prisma/client').Prisma.TransactionClient} [client]
 */
function create(data, client = prisma) {
  return client.user.create({ data, select: safeSelect });
}

function updateLastLogin(id) {
  return prisma.user.update({
    where: { id },
    data: { lastLoginAt: new Date() },
    select: safeSelect,
  });
}

/**
 * Builds the shared `where` clause for listing/counting/searching
 * users, so `findAll` and `count` can never accidentally disagree
 * about what "matches the filters" means.
 */
function buildWhere({ role, isActive, search } = {}) {
  const where = { deletedAt: null };

  if (role) where.role = role;
  if (typeof isActive === 'boolean') where.isActive = isActive;

  if (search) {
    where.OR = [
      { firstName: { contains: search, mode: 'insensitive' } },
      { lastName: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
    ];
  }

  return where;
}

/**
 * @param {{role?, isActive?, search?}} filters
 * @param {{skip:number, take:number, sortBy?:string, sortOrder?:'asc'|'desc'}} pagination
 */
function findAll(filters, { skip, take, sortBy = 'createdAt', sortOrder = 'desc' }) {
  return prisma.user.findMany({
    where: buildWhere(filters),
    select: safeSelect,
    orderBy: { [sortBy]: sortOrder },
    skip,
    take,
  });
}

function count(filters) {
  return prisma.user.count({ where: buildWhere(filters) });
}

/**
 * Generic profile update (firstName/lastName/role/isActive). Email
 * and password changes are deliberately NOT handled here - they go
 * through dedicated, more carefully validated flows.
 */
function update(id, data) {
  return prisma.user.update({ where: { id }, data, select: safeSelect });
}

/**
 * Soft delete: flips `isActive` off and stamps `deletedAt`, instead
 * of a real DELETE. See the `deletedAt` doc comment in schema.prisma.
 */
function softDelete(id) {
  return prisma.user.update({
    where: { id },
    data: { deletedAt: new Date(), isActive: false },
    select: safeSelect,
  });
}

/**
 * Counts active (non-deleted) admins - used by user.service.js to
 * refuse deleting/demoting the last remaining administrator.
 */
function countActiveAdmins(excludingUserId) {
  return prisma.user.count({
    where: {
      role: 'ADMIN',
      deletedAt: null,
      isActive: true,
      ...(excludingUserId ? { id: { not: excludingUserId } } : {}),
    },
  });
}

/**
 * Counts users created within the last `days` days - powers the
 * "recent registrations" dashboard statistic.
 */
function countRecentRegistrations(days = 7) {
  const since = new Date();
  since.setDate(since.getDate() - days);
  return prisma.user.count({ where: { deletedAt: null, createdAt: { gte: since } } });
}

/**
 * Returns just the IDs of every user matching the filters, with no
 * pagination - used by notification.service.js to build the
 * recipient list for a broadcast (e.g. "every ENCADRANT").
 */
async function findAllIds(filters) {
  const users = await prisma.user.findMany({ where: buildWhere(filters), select: { id: true } });
  return users.map((u) => u.id);
}

module.exports = {
  findByEmailWithPassword,
  findByEmail,
  findById,
  existsByEmail,
  create,
  updateLastLogin,
  findAll,
  count,
  update,
  softDelete,
  countActiveAdmins,
  countRecentRegistrations,
  findAllIds,
};
