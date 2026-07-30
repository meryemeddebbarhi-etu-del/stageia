/**
 * git.service.js
 * ------------------------------------------------------------------
 * Business logic for the GitHub integration. This module is
 * intentionally an ARCHITECTURE-ONLY implementation for now:
 * linking a repository and listing stored commits are fully
 * functional, but actually calling the GitHub API to fetch commits
 * (`syncCommits` below) is a documented placeholder - the schema,
 * repository, service, and route are all ready so wiring in the
 * real GitHub REST/GraphQL API later is a one-function change, not
 * a redesign.
 * ------------------------------------------------------------------
 */
const gitRepository = require('../repositories/git.repository');
const stageRepository = require('../repositories/stage.repository');
const { assertCanAccessStage } = require('../utils/stageAccess.util');
const { getPaginationParams, buildPaginationMeta } = require('../utils/pagination.util');
const ApiError = require('../utils/ApiError');

function parseOwnerAndName(url) {
  // Accepts "https://github.com/owner/repo" (with or without ".git").
  const match = url.match(/github\.com[/:]([^/]+)\/([^/.]+)(\.git)?\/?$/i);
  if (!match) throw ApiError.badRequest('url must be a valid GitHub repository URL (https://github.com/owner/repo).');
  return { owner: match[1], name: match[2] };
}

async function linkRepository(stageId, payload, requestingUser) {
  const stage = await stageRepository.findById(stageId);
  if (!stage) throw ApiError.notFound('Internship not found.');
  await assertCanAccessStage(stage, requestingUser, 'the Git repository');

  const existing = await gitRepository.findByStageId(stageId);
  if (existing) throw ApiError.conflict('This internship already has a linked Git repository.');

  const { owner, name } = parseOwnerAndName(payload.url);

  return gitRepository.create({
    stageId,
    owner,
    name,
    fullName: `${owner}/${name}`,
    url: payload.url,
    defaultBranch: payload.defaultBranch || 'main',
  });
}

async function getRepository(stageId, requestingUser) {
  const stage = await stageRepository.findById(stageId);
  if (!stage) throw ApiError.notFound('Internship not found.');
  await assertCanAccessStage(stage, requestingUser, 'the Git repository');

  const repo = await gitRepository.findByStageId(stageId);
  if (!repo) throw ApiError.notFound('No Git repository is linked to this internship yet.');
  return repo;
}

async function unlinkRepository(id, requestingUser) {
  const repo = await gitRepository.findById(id);
  if (!repo) throw ApiError.notFound('Git repository not found.');

  const stage = await stageRepository.findById(repo.stageId);
  await assertCanAccessStage(stage, requestingUser, 'the Git repository');

  await gitRepository.remove(id);
}

async function listCommits(repositoryId, query, requestingUser) {
  const repo = await gitRepository.findById(repositoryId);
  if (!repo) throw ApiError.notFound('Git repository not found.');

  const stage = await stageRepository.findById(repo.stageId);
  await assertCanAccessStage(stage, requestingUser, 'commits');

  const { page, limit, skip, take } = getPaginationParams(query);
  const [items, total] = await Promise.all([
    gitRepository.findCommits(repositoryId, { skip, take }),
    gitRepository.countCommits(repositoryId),
  ]);

  return { items, meta: buildPaginationMeta(total, page, limit) };
}

/**
 * PLACEHOLDER for future GitHub API synchronization.
 *
 * Intended real implementation (not yet built):
 *   1. Look up a GitHub personal access token / GitHub App
 *      installation token for this repository/organization.
 *   2. Call `GET /repos/{owner}/{repo}/commits` (paginated) via
 *      Octokit or a plain fetch, using `repo.lastSyncedAt` (or the
 *      latest known commit date) as the `since` filter so re-syncs
 *      are incremental, not full re-fetches.
 *   3. Map the GitHub API response to `{ sha, message, authorName,
 *      authorEmail, committedAt, url }` and pass it to
 *      `gitRepository.insertCommits()` (already idempotent via
 *      `skipDuplicates`).
 *   4. Call `gitRepository.touchLastSyncedAt()`.
 *
 * For now this returns a clear "not implemented" result instead of
 * silently doing nothing or crashing, so the frontend can show a
 * meaningful "Sync coming soon" state.
 */
async function syncCommits(repositoryId, requestingUser) {
  const repo = await gitRepository.findById(repositoryId);
  if (!repo) throw ApiError.notFound('Git repository not found.');

  const stage = await stageRepository.findById(repo.stageId);
  await assertCanAccessStage(stage, requestingUser, 'the Git repository');

  return {
    synced: false,
    syncedCount: 0,
    message: 'GitHub API synchronization is not implemented yet. This endpoint is a stable placeholder for a future release.',
  };
}

module.exports = { linkRepository, getRepository, unlinkRepository, listCommits, syncCommits };
