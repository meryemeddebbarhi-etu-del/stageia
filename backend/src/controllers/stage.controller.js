/**
 * stage.controller.js
 * ------------------------------------------------------------------
 * Thin HTTP layer for `/api/v1/stages`.
 * ------------------------------------------------------------------
 */
const stageService = require('../services/stage.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const HTTP_STATUS = require('../constants/httpStatus');

const list = asyncHandler(async (req, res) => {
  const { items, meta } = await stageService.listStages(req.query, req.user);
  new ApiResponse(HTTP_STATUS.OK, items, 'Success', meta).send(res);
});

const getById = asyncHandler(async (req, res) => {
  const stage = await stageService.getStageById(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, stage, 'Success').send(res);
});

const create = asyncHandler(async (req, res) => {
  const stage = await stageService.createStage(req.body);
  new ApiResponse(HTTP_STATUS.CREATED, stage, 'Internship created successfully.').send(res);
});

const update = asyncHandler(async (req, res) => {
  const stage = await stageService.updateStage(req.params.id, req.body, req.user);
  new ApiResponse(HTTP_STATUS.OK, stage, 'Internship updated successfully.').send(res);
});

const updateStatus = asyncHandler(async (req, res) => {
  const stage = await stageService.updateStatus(req.params.id, req.body.status, req.user);
  new ApiResponse(HTTP_STATUS.OK, stage, 'Internship status updated successfully.').send(res);
});

const assignEncadrant = asyncHandler(async (req, res) => {
  const stage = await stageService.assignEncadrant(req.params.id, req.body.encadrantId);
  new ApiResponse(HTTP_STATUS.OK, stage, 'Supervisor assigned successfully.').send(res);
});

const remove = asyncHandler(async (req, res) => {
  await stageService.deleteStage(req.params.id);
  new ApiResponse(HTTP_STATUS.OK, null, 'Internship deleted successfully.').send(res);
});

const getTimeline = asyncHandler(async (req, res) => {
  const timeline = await stageService.getTimeline(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, timeline, 'Success').send(res);
});

module.exports = { list, getById, create, update, updateStatus, assignEncadrant, remove, getTimeline };
