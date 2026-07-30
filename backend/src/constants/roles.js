/**
 * roles.js
 * ------------------------------------------------------------------
 * The three roles supported by StageIA, matching exactly the roles
 * used on the login screen and throughout the React frontend
 * (`ProtectedRoute`, `AuthContext`): Stagiaire / Encadrant / Admin.
 *
 * These values will be reused as the Prisma `Role` enum in Module 2,
 * and by the `authorize()` middleware in Module 3 to guard routes
 * by role (e.g. only STAGIAIRE can submit a report, only ENCADRANT
 * can evaluate, only ADMIN can manage cohortes).
 * ------------------------------------------------------------------
 */
const ROLES = Object.freeze({
  STAGIAIRE: 'STAGIAIRE',
  ENCADRANT: 'ENCADRANT',
  ADMIN: 'ADMIN',
});

const ALL_ROLES = Object.freeze(Object.values(ROLES));

module.exports = { ROLES, ALL_ROLES };
