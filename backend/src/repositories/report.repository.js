/**
 * report.repository.js
 * ------------------------------------------------------------------
 * Data-access layer for the `Report` model. The only file allowed
 * to call `prisma.report.*`. Never touches file bytes - only the
 * metadata row (see storage.service.js for the actual file).
 * ------------------------------------------------------------------
 */
const { prisma } = require('../config/database');

function findById(id) {
  return prisma.report.findUnique({ where: { id }, include: { stage: true } });
}

/**
 * @param {{ title, type?, storagePath, fileName, fileSize?, mimeType?, stageId, submittedById }} data
 */
function create(data) {
  return prisma.report.create({ data, include: { stage: true } });
}

function update(id, data) {
  return prisma.report.update({ where: { id }, data, include: { stage: true } });
}

function updateStatus(id, { status, reviewComment, reviewedById }) {
  return prisma.report.update({
    where: { id },
    data: { status, reviewComment, reviewedById, reviewedAt: new Date() },
    include: { stage: true },
  });
}

function remove(id) {
  return prisma.report.delete({ where: { id } });
}

function buildWhere({ stageId, status, type, submittedById } = {}) {
  const where = {};
  if (stageId) where.stageId = Array.isArray(stageId) ? { in: stageId } : stageId;
  if (status) where.status = status;
  if (type) where.type = type;
  if (submittedById) where.submittedById = submittedById;
  return where;
}

function findAll(filters, { skip, take, sortBy = 'createdAt', sortOrder = 'desc' }) {
  return prisma.report.findMany({
    where: buildWhere(filters),
    include: { stage: true },
    orderBy: { [sortBy]: sortOrder },
    skip,
    take,
  });
}

function count(filters) {
  return prisma.report.count({ where: buildWhere(filters) });
}

module.exports = { findById, create, update, updateStatus, remove, findAll, count };
