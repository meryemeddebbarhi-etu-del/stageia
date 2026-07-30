/**
 * stagiaire.service.js
 * ------------------------------------------------------------------
 * Business logic for stagiaire profiles: creation (User + Stagiaire
 * in one transaction), cohort/encadrant assignment, profile updates,
 * and the ownership rules that decide who may view/edit a given
 * stagiaire (see `assertCanAccess` / `assertCanEdit`).
 * ------------------------------------------------------------------
 */
const { transaction } = require('../config/database');
const userRepository = require('../repositories/user.repository');
const stagiaireRepository = require('../repositories/stagiaire.repository');
const cohorteRepository = require('../repositories/cohorte.repository');
const encadrantRepository = require('../repositories/encadrant.repository');
const { hashPassword } = require('../utils/password.util');
const { getPaginationParams, buildPaginationMeta } = require('../utils/pagination.util');
const ApiError = require('../utils/ApiError');
const { ROLES } = require('../constants/roles');

/**
 * Creates the User (role=STAGIAIRE) and the Stagiaire profile
 * together, atomically. If the CIN or an invalid cohorte/encadrant
 * reference makes the second insert fail, the User insert is rolled
 * back too - the platform never ends up with an orphaned login that
 * has no profile.
 */
async function createStagiaire(payload) {
  const [emailTaken, cinTaken] = await Promise.all([
    userRepository.existsByEmail(payload.email),
    stagiaireRepository.existsByCin(payload.cin),
  ]);
  if (emailTaken) throw ApiError.conflict('An account with this email already exists.');
  if (cinTaken) throw ApiError.conflict('A stagiaire with this CIN already exists.');

  if (payload.cohorteId) {
    const cohorte = await cohorteRepository.findById(payload.cohorteId);
    if (!cohorte) throw ApiError.badRequest('The specified cohorte does not exist.');
  }
  if (payload.encadrantId) {
    const encadrant = await encadrantRepository.findById(payload.encadrantId);
    if (!encadrant) throw ApiError.badRequest('The specified encadrant does not exist.');
  }

  const hashedPassword = await hashPassword(payload.password);

  return transaction(async (tx) => {
    const user = await userRepository.create(
      {
        email: payload.email,
        password: hashedPassword,
        firstName: payload.firstName,
        lastName: payload.lastName,
        role: ROLES.STAGIAIRE,
      },
      tx
    );

    return stagiaireRepository.create(
      {
        userId: user.id,
        cin: payload.cin,
        phone: payload.phone,
        school: payload.school,
        fieldOfStudy: payload.fieldOfStudy,
        cohorteId: payload.cohorteId,
        encadrantId: payload.encadrantId,
      },
      tx
    );
  });
}

/**
 * ENCADRANT users only ever see the stagiaires assigned to them -
 * this resolves their Encadrant profile id and forces it into the
 * filters, regardless of what the client requested.
 */
async function listStagiaires(query, requestingUser) {
  const { page, limit, skip, take } = getPaginationParams(query);
  const filters = { search: query.search, cohorteId: query.cohorteId };

  if (requestingUser.role === ROLES.ENCADRANT) {
    const encadrant = await encadrantRepository.findByUserId(requestingUser.id);
    filters.encadrantId = encadrant ? encadrant.id : '__none__'; // no profile -> empty result set
  } else if (query.encadrantId) {
    filters.encadrantId = query.encadrantId;
  }

  const [items, total] = await Promise.all([
    stagiaireRepository.findAll(filters, { skip, take, sortBy: query.sortBy, sortOrder: query.sortOrder }),
    stagiaireRepository.count(filters),
  ]);

  return { items, meta: buildPaginationMeta(total, page, limit) };
}

async function getStagiaireById(id, requestingUser) {
  const stagiaire = await stagiaireRepository.findById(id);
  if (!stagiaire) throw ApiError.notFound('Stagiaire not found.');
  await assertCanAccess(stagiaire, requestingUser);
  return stagiaire;
}

/**
 * ADMIN: unrestricted. ENCADRANT: only stagiaires assigned to them.
 * STAGIAIRE: only their own profile.
 */
async function assertCanAccess(stagiaire, requestingUser) {
  if (requestingUser.role === ROLES.ADMIN) return;

  if (requestingUser.role === ROLES.ENCADRANT) {
    const encadrant = await encadrantRepository.findByUserId(requestingUser.id);
    if (encadrant && stagiaire.encadrantId === encadrant.id) return;
    throw ApiError.forbidden('You can only access stagiaires assigned to you.');
  }

  if (requestingUser.role === ROLES.STAGIAIRE && stagiaire.userId === requestingUser.id) {
    return;
  }

  throw ApiError.forbidden('You do not have permission to access this profile.');
}

/**
 * Updates a stagiaire's profile. ADMIN may change every field
 * (including reassigning cohorte/encadrant). A STAGIAIRE editing
 * their own profile may only touch personal-info fields - cohorte/
 * encadrant/cin assignment always goes through the dedicated admin
 * endpoints, so any of those fields sent by a non-admin are silently
 * dropped rather than rejected (keeps the frontend form simple).
 */
async function updateStagiaire(id, payload, requestingUser) {
  const stagiaire = await stagiaireRepository.findById(id);
  if (!stagiaire) throw ApiError.notFound('Stagiaire not found.');
  await assertCanAccess(stagiaire, requestingUser);

  const isAdmin = requestingUser.role === ROLES.ADMIN;

  const data = {
    phone: payload.phone,
    school: payload.school,
    fieldOfStudy: payload.fieldOfStudy,
    ...(isAdmin ? { cin: payload.cin } : {}),
  };

  return stagiaireRepository.update(id, data);
}

async function assignCohorte(id, cohorteId) {
  const [stagiaire, cohorte] = await Promise.all([
    stagiaireRepository.findById(id),
    cohorteRepository.findById(cohorteId),
  ]);
  if (!stagiaire) throw ApiError.notFound('Stagiaire not found.');
  if (!cohorte) throw ApiError.notFound('Cohorte not found.');

  return stagiaireRepository.assignCohorte(id, cohorteId);
}

async function assignEncadrant(id, encadrantId) {
  const [stagiaire, encadrant] = await Promise.all([
    stagiaireRepository.findById(id),
    encadrantRepository.findById(encadrantId),
  ]);
  if (!stagiaire) throw ApiError.notFound('Stagiaire not found.');
  if (!encadrant) throw ApiError.notFound('Encadrant not found.');

  return stagiaireRepository.assignEncadrant(id, encadrantId);
}

module.exports = {
  createStagiaire,
  listStagiaires,
  getStagiaireById,
  updateStagiaire,
  assignCohorte,
  assignEncadrant,
};
