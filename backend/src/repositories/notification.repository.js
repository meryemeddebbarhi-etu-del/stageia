/**
 * notification.repository.js
 * ------------------------------------------------------------------
 * Data-access layer for the `Notification` model. The only file
 * allowed to call `prisma.notification.*`.
 * ------------------------------------------------------------------
 */
const { prisma } = require('../config/database');

/**
 * @param {{ userId, title, message, type?, link? }} data
 */
function create(data) {
  return prisma.notification.create({ data });
}

/**
 * Bulk-creates one notification row per recipient - used by
 * broadcasting. `skipDuplicates` is irrelevant here (no unique
 * constraint to collide on) but kept for consistency/safety.
 */
function createMany(rows) {
  return prisma.notification.createMany({ data: rows });
}

function findById(id) {
  return prisma.notification.findUnique({ where: { id } });
}

function markAsRead(id) {
  return prisma.notification.update({
    where: { id },
    data: { isRead: true, readAt: new Date() },
  });
}

function markAllAsRead(userId) {
  return prisma.notification.updateMany({
    where: { userId, isRead: false },
    data: { isRead: true, readAt: new Date() },
  });
}

function buildWhere(userId, { isRead, type } = {}) {
  const where = { userId };
  if (typeof isRead === 'boolean') where.isRead = isRead;
  if (type) where.type = type;
  return where;
}

function findAllForUser(userId, filters, { skip, take }) {
  return prisma.notification.findMany({
    where: buildWhere(userId, filters),
    orderBy: { createdAt: 'desc' },
    skip,
    take,
  });
}

function count(userId, filters) {
  return prisma.notification.count({ where: buildWhere(userId, filters) });
}

function countUnread(userId) {
  return prisma.notification.count({ where: { userId, isRead: false } });
}

module.exports = {
  create,
  createMany,
  findById,
  markAsRead,
  markAllAsRead,
  findAllForUser,
  count,
  countUnread,
};
