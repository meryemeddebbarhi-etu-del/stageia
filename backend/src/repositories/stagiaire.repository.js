/**
 * stagiaire.repository.js
 * ------------------------------------------------------------------
 * Data-access layer for the `Stagiaire` model. The only file allowed
 * to call `prisma.stagiaire.*`.
 *
 * A stagiaire's public shape always includes its linked `user`
 * (identity fields) and, when useful, its `cohorte`/`encadrant` -
 * the frontend's stagiaire cards/tables need the person's name and
 * their cohort/supervisor in the same payload.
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
  cohorte: true,
  encadrant: { include: { user: { select: userSummarySelect } } },
};

function findById(id) {
  return prisma.stagiaire.findUnique({ where: { id }, include: detailInclude });
}

function findByUserId(userId) {
  return prisma.stagiaire.findUnique({ where: { userId }, include: detailInclude });
}

function existsByCin(cin) {
  return prisma.stagiaire.findUnique({ where: { cin }, select: { id: true } }).then(Boolean);
}

/**
 * @param {{ userId, cin, phone?, school?, fieldOfStudy?, cohorteId?, encadrantId? }} data
 * @param {import('@prisma/client').Prisma.TransactionClient} [client]
 */
function create(data, client = prisma) {
  return client.stagiaire.create({ data, include: detailInclude });
}

function update(id, data) {
  return prisma.stagiaire.update({ where: { id }, data, include: detailInclude });
}

function assignCohorte(id, cohorteId) {
  return prisma.stagiaire.update({ where: { id }, data: { cohorteId }, include: detailInclude });
}

function assignEncadrant(id, encadrantId) {
  return prisma.stagiaire.update({ where: { id }, data: { encadrantId }, include: detailInclude });
}

/**
 * Assigns MANY stagiaires to one encadrant in a single query - used
 * by encadrant.service.js `assignStagiaires` (bulk assignment).
 */
function assignEncadrantToMany(stagiaireIds, encadrantId) {
  return prisma.stagiaire.updateMany({
    where: { id: { in: stagiaireIds } },
    data: { encadrantId },
  });
}

function buildWhere({ search, cohorteId, encadrantId } = {}) {
  const where = {};

  if (cohorteId) where.cohorteId = cohorteId;
  if (encadrantId) where.encadrantId = encadrantId;

  if (search) {
    where.OR = [
      { cin: { contains: search, mode: 'insensitive' } },
      { user: { firstName: { contains: search, mode: 'insensitive' } } },
      { user: { lastName: { contains: search, mode: 'insensitive' } } },
      { user: { email: { contains: search, mode: 'insensitive' } } },
    ];
  }

  return where;
}

function findAll(filters, { skip, take, sortBy = 'createdAt', sortOrder = 'desc' }) {
  return prisma.stagiaire.findMany({
    where: buildWhere(filters),
    include: detailInclude,
    orderBy: { [sortBy]: sortOrder },
    skip,
    take,
  });
}

function count(filters) {
  return prisma.stagiaire.count({ where: buildWhere(filters) });
}

function countByCohorte(cohorteId) {
  return prisma.stagiaire.count({ where: { cohorteId } });
}

module.exports = {
  findById,
  findByUserId,
  existsByCin,
  create,
  update,
  assignCohorte,
  assignEncadrant,
  assignEncadrantToMany,
  findAll,
  count,
  countByCohorte,
};
