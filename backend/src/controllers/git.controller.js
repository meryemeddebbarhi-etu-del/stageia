/**
 * git.controller.js
 * ------------------------------------------------------------------
 * Thin HTTP layer for `/api/v1/git`.
 * ------------------------------------------------------------------
 */
const gitService = require('../services/git.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const HTTP_STATUS = require('../constants/httpStatus');

const getForStage = asyncHandler(async (req, res) => {
  const repo = await gitService.getRepository(req.params.stageId, req.user);
  new ApiResponse(HTTP_STATUS.OK, repo, 'Success').send(res);
});

const linkForStage = asyncHandler(async (req, res) => {
  const repo = await gitService.linkRepository(req.params.stageId, req.body, req.user);
  new ApiResponse(HTTP_STATUS.CREATED, repo, 'Repository linked successfully.').send(res);
});

const unlink = asyncHandler(async (req, res) => {
  await gitService.unlinkRepository(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, null, 'Repository unlinked successfully.').send(res);
});

const listCommits = asyncHandler(async (req, res) => {
  const { items, meta } = await gitService.listCommits(req.params.id, req.query, req.user);
  new ApiResponse(HTTP_STATUS.OK, items, 'Success', meta).send(res);
});

const sync = asyncHandler(async (req, res) => {
  const result = await gitService.syncCommits(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, result, 'Sync request processed.').send(res);
});

module.exports = { getForStage, linkForStage, unlink, listCommits, sync };
