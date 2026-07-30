/**
 * cohorte.repository.js
 * ------------------------------------------------------------------
 * Data-access layer for the `Cohorte` model. The only file allowed
 * to call `prisma.cohorte.*`.
 * ------------------------------------------------------------------
 */
const { prisma } = require('../config/database');

function findById(id) {
  return prisma.cohorte.findUnique({ where: { id } });
}

function findByIdWithStagiaireCount(id) {
  return prisma.cohorte.findUnique({
    where: { id },
    include: { _count: { select: { stagiaires: true } } },
  });
}

function existsByName(name) {
  return prisma.cohorte.findUnique({ where: { name }, select: { id: true } }).then(Boolean);
}

/**
 * @param {{ name, description?, startDate, endDate }} data
 */
function create(data) {
  return prisma.cohorte.create({ data });
}

function update(id, data) {
  return prisma.cohorte.update({ where: { id }, data });
}

function remove(id) {
  return prisma.cohorte.delete({ where: { id } });
}

function buildWhere({ search } = {}) {
  const where = {};
  if (search) {
    where.name = { contains: search, mode: 'insensitive' };
  }
  return where;
}

function findAll(filters, { skip, take, sortBy = 'startDate', sortOrder = 'desc' }) {
  return prisma.cohorte.findMany({
    where: buildWhere(filters),
    include: { _count: { select: { stagiaires: true } } },
    orderBy: { [sortBy]: sortOrder },
    skip,
    take,
  });
}

function count(filters) {
  return prisma.cohorte.count({ where: buildWhere(filters) });
}

const userSummarySelect = {
  id: true,
  email: true,
  firstName: true,
  lastName: true,
  isActive: true,
};

/**
 * Lists the stagiaires belonging to one cohort, paginated - backs
 * `GET /cohortes/:id/stagiaires`.
 */
function findStagiaires(cohorteId, { skip, take }) {
  return prisma.stagiaire.findMany({
    where: { cohorteId },
    include: {
      user: { select: userSummarySelect },
      encadrant: { include: { user: { select: userSummarySelect } } },
    },
    orderBy: { createdAt: 'desc' },
    skip,
    take,
  });
}

function countStagiaires(cohorteId) {
  return prisma.stagiaire.count({ where: { cohorteId } });
}

module.exports = {
  findById,
  findByIdWithStagiaireCount,
  existsByName,
  create,
  update,
  remove,
  findAll,
  count,
  findStagiaires,
  countStagiaires,
};
