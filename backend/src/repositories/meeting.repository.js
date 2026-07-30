/**
 * meeting.repository.js
 * ------------------------------------------------------------------
 * Data-access layer for `Meeting` and `MeetingParticipant`. The only
 * file allowed to call `prisma.meeting.*` / `prisma.meetingParticipant.*`.
 * ------------------------------------------------------------------
 */
const { prisma } = require('../config/database');

const userSummarySelect = {
  id: true,
  email: true,
  firstName: true,
  lastName: true,
  role: true,
};

const detailInclude = {
  stage: true,
  participants: { include: { user: { select: userSummarySelect } } },
};

function findById(id) {
  return prisma.meeting.findUnique({ where: { id }, include: detailInclude });
}

/**
 * @param {{ title, description?, scheduledAt, durationMinutes?, location?, stageId, createdById, participantUserIds?: string[] }} data
 */
function create({ participantUserIds = [], ...data }) {
  return prisma.meeting.create({
    data: {
      ...data,
      participants: { create: participantUserIds.map((userId) => ({ userId })) },
    },
    include: detailInclude,
  });
}

function update(id, data) {
  return prisma.meeting.update({ where: { id }, data, include: detailInclude });
}

function updateStatus(id, status) {
  return prisma.meeting.update({ where: { id }, data: { status }, include: detailInclude });
}

function updateNotes(id, notes) {
  return prisma.meeting.update({ where: { id }, data: { notes }, include: detailInclude });
}

function remove(id) {
  return prisma.meeting.delete({ where: { id } });
}

/**
 * Replaces the full participant list atomically (delete-then-recreate)
 * - simpler and less error-prone than diffing add/remove sets for a
 * feature this small.
 */
function replaceParticipants(meetingId, userIds) {
  return prisma.$transaction([
    prisma.meetingParticipant.deleteMany({ where: { meetingId } }),
    prisma.meetingParticipant.createMany({
      data: userIds.map((userId) => ({ meetingId, userId })),
      skipDuplicates: true,
    }),
  ]);
}

function buildWhere({ stageId, status, participantUserId, fromDate, toDate } = {}) {
  const where = {};
  if (stageId) where.stageId = Array.isArray(stageId) ? { in: stageId } : stageId;
  if (status) where.status = status;
  if (participantUserId) where.participants = { some: { userId: participantUserId } };
  if (fromDate || toDate) {
    where.scheduledAt = {};
    if (fromDate) where.scheduledAt.gte = fromDate;
    if (toDate) where.scheduledAt.lte = toDate;
  }
  return where;
}

function findAll(filters, { skip, take, sortBy = 'scheduledAt', sortOrder = 'asc' }) {
  return prisma.meeting.findMany({
    where: buildWhere(filters),
    include: detailInclude,
    orderBy: { [sortBy]: sortOrder },
    skip,
    take,
  });
}

function count(filters) {
  return prisma.meeting.count({ where: buildWhere(filters) });
}

module.exports = {
  findById,
  create,
  update,
  updateStatus,
  updateNotes,
  remove,
  replaceParticipants,
  findAll,
  count,
};
