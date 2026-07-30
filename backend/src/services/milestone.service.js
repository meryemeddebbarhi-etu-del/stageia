/**
 * milestone.service.js
 * ------------------------------------------------------------------
 * Business logic for milestones. Like tasks, every milestone belongs
 * to a Stage and inherits its authorization from that Stage's
 * encadrant/stagiaire. Milestones are supervisor-managed checkpoints:
 * a STAGIAIRE may view them but never create/edit/delete/complete
 * one themselves (enforced both at the route level and again here).
 * ------------------------------------------------------------------
 */
const milestoneRepository = require('../repositories/milestone.repository');
const stageRepository = require('../repositories/stage.repository');
const stagiaireRepository = require('../repositories/stagiaire.repository');
const encadrantRepository = require('../repositories/encadrant.repository');
const { getPaginationParams, buildPaginationMeta } = require('../utils/pagination.util');
const ApiError = require('../utils/ApiError');
const { ROLES } = require('../constants/roles');

async function assertCanAccess(stage, requestingUser) {
  if (requestingUser.role === ROLES.ADMIN) return;

  if (requestingUser.role === ROLES.ENCADRANT) {
    const encadrant = await encadrantRepository.findByUserId(requestingUser.id);
    if (encadrant && stage.encadrantId === encadrant.id) return;
    throw ApiError.forbidden('You can only access milestones for internships you supervise.');
  }

  if (requestingUser.role === ROLES.STAGIAIRE) {
    const stagiaire = await stagiaireRepository.findByUserId(requestingUser.id);
    if (stagiaire && stage.stagiaireId === stagiaire.id) return;
    throw ApiError.forbidden('You can only access milestones on your own internship.');
  }

  throw ApiError.forbidden('You do not have permission to access this milestone.');
}

function assertCanManage(requestingUser) {
  if (requestingUser.role === ROLES.STAGIAIRE) {
    throw ApiError.forbidden('Stagiaires cannot manage milestones.');
  }
}

async function createMilestone(payload, requestingUser) {
  const stage = await stageRepository.findById(payload.stageId);
  if (!stage) throw ApiError.badRequest('The specified internship does not exist.');
  await assertCanAccess(stage, requestingUser);
  assertCanManage(requestingUser);

  return milestoneRepository.create({
    title: payload.title,
    description: payload.description,
    dueDate: payload.dueDate,
    stageId: payload.stageId,
  });
}

async function listMilestones(query, requestingUser) {
  const { page, limit, skip, take } = getPaginationParams(query);
  const filters = { completed: query.completed };

  if (query.stageId) {
    filters.stageId = query.stageId;
  } else if (requestingUser.role === ROLES.STAGIAIRE) {
    const stagiaire = await stagiaireRepository.findByUserId(requestingUser.id);
    filters.stageId = stagiaire ? await stageRepository.findIdsByStagiaireId(stagiaire.id) : ['__none__'];
  } else if (requestingUser.role === ROLES.ENCADRANT) {
    const encadrant = await encadrantRepository.findByUserId(requestingUser.id);
    if (!encadrant) {
      filters.stageId = ['__none__'];
    } else {
      const stages = await stageRepository.findAll({ encadrantId: encadrant.id }, { skip: 0, take: 1000 });
      filters.stageId = stages.map((s) => s.id);
    }
  }

  const [items, total] = await Promise.all([
    milestoneRepository.findAll(filters, { skip, take }),
    milestoneRepository.count(filters),
  ]);

  return { items, meta: buildPaginationMeta(total, page, limit) };
}

async function getMilestoneById(id, requestingUser) {
  const milestone = await milestoneRepository.findById(id);
  if (!milestone) throw ApiError.notFound('Milestone not found.');
  await assertCanAccess(milestone.stage, requestingUser);
  return milestone;
}

async function updateMilestone(id, payload, requestingUser) {
  const milestone = await milestoneRepository.findById(id);
  if (!milestone) throw ApiError.notFound('Milestone not found.');
  await assertCanAccess(milestone.stage, requestingUser);
  assertCanManage(requestingUser);

  const data = {
    title: payload.title,
    description: payload.description,
    dueDate: payload.dueDate,
  };

  if (typeof payload.completed === 'boolean') {
    data.completed = payload.completed;
    data.completedAt = payload.completed ? new Date() : null;
  }

  return milestoneRepository.update(id, data);
}

async function deleteMilestone(id, requestingUser) {
  const milestone = await milestoneRepository.findById(id);
  if (!milestone) throw ApiError.notFound('Milestone not found.');
  await assertCanAccess(milestone.stage, requestingUser);
  assertCanManage(requestingUser);

  await milestoneRepository.remove(id);
}

module.exports = { createMilestone, listMilestones, getMilestoneById, updateMilestone, deleteMilestone };
