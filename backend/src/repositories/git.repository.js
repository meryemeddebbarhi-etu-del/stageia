/**
 * git.repository.js
 * ------------------------------------------------------------------
 * Data-access layer for `GitRepository` and `GitCommit`. The only
 * file allowed to call `prisma.gitRepository.*` / `prisma.gitCommit.*`.
 * ------------------------------------------------------------------
 */
const { prisma } = require('../config/database');

function findByStageId(stageId) {
  return prisma.gitRepository.findFirst({
    where: { stageId },
    include: { _count: { select: { commits: true } } },
  });
}

function findById(id) {
  return prisma.gitRepository.findUnique({ where: { id } });
}

/**
 * @param {{ stageId, owner, name, fullName, url, defaultBranch? }} data
 */
function create(data) {
  return prisma.gitRepository.create({ data });
}

function remove(id) {
  return prisma.gitRepository.delete({ where: { id } });
}

function touchLastSyncedAt(id) {
  return prisma.gitRepository.update({ where: { id }, data: { lastSyncedAt: new Date() } });
}

function findCommits(repositoryId, { skip, take }) {
  return prisma.gitCommit.findMany({
    where: { repositoryId },
    orderBy: { committedAt: 'desc' },
    skip,
    take,
  });
}

function countCommits(repositoryId) {
  return prisma.gitCommit.count({ where: { repositoryId } });
}

/**
 * Bulk-inserts commits fetched from the GitHub API, skipping any
 * `(repositoryId, sha)` pair already stored - what makes the future
 * real sync idempotent and safe to re-run on a schedule.
 */
function insertCommits(repositoryId, commits) {
  return prisma.gitCommit.createMany({
    data: commits.map((c) => ({ ...c, repositoryId })),
    skipDuplicates: true,
  });
}

module.exports = {
  findByStageId,
  findById,
  create,
  remove,
  touchLastSyncedAt,
  findCommits,
  countCommits,
  insertCommits,
};
