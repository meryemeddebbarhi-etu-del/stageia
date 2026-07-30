/**
 * stage.service.js
 * ------------------------------------------------------------------
 * Business logic for internships (`Stage`): creation with existence
 * checks on its stagiaire/encadrant, status transitions, supervisor
 * (re)assignment, and the ownership rules that gate access - the
 * same ADMIN / assigned-ENCADRANT / owning-STAGIAIRE pattern used
 * throughout Module 3.
 * ------------------------------------------------------------------
 */
const stageRepository = require('../repositories/stage.repository');
const stagiaireRepository = require('../repositories/stagiaire.repository');
const encadrantRepository = require('../repositories/encadrant.repository');
const taskRepository = require('../repositories/task.repository');
const milestoneRepository = require('../repositories/milestone.repository');
const { getPaginationParams, buildPaginationMeta } = require('../utils/pagination.util');
const ApiError = require('../utils/ApiError');
const { ROLES } = require('../constants/roles');

async function assertCanAccess(stage, requestingUser) {
  if (requestingUser.role === ROLES.ADMIN) return;

  if (requestingUser.role === ROLES.ENCADRANT) {
    const encadrant = await encadrantRepository.findByUserId(requestingUser.id);
    if (encadrant && stage.encadrantId === encadrant.id) return;
    throw ApiError.forbidden('You can only access internships you supervise.');
  }

  if (requestingUser.role === ROLES.STAGIAIRE) {
    const stagiaire = await stagiaireRepository.findByUserId(requestingUser.id);
    if (stagiaire && stage.stagiaireId === stagiaire.id) return;
    throw ApiError.forbidden('You can only access your own internship.');
  }

  throw ApiError.forbidden('You do not have permission to access this internship.');
}

async function createStage(payload) {
  if (new Date(payload.startDate) >= new Date(payload.endDate)) {
    throw ApiError.badRequest('startDate must be before endDate.');
  }

  const stagiaire = await stagiaireRepository.findById(payload.stagiaireId);
  if (!stagiaire) throw ApiError.badRequest('The specified stagiaire does not exist.');

  if (payload.encadrantId) {
    const encadrant = await encadrantRepository.findById(payload.encadrantId);
    if (!encadrant) throw ApiError.badRequest('The specified encadrant does not exist.');
  }

  return stageRepository.create({
    title: payload.title,
    description: payload.description,
    company: payload.company,
    startDate: payload.startDate,
    endDate: payload.endDate,
    stagiaireId: payload.stagiaireId,
    encadrantId: payload.encadrantId || stagiaire.encadrantId || undefined,
  });
}

async function listStages(query, requestingUser) {
  const { page, limit, skip, take } = getPaginationParams(query);
  const filters = { search: query.search, status: query.status };

  if (requestingUser.role === ROLES.ENCADRANT) {
    const encadrant = await encadrantRepository.findByUserId(requestingUser.id);
    filters.encadrantId = encadrant ? encadrant.id : '__none__';
  } else if (requestingUser.role === ROLES.STAGIAIRE) {
    const stagiaire = await stagiaireRepository.findByUserId(requestingUser.id);
    filters.stagiaireId = stagiaire ? stagiaire.id : '__none__';
  } else {
    if (query.stagiaireId) filters.stagiaireId = query.stagiaireId;
    if (query.encadrantId) filters.encadrantId = query.encadrantId;
  }

  const [items, total] = await Promise.all([
    stageRepository.findAll(filters, { skip, take, sortBy: query.sortBy, sortOrder: query.sortOrder }),
    stageRepository.count(filters),
  ]);

  return { items, meta: buildPaginationMeta(total, page, limit) };
}

async function getStageById(id, requestingUser) {
  const stage = await stageRepository.findById(id);
  if (!stage) throw ApiError.notFound('Internship not found.');
  await assertCanAccess(stage, requestingUser);
  return stage;
}

async function updateStage(id, payload, requestingUser) {
  const stage = await stageRepository.findById(id);
  if (!stage) throw ApiError.notFound('Internship not found.');
  await assertCanAccess(stage, requestingUser);

  const nextStart = payload.startDate || stage.startDate;
  const nextEnd = payload.endDate || stage.endDate;
  if (new Date(nextStart) >= new Date(nextEnd)) {
    throw ApiError.badRequest('startDate must be before endDate.');
  }

  return stageRepository.update(id, {
    title: payload.title,
    description: payload.description,
    company: payload.company,
    startDate: payload.startDate,
    endDate: payload.endDate,
  });
}

async function updateStatus(id, status, requestingUser) {
  const stage = await stageRepository.findById(id);
  if (!stage) throw ApiError.notFound('Internship not found.');
  await assertCanAccess(stage, requestingUser);

  return stageRepository.updateStatus(id, status);
}

async function assignEncadrant(id, encadrantId) {
  const [stage, encadrant] = await Promise.all([
    stageRepository.findById(id),
    encadrantRepository.findById(encadrantId),
  ]);
  if (!stage) throw ApiError.notFound('Internship not found.');
  if (!encadrant) throw ApiError.notFound('Encadrant not found.');

  return stageRepository.assignEncadrant(id, encadrantId);
}

async function deleteStage(id) {
  const stage = await stageRepository.findById(id);
  if (!stage) throw ApiError.notFound('Internship not found.');
  await stageRepository.remove(id);
}

/**
 * Merges tasks (by dueDate) and milestones (by dueDate) into one
 * chronological timeline - backs the frontend's internship timeline
 * view. Items without a dueDate are excluded (nothing to place on a
 * timeline) rather than sorted to one end, which would be misleading.
 */
async function getTimeline(id, requestingUser) {
  const stage = await stageRepository.findById(id);
  if (!stage) throw ApiError.notFound('Internship not found.');
  await assertCanAccess(stage, requestingUser);

  const [tasks, milestones] = await Promise.all([
    taskRepository.findAll({ stageId: id }, { skip: 0, take: 1000 }),
    milestoneRepository.findAll({ stageId: id }, { skip: 0, take: 1000 }),
  ]);

  const timeline = [
    ...tasks
      .filter((t) => t.dueDate)
      .map((t) => ({
        type: 'TASK',
        id: t.id,
        title: t.title,
        date: t.dueDate,
        status: t.status,
      })),
    ...milestones.map((m) => ({
      type: 'MILESTONE',
      id: m.id,
      title: m.title,
      date: m.dueDate,
      completed: m.completed,
    })),
  ].sort((a, b) => new Date(a.date) - new Date(b.date));

  return timeline;
}

module.exports = {
  createStage,
  listStages,
  getStageById,
  updateStage,
  updateStatus,
  assignEncadrant,
  deleteStage,
  getTimeline,
};
