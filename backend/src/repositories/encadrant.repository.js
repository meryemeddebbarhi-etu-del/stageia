/**
 * encadrant.repository.js
 * ------------------------------------------------------------------
 * Data-access layer for the `Encadrant` model. The only file allowed
 * to call `prisma.encadrant.*`.
 * ------------------------------------------------------------------
 */
const { prisma } = require('../config/database');

const userSummarySelect = {
  id: true,
  email: true,
  firstName: true,
  lastName: true,
  isActive: true,
};

const detailInclude = {
  user: { select: userSummarySelect },
};

const detailIncludeWithStagiaires = {
  user: { select: userSummarySelect },
  stagiaires: {
    include: {
      user: { select: userSummarySelect },
      cohorte: true,
    },
  },
};

function findById(id, { withStagiaires = false } = {}) {
  return prisma.encadrant.findUnique({
    where: { id },
    include: withStagiaires ? detailIncludeWithStagiaires : detailInclude,
  });
}

function findByUserId(userId) {
  return prisma.encadrant.findUnique({ where: { userId }, include: detailInclude });
}

/**
 * @param {{ userId, department?, specialty?, phone? }} data
 * @param {import('@prisma/client').Prisma.TransactionClient} [client]
 */
function create(data, client = prisma) {
  return client.encadrant.create({ data, include: detailInclude });
}

function update(id, data) {
  return prisma.encadrant.update({ where: { id }, data, include: detailInclude });
}

function buildWhere({ search } = {}) {
  const where = {};

  if (search) {
    where.OR = [
      { department: { contains: search, mode: 'insensitive' } },
      { specialty: { contains: search, mode: 'insensitive' } },
      { user: { firstName: { contains: search, mode: 'insensitive' } } },
      { user: { lastName: { contains: search, mode: 'insensitive' } } },
      { user: { email: { contains: search, mode: 'insensitive' } } },
    ];
  }

  return where;
}

function findAll(filters, { skip, take, sortBy = 'createdAt', sortOrder = 'desc' }) {
  return prisma.encadrant.findMany({
    where: buildWhere(filters),
    include: detailInclude,
    orderBy: { [sortBy]: sortOrder },
    skip,
    take,
  });
}

function count(filters) {
  return prisma.encadrant.count({ where: buildWhere(filters) });
}

module.exports = { findById, findByUserId, create, update, findAll, count };
