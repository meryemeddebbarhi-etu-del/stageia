/**
 * cohorte.service.js
 * ------------------------------------------------------------------
 * Business logic for cohorts (promotions). Simpler than
 * stagiaire/encadrant services since a Cohorte has no linked User -
 * but it still owns two important rules:
 *   - a cohort's name must be unique
 *   - a cohort cannot be deleted while it still has stagiaires
 *     assigned to it (would silently orphan their `cohorteId`)
 * ------------------------------------------------------------------
 */
const cohorteRepository = require('../repositories/cohorte.repository');
const { getPaginationParams, buildPaginationMeta } = require('../utils/pagination.util');
const ApiError = require('../utils/ApiError');

async function createCohorte(payload) {
  if (new Date(payload.startDate) >= new Date(payload.endDate)) {
    throw ApiError.badRequest('startDate must be before endDate.');
  }

  const nameTaken = await cohorteRepository.existsByName(payload.name);
  if (nameTaken) throw ApiError.conflict('A cohorte with this name already exists.');

  return cohorteRepository.create({
    name: payload.name,
    description: payload.description,
    startDate: payload.startDate,
    endDate: payload.endDate,
  });
}

async function listCohortes(query) {
  const { page, limit, skip, take } = getPaginationParams(query);
  const filters = { search: query.search };

  const [items, total] = await Promise.all([
    cohorteRepository.findAll(filters, { skip, take, sortBy: query.sortBy, sortOrder: query.sortOrder }),
    cohorteRepository.count(filters),
  ]);

  return { items, meta: buildPaginationMeta(total, page, limit) };
}

async function getCohorteById(id) {
  const cohorte = await cohorteRepository.findByIdWithStagiaireCount(id);
  if (!cohorte) throw ApiError.notFound('Cohorte not found.');
  return cohorte;
}

async function updateCohorte(id, payload) {
  const cohorte = await cohorteRepository.findById(id);
  if (!cohorte) throw ApiError.notFound('Cohorte not found.');

  const nextStart = payload.startDate || cohorte.startDate;
  const nextEnd = payload.endDate || cohorte.endDate;
  if (new Date(nextStart) >= new Date(nextEnd)) {
    throw ApiError.badRequest('startDate must be before endDate.');
  }

  if (payload.name && payload.name !== cohorte.name) {
    const nameTaken = await cohorteRepository.existsByName(payload.name);
    if (nameTaken) throw ApiError.conflict('A cohorte with this name already exists.');
  }

  return cohorteRepository.update(id, {
    name: payload.name,
    description: payload.description,
    startDate: payload.startDate,
    endDate: payload.endDate,
  });
}

async function deleteCohorte(id) {
  const cohorte = await cohorteRepository.findById(id);
  if (!cohorte) throw ApiError.notFound('Cohorte not found.');

  const stagiaireCount = await cohorteRepository.countStagiaires(id);
  if (stagiaireCount > 0) {
    throw ApiError.conflict(
      `Cannot delete this cohorte: ${stagiaireCount} stagiaire(s) are still assigned to it. Reassign or remove them first.`
    );
  }

  await cohorteRepository.remove(id);
}

async function listCohorteStagiaires(id, query) {
  const cohorte = await cohorteRepository.findById(id);
  if (!cohorte) throw ApiError.notFound('Cohorte not found.');

  const { page, limit, skip, take } = getPaginationParams(query);

  const [items, total] = await Promise.all([
    cohorteRepository.findStagiaires(id, { skip, take }),
    cohorteRepository.countStagiaires(id),
  ]);

  return { items, meta: buildPaginationMeta(total, page, limit) };
}

module.exports = {
  createCohorte,
  listCohortes,
  getCohorteById,
  updateCohorte,
  deleteCohorte,
  listCohorteStagiaires,
};
