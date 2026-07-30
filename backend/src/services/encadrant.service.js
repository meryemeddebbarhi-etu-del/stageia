/**
 * encadrant.service.js
 * ------------------------------------------------------------------
 * Business logic for encadrant profiles: creation (User + Encadrant
 * in one transaction), profile updates, viewing assigned stagiaires,
 * and bulk-assigning stagiaires to an encadrant.
 * ------------------------------------------------------------------
 */
const { transaction } = require('../config/database');
const userRepository = require('../repositories/user.repository');
const encadrantRepository = require('../repositories/encadrant.repository');
const stagiaireRepository = require('../repositories/stagiaire.repository');
const { hashPassword } = require('../utils/password.util');
const { getPaginationParams, buildPaginationMeta } = require('../utils/pagination.util');
const ApiError = require('../utils/ApiError');
const { ROLES } = require('../constants/roles');

async function createEncadrant(payload) {
  const emailTaken = await userRepository.existsByEmail(payload.email);
  if (emailTaken) throw ApiError.conflict('An account with this email already exists.');

  const hashedPassword = await hashPassword(payload.password);

  return transaction(async (tx) => {
    const user = await userRepository.create(
      {
        email: payload.email,
        password: hashedPassword,
        firstName: payload.firstName,
        lastName: payload.lastName,
        role: ROLES.ENCADRANT,
      },
      tx
    );

    return encadrantRepository.create(
      {
        userId: user.id,
        department: payload.department,
        specialty: payload.specialty,
        phone: payload.phone,
      },
      tx
    );
  });
}

async function listEncadrants(query) {
  const { page, limit, skip, take } = getPaginationParams(query);
  const filters = { search: query.search };

  const [items, total] = await Promise.all([
    encadrantRepository.findAll(filters, { skip, take, sortBy: query.sortBy, sortOrder: query.sortOrder }),
    encadrantRepository.count(filters),
  ]);

  return { items, meta: buildPaginationMeta(total, page, limit) };
}

/**
 * ADMIN: any encadrant. ENCADRANT: only their own profile.
 */
function assertCanAccess(encadrant, requestingUser) {
  if (requestingUser.role === ROLES.ADMIN) return;
  if (requestingUser.role === ROLES.ENCADRANT && encadrant.userId === requestingUser.id) return;
  throw ApiError.forbidden('You do not have permission to access this profile.');
}

async function getEncadrantById(id, requestingUser, { withStagiaires = false } = {}) {
  const encadrant = await encadrantRepository.findById(id, { withStagiaires });
  if (!encadrant) throw ApiError.notFound('Encadrant not found.');
  assertCanAccess(encadrant, requestingUser);
  return encadrant;
}

async function updateEncadrant(id, payload, requestingUser) {
  const encadrant = await encadrantRepository.findById(id);
  if (!encadrant) throw ApiError.notFound('Encadrant not found.');
  assertCanAccess(encadrant, requestingUser);

  return encadrantRepository.update(id, {
    department: payload.department,
    specialty: payload.specialty,
    phone: payload.phone,
  });
}

/**
 * Returns the paginated list of stagiaires assigned to one
 * encadrant - backs `GET /encadrants/:id/stagiaires`.
 */
async function getAssignedStagiaires(id, query, requestingUser) {
  const encadrant = await encadrantRepository.findById(id);
  if (!encadrant) throw ApiError.notFound('Encadrant not found.');
  assertCanAccess(encadrant, requestingUser);

  const { page, limit, skip, take } = getPaginationParams(query);
  const filters = { encadrantId: id, search: query.search };

  const [items, total] = await Promise.all([
    stagiaireRepository.findAll(filters, { skip, take }),
    stagiaireRepository.count(filters),
  ]);

  return { items, meta: buildPaginationMeta(total, page, limit) };
}

/**
 * Bulk-assigns a list of stagiaires to an encadrant. ADMIN-only
 * (enforced at the route level).
 */
async function assignStagiaires(id, stagiaireIds) {
  const encadrant = await encadrantRepository.findById(id);
  if (!encadrant) throw ApiError.notFound('Encadrant not found.');

  const result = await stagiaireRepository.assignEncadrantToMany(stagiaireIds, id);
  return { assignedCount: result.count };
}

module.exports = {
  createEncadrant,
  listEncadrants,
  getEncadrantById,
  updateEncadrant,
  getAssignedStagiaires,
  assignStagiaires,
};
