/**
 * meeting.service.js
 * ------------------------------------------------------------------
 * Business logic for meetings. Scheduling/editing/cancelling is
 * ADMIN/ENCADRANT territory (a stagiaire doesn't call their own
 * check-ins); everyone with access to the internship can read the
 * meeting and its notes.
 * ------------------------------------------------------------------
 */
const meetingRepository = require('../repositories/meeting.repository');
const stageRepository = require('../repositories/stage.repository');
const stagiaireRepository = require('../repositories/stagiaire.repository');
const encadrantRepository = require('../repositories/encadrant.repository');
const { assertCanAccessStage } = require('../utils/stageAccess.util');
const { getPaginationParams, buildPaginationMeta } = require('../utils/pagination.util');
const ApiError = require('../utils/ApiError');
const { ROLES } = require('../constants/roles');
const { MEETING_STATUS } = require('../constants/meetingStatus');

function assertCanSchedule(requestingUser) {
  if (requestingUser.role === ROLES.STAGIAIRE) {
    throw ApiError.forbidden('Stagiaires cannot schedule or manage meetings.');
  }
}

async function createMeeting(payload, requestingUser) {
  assertCanSchedule(requestingUser);

  const stage = await stageRepository.findById(payload.stageId);
  if (!stage) throw ApiError.badRequest('The specified internship does not exist.');
  await assertCanAccessStage(stage, requestingUser, 'meetings');

  return meetingRepository.create({
    title: payload.title,
    description: payload.description,
    scheduledAt: payload.scheduledAt,
    durationMinutes: payload.durationMinutes,
    location: payload.location,
    stageId: payload.stageId,
    createdById: requestingUser.id,
    participantUserIds: payload.participantUserIds || [],
  });
}

/**
 * Resolves the set of stageIds a given role may see, mirroring the
 * pattern used by task.service.js / milestone.service.js.
 */
async function resolveScopedStageIds(requestingUser) {
  if (requestingUser.role === ROLES.STAGIAIRE) {
    const stagiaire = await stagiaireRepository.findByUserId(requestingUser.id);
    return stagiaire ? stageRepository.findIdsByStagiaireId(stagiaire.id) : ['__none__'];
  }
  if (requestingUser.role === ROLES.ENCADRANT) {
    const encadrant = await encadrantRepository.findByUserId(requestingUser.id);
    if (!encadrant) return ['__none__'];
    const stages = await stageRepository.findAll({ encadrantId: encadrant.id }, { skip: 0, take: 1000 });
    return stages.map((s) => s.id);
  }
  return null; // ADMIN: unrestricted
}

async function listMeetings(query, requestingUser) {
  const { page, limit, skip, take } = getPaginationParams(query);
  const filters = {
    status: query.status,
    fromDate: query.fromDate,
    toDate: query.toDate,
  };

  if (query.mine === 'true' || query.mine === true) {
    filters.participantUserId = requestingUser.id;
  }

  if (query.stageId) {
    filters.stageId = query.stageId;
  } else if (!filters.participantUserId) {
    const scopedStageIds = await resolveScopedStageIds(requestingUser);
    if (scopedStageIds) filters.stageId = scopedStageIds;
  }

  const [items, total] = await Promise.all([
    meetingRepository.findAll(filters, { skip, take, sortBy: query.sortBy, sortOrder: query.sortOrder }),
    meetingRepository.count(filters),
  ]);

  return { items, meta: buildPaginationMeta(total, page, limit) };
}

async function getMeetingById(id, requestingUser) {
  const meeting = await meetingRepository.findById(id);
  if (!meeting) throw ApiError.notFound('Meeting not found.');
  await assertCanAccessStage(meeting.stage, requestingUser, 'meetings');
  return meeting;
}

async function updateMeeting(id, payload, requestingUser) {
  assertCanSchedule(requestingUser);
  const meeting = await meetingRepository.findById(id);
  if (!meeting) throw ApiError.notFound('Meeting not found.');
  await assertCanAccessStage(meeting.stage, requestingUser, 'meetings');

  return meetingRepository.update(id, {
    title: payload.title,
    description: payload.description,
    scheduledAt: payload.scheduledAt,
    durationMinutes: payload.durationMinutes,
    location: payload.location,
  });
}

async function cancelMeeting(id, requestingUser) {
  assertCanSchedule(requestingUser);
  const meeting = await meetingRepository.findById(id);
  if (!meeting) throw ApiError.notFound('Meeting not found.');
  await assertCanAccessStage(meeting.stage, requestingUser, 'meetings');

  return meetingRepository.updateStatus(id, MEETING_STATUS.CANCELLED);
}

/**
 * Marks a meeting as completed and stores its minutes - the "Meeting
 * notes" requirement. Only callable on a still-scheduled meeting.
 */
async function addNotes(id, notes, requestingUser) {
  assertCanSchedule(requestingUser);
  const meeting = await meetingRepository.findById(id);
  if (!meeting) throw ApiError.notFound('Meeting not found.');
  await assertCanAccessStage(meeting.stage, requestingUser, 'meetings');

  await meetingRepository.updateNotes(id, notes);
  return meetingRepository.updateStatus(id, MEETING_STATUS.COMPLETED);
}

async function updateParticipants(id, userIds, requestingUser) {
  assertCanSchedule(requestingUser);
  const meeting = await meetingRepository.findById(id);
  if (!meeting) throw ApiError.notFound('Meeting not found.');
  await assertCanAccessStage(meeting.stage, requestingUser, 'meetings');

  await meetingRepository.replaceParticipants(id, userIds);
  return meetingRepository.findById(id);
}

async function deleteMeeting(id, requestingUser) {
  assertCanSchedule(requestingUser);
  const meeting = await meetingRepository.findById(id);
  if (!meeting) throw ApiError.notFound('Meeting not found.');
  await assertCanAccessStage(meeting.stage, requestingUser, 'meetings');

  await meetingRepository.remove(id);
}

module.exports = {
  createMeeting,
  listMeetings,
  getMeetingById,
  updateMeeting,
  cancelMeeting,
  addNotes,
  updateParticipants,
  deleteMeeting,
};
