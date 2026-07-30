/**
 * task.repository.js
 * ------------------------------------------------------------------
 * Data-access layer for the `Task` and `TaskHistory` models. The
 * only file allowed to call `prisma.task.*` / `prisma.taskHistory.*`.
 * ------------------------------------------------------------------
 */
const { prisma } = require('../config/database');

function findById(id) {
  return prisma.task.findUnique({
    where: { id },
    include: { stage: true, history: { orderBy: { changedAt: 'desc' } } },
  });
}

/**
 * Lighter lookup (no history) used internally by the service layer
 * before an update, when only `stageId` is needed for authorization.
 */
function findByIdWithStage(id) {
  return prisma.task.findUnique({ where: { id }, include: { stage: true } });
}

/**
 * @param {{ title, description?, status?, priority?, dueDate?, stageId }} data
 */
function create(data) {
  return prisma.task.create({ data, include: { stage: true } });
}

function update(id, data) {
  return prisma.task.update({ where: { id }, data, include: { stage: true } });
}

function remove(id) {
  return prisma.task.delete({ where: { id } });
}

function buildWhere({ stageId, status, priority, search } = {}) {
  const where = {};
  if (stageId) where.stageId = Array.isArray(stageId) ? { in: stageId } : stageId;
  if (status) where.status = status;
  if (priority) where.priority = priority;
  if (search) where.title = { contains: search, mode: 'insensitive' };
  return where;
}

function findAll(filters, { skip, take, sortBy = 'dueDate', sortOrder = 'asc' }) {
  return prisma.task.findMany({
    where: buildWhere(filters),
    orderBy: { [sortBy]: sortOrder },
    skip,
    take,
  });
}

function count(filters) {
  return prisma.task.count({ where: buildWhere(filters) });
}

/**
 * Appends one immutable row to the task's history trail. Called by
 * task.service.js after every field-changing update - never exposed
 * for direct editing/deletion, by design (audit trail integrity).
 */
function addHistoryEntry({ taskId, changedField, oldValue, newValue, changedById }) {
  return prisma.taskHistory.create({
    data: {
      taskId,
      changedField,
      oldValue: oldValue === undefined || oldValue === null ? null : String(oldValue),
      newValue: newValue === undefined || newValue === null ? null : String(newValue),
      changedById,
    },
  });
}

module.exports = {
  findById,
  findByIdWithStage,
  create,
  update,
  remove,
  findAll,
  count,
  addHistoryEntry,
};
