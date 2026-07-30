/**
 * statistics.service.js
 * ------------------------------------------------------------------
 * Aggregates counts for the admin dashboard. Deliberately reuses the
 * `count()` function already exposed by each repository instead of
 * writing new raw queries - keeps this service a thin aggregator,
 * not a second place where "what counts as a stagiaire" is defined.
 *
 * `activeInternships` is a placeholder (0) until the `Stage` model
 * (internship management module) exists - it is wired up to a real
 * count as soon as that module lands, without changing this
 * function's signature or the response shape the frontend consumes.
 * ------------------------------------------------------------------
 */
const userRepository = require('../repositories/user.repository');
const stagiaireRepository = require('../repositories/stagiaire.repository');
const encadrantRepository = require('../repositories/encadrant.repository');
const cohorteRepository = require('../repositories/cohorte.repository');

async function getDashboardStatistics() {
  const [totalUsers, totalStagiaires, totalEncadrants, totalCohortes, recentRegistrations] =
    await Promise.all([
      userRepository.count({}),
      stagiaireRepository.count({}),
      encadrantRepository.count({}),
      cohorteRepository.count({}),
      userRepository.countRecentRegistrations(7),
    ]);

  return {
    totalUsers,
    totalStagiaires,
    totalEncadrants,
    totalCohortes,
    activeInternships: 0, // TODO: wire to Stage model once the internship management module exists
    recentRegistrations: {
      windowDays: 7,
      count: recentRegistrations,
    },
  };
}

module.exports = { getDashboardStatistics };
