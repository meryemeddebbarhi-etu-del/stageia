/**
 * task.service.js
 * ------------------------------------------------------------------
 * Business logic for tasks. Every task belongs to exactly one Stage
 * (internship), so authorization is resolved through that Stage's
 * encadrant/stagiaire - there is no separate ownership model for
 * tasks themselves.
 *
 * Every field-changing update also appends a `TaskHistory` row
 * (status/priority/progress/dueDate changes) - this is what backs
 * "Task history" in the requirements, and it happens automatically
 * inside `updateTask` so no caller can forget to log a change.
 * ------------------------------------------------------------------
 */
const taskRepository = require('../repositories/task.repository');
const stageRepository = require('../repositories/stage.repository');
const stagiaireRepository = require('../repositories/stagiaire.repository');
const encadrantRepository = require('../repositories/encadrant.repository');
const { getPaginationParams, buildPaginationMeta } = require('../utils/pagination.util');
const ApiError = require('../utils/ApiError');
const { ROLES } = require('../constants/roles');

const TRACKED_FIELDS = ['title', 'description', 'status', 'priority', 'dueDate', 'progress'];

/**
 * ADMIN: unrestricted. ENCADRANT: only tasks under internships they
 * supervise. STAGIAIRE: only tasks under their own internship(s) -
 * and, per `assertCanEdit` below, with fewer editable fields.
 */
async function assertCanAccess(stage, requestingUser) {
  if (requestingUser.role === ROLES.ADMIN) return;

  if (requestingUser.role === ROLES.ENCADRANT) {
    const encadrant = await encadrantRepository.findByUserId(requestingUser.id);
    if (encadrant && stage.encadrantId === encadrant.id) return;
    throw ApiError.forbidden('You can only access tasks for internships you supervise.');
  }

  if (requestingUser.role === ROLES.STAGIAIRE) {
    const stagiaire = await stagiaireRepository.findByUserId(requestingUser.id);
    if (stagiaire && stage.stagiaireId === stagiaire.id) return;
    throw ApiError.forbidden('You can only access tasks on your own internship.');
  }

  throw ApiError.forbidden('You do not have permission to access this task.');
}

async function createTask(payload, requestingUser) {
  const stage = await stageRepository.findById(payload.stageId);
  if (!stage) throw ApiError.badRequest('The specified internship does not exist.');
  await assertCanAccess(stage, requestingUser);

  if (requestingUser.role === ROLES.STAGIAIRE) {
    throw ApiError.forbidden('Stagiaires cannot create tasks.');
  }

  const task = await taskRepository.create({
    title: payload.title,
    description: payload.description,
    status: payload.status,
    priority: payload.priority,
    dueDate: payload.dueDate,
    stageId: payload.stageId,
  });

  await taskRepository.addHistoryEntry({
    taskId: task.id,
    changedField: 'created',
    oldValue: null,
    newValue: task.status,
    changedById: requestingUser.id,
  });

  return task;
}

async function listTasks(query, requestingUser) {
  const { page, limit, skip, take } = getPaginationParams(query);
  const filters = { status: query.status, priority: query.priority, search: query.search };

  if (query.stageId) {
    filters.stageId = query.stageId;
  } else if (requestingUser.role === ROLES.STAGIAIRE) {
    const stagiaire = await stagiaireRepository.findByUserId(requestingUser.id);
    filters.stageId = stagiaire ? await stageRepository.findIdsByStagiaireId(stagiaire.id) : ['__none__'];
  } else if (requestingUser.role === ROLES.ENCADRANT) {
    // ENCADRANT without a stageId filter: restrict to internships they supervise.
    const encadrant = await encadrantRepository.findByUserId(requestingUser.id);
    if (!encadrant) {
      filters.stageId = ['__none__'];
    } else {
      const stages = await stageRepository.findAll({ encadrantId: encadrant.id }, { skip: 0, take: 1000 });
      filters.stageId = stages.map((s) => s.id);
    }
  }

  const [items, total] = await Promise.all([
    taskRepository.findAll(filters, { skip, take, sortBy: query.sortBy, sortOrder: query.sortOrder }),
    taskRepository.count(filters),
  ]);

  return { items, meta: buildPaginationMeta(total, page, limit) };
}

async function getTaskById(id, requestingUser) {
  const task = await taskRepository.findById(id);
  if (!task) throw ApiError.notFound('Task not found.');
  await assertCanAccess(task.stage, requestingUser);
  return task;
}

/**
 * ADMIN / assigned ENCADRANT may edit every field. A STAGIAIRE may
 * only move their own task's `status` and `progress` (day-to-day
 * progress tracking) - title/description/priority/dueDate stay
 * under supervisor control.
 */
async function updateTask(id, payload, requestingUser) {
  const task = await taskRepository.findByIdWithStage(id);
  if (!task) throw ApiError.notFound('Task not found.');
  await assertCanAccess(task.stage, requestingUser);

  const isStagiaire = requestingUser.role === ROLES.STAGIAIRE;
  const allowedFields = isStagiaire ? ['status', 'progress'] : TRACKED_FIELDS;

  const data = {};
  for (const field of allowedFields) {
    if (payload[field] !== undefined) data[field] = payload[field];
  }

  if (data.progress !== undefined && (data.progress < 0 || data.progress > 100)) {
    throw ApiError.badRequest('progress must be between 0 and 100.');
  }

  const updated = await taskRepository.update(id, data);

  await Promise.all(
    Object.keys(data)
      .filter((field) => String(task[field]) !== String(data[field]))
      .map((field) =>
        taskRepository.addHistoryEntry({
          taskId: id,
          changedField: field,
          oldValue: task[field],
          newValue: data[field],
          changedById: requestingUser.id,
        })
      )
  );

  return updated;
}

async function deleteTask(id, requestingUser) {
  const task = await taskRepository.findByIdWithStage(id);
  if (!task) throw ApiError.notFound('Task not found.');
  await assertCanAccess(task.stage, requestingUser);

  if (requestingUser.role === ROLES.STAGIAIRE) {
    throw ApiError.forbidden('Stagiaires cannot delete tasks.');
  }

  await taskRepository.remove(id);
}

module.exports = { createTask, listTasks, getTaskById, updateTask, deleteTask };
