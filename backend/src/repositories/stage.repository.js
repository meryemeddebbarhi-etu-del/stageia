/**
 * stage.repository.js
 * ------------------------------------------------------------------
 * Data-access layer for the `Stage` (internship) model. The only
 * file allowed to call `prisma.stage.*`.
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
  stagiaire: { include: { user: { select: userSummarySelect } } },
  encadrant: { include: { user: { select: userSummarySelect } } },
  _count: { select: { tasks: true, milestones: true } },
};

function findById(id) {
  return prisma.stage.findUnique({ where: { id }, include: detailInclude });
}

/**
 * @param {{ title, description?, company?, startDate, endDate, stagiaireId, encadrantId? }} data
 */
function create(data) {
  return prisma.stage.create({ data, include: detailInclude });
}

function update(id, data) {
  return prisma.stage.update({ where: { id }, data, include: detailInclude });
}

function updateStatus(id, status) {
  return prisma.stage.update({ where: { id }, data: { status }, include: detailInclude });
}

function assignEncadrant(id, encadrantId) {
  return prisma.stage.update({ where: { id }, data: { encadrantId }, include: detailInclude });
}

function remove(id) {
  return prisma.stage.delete({ where: { id } });
}

function buildWhere({ search, stagiaireId, encadrantId, status } = {}) {
  const where = {};

  if (stagiaireId) where.stagiaireId = stagiaireId;
  if (encadrantId) where.encadrantId = encadrantId;
  if (status) where.status = status;

  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { company: { contains: search, mode: 'insensitive' } },
    ];
  }

  return where;
}

function findAll(filters, { skip, take, sortBy = 'startDate', sortOrder = 'desc' }) {
  return prisma.stage.findMany({
    where: buildWhere(filters),
    include: detailInclude,
    orderBy: { [sortBy]: sortOrder },
    skip,
    take,
  });
}

function count(filters) {
  return prisma.stage.count({ where: buildWhere(filters) });
}

/**
 * Returns just the IDs of every internship belonging to a stagiaire -
 * used by task.service.js / milestone.service.js to scope a
 * STAGIAIRE's task/milestone list to internships that are actually
 * theirs, without loading full Stage records.
 */
async function findIdsByStagiaireId(stagiaireId) {
  const stages = await prisma.stage.findMany({ where: { stagiaireId }, select: { id: true } });
  return stages.map((s) => s.id);
}

module.exports = {
  findById,
  create,
  update,
  updateStatus,
  assignEncadrant,
  remove,
  findAll,
  count,
  findIdsByStagiaireId,
};
