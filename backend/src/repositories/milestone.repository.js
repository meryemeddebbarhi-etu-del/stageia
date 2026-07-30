/**
 * milestone.repository.js
 * ------------------------------------------------------------------
 * Data-access layer for the `Milestone` model. The only file allowed
 * to call `prisma.milestone.*`.
 * ------------------------------------------------------------------
 */
const { prisma } = require('../config/database');

function findById(id) {
  return prisma.milestone.findUnique({ where: { id }, include: { stage: true } });
}

/**
 * @param {{ title, description?, dueDate, stageId }} data
 */
function create(data) {
  return prisma.milestone.create({ data, include: { stage: true } });
}

function update(id, data) {
  return prisma.milestone.update({ where: { id }, data, include: { stage: true } });
}

function remove(id) {
  return prisma.milestone.delete({ where: { id } });
}

function buildWhere({ stageId, completed } = {}) {
  const where = {};
  if (stageId) where.stageId = Array.isArray(stageId) ? { in: stageId } : stageId;
  if (typeof completed === 'boolean') where.completed = completed;
  return where;
}

function findAll(filters, { skip, take, sortBy = 'dueDate', sortOrder = 'asc' }) {
  return prisma.milestone.findMany({
    where: buildWhere(filters),
    orderBy: { [sortBy]: sortOrder },
    skip,
    take,
  });
}

function count(filters) {
  return prisma.milestone.count({ where: buildWhere(filters) });
}

module.exports = { findById, create, update, remove, findAll, count };
