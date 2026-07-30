/**
 * user.service.js
 * ------------------------------------------------------------------
 * Business logic for the ADMIN "raw" user management endpoints
 * (`/api/v1/users`). This is the generic account layer: creating an
 * ADMIN account, deactivating any account, editing identity fields.
 *
 * Note: creating a STAGIAIRE or ENCADRANT account is better done
 * through their dedicated endpoints (`/stagiaires`, `/encadrants`),
 * which create the `User` row AND its business profile together in
 * one transaction. `POST /users` still accepts any role for
 * flexibility (e.g. provisioning another ADMIN), but a STAGIAIRE/
 * ENCADRANT created this way will have no profile until one is
 * attached - the frontend's admin UI is expected to steer users
 * toward the dedicated forms for those two roles.
 * ------------------------------------------------------------------
 */
const userRepository = require('../repositories/user.repository');
const { hashPassword } = require('../utils/password.util');
const { getPaginationParams, buildPaginationMeta } = require('../utils/pagination.util');
const ApiError = require('../utils/ApiError');
const { ROLES } = require('../constants/roles');

async function listUsers(query) {
  const { page, limit, skip, take } = getPaginationParams(query);
  const filters = { role: query.role, search: query.search };

  const [items, total] = await Promise.all([
    userRepository.findAll(filters, { skip, take, sortBy: query.sortBy, sortOrder: query.sortOrder }),
    userRepository.count(filters),
  ]);

  return { items, meta: buildPaginationMeta(total, page, limit) };
}

async function getUserById(id) {
  const user = await userRepository.findById(id);
  if (!user) throw ApiError.notFound('User not found.');
  return user;
}

async function createUser(payload) {
  const alreadyExists = await userRepository.existsByEmail(payload.email);
  if (alreadyExists) throw ApiError.conflict('An account with this email already exists.');

  const hashedPassword = await hashPassword(payload.password);

  return userRepository.create({
    email: payload.email,
    password: hashedPassword,
    firstName: payload.firstName,
    lastName: payload.lastName,
    role: payload.role || ROLES.STAGIAIRE,
  });
}

async function updateUser(id, payload) {
  const user = await getUserById(id); // throws 404 if missing

  if (payload.email && payload.email !== user.email) {
    const alreadyExists = await userRepository.existsByEmail(payload.email);
    if (alreadyExists) throw ApiError.conflict('An account with this email already exists.');
  }

  // Demoting/deactivating the last active admin would lock the
  // platform out of its own administration - guard against it here,
  // the same rule used by softDeleteUser below.
  if (user.role === ROLES.ADMIN && (payload.role && payload.role !== ROLES.ADMIN)) {
    const remainingAdmins = await userRepository.countActiveAdmins(id);
    if (remainingAdmins === 0) {
      throw ApiError.conflict('Cannot change the role of the last remaining administrator.');
    }
  }

  return userRepository.update(id, {
    email: payload.email,
    firstName: payload.firstName,
    lastName: payload.lastName,
    role: payload.role,
    isActive: payload.isActive,
  });
}

/**
 * Soft-deletes a user. Refuses to:
 *  - let an admin delete their own account (avoids accidental lockout)
 *  - delete the last remaining active admin (avoids total lockout)
 */
async function softDeleteUser(id, requestingUserId) {
  const user = await getUserById(id);

  if (id === requestingUserId) {
    throw ApiError.badRequest('You cannot delete your own account.');
  }

  if (user.role === ROLES.ADMIN) {
    const remainingAdmins = await userRepository.countActiveAdmins(id);
    if (remainingAdmins === 0) {
      throw ApiError.conflict('Cannot delete the last remaining administrator.');
    }
  }

  return userRepository.softDelete(id);
}

module.exports = { listUsers, getUserById, createUser, updateUser, softDeleteUser };
