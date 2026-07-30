/**
 * stageAccess.util.js
 * ------------------------------------------------------------------
 * Centralizes the "who may access this internship's data" rule that
 * meeting.service.js, report.service.js (and stage/task/milestone
 * services) all need: ADMIN unrestricted, the internship's assigned
 * ENCADRANT, or the owning STAGIAIRE. Previously duplicated per
 * service (see stage.service.js `assertCanAccess`, task.service.js,
 * milestone.service.js) - factored out here so the rule is defined
 * exactly once.
 * ------------------------------------------------------------------
 */
const stagiaireRepository = require('../repositories/stagiaire.repository');
const encadrantRepository = require('../repositories/encadrant.repository');
const ApiError = require('./ApiError');
const { ROLES } = require('../constants/roles');

/**
 * @param {{ stagiaireId: string, encadrantId: string|null }} stage
 * @param {{ id: string, role: string }} requestingUser
 * @param {string} [resourceLabel] - used in the forbidden message, e.g. "meetings"
 */
async function assertCanAccessStage(stage, requestingUser, resourceLabel = 'this resource') {
  if (requestingUser.role === ROLES.ADMIN) return;

  if (requestingUser.role === ROLES.ENCADRANT) {
    const encadrant = await encadrantRepository.findByUserId(requestingUser.id);
    if (encadrant && stage.encadrantId === encadrant.id) return;
    throw ApiError.forbidden(`You can only access ${resourceLabel} for internships you supervise.`);
  }

  if (requestingUser.role === ROLES.STAGIAIRE) {
    const stagiaire = await stagiaireRepository.findByUserId(requestingUser.id);
    if (stagiaire && stage.stagiaireId === stagiaire.id) return;
    throw ApiError.forbidden(`You can only access ${resourceLabel} on your own internship.`);
  }

  throw ApiError.forbidden(`You do not have permission to access ${resourceLabel}.`);
}

module.exports = { assertCanAccessStage };
