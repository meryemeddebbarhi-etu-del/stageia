/**
 * milestone.controller.js
 * ------------------------------------------------------------------
 * Thin HTTP layer for `/api/v1/milestones`.
 * ------------------------------------------------------------------
 */
const milestoneService = require('../services/milestone.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const HTTP_STATUS = require('../constants/httpStatus');

const list = asyncHandler(async (req, res) => {
  const { items, meta } = await milestoneService.listMilestones(req.query, req.user);
  new ApiResponse(HTTP_STATUS.OK, items, 'Success', meta).send(res);
});

const getById = asyncHandler(async (req, res) => {
  const milestone = await milestoneService.getMilestoneById(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, milestone, 'Success').send(res);
});

const create = asyncHandler(async (req, res) => {
  const milestone = await milestoneService.createMilestone(req.body, req.user);
  new ApiResponse(HTTP_STATUS.CREATED, milestone, 'Milestone created successfully.').send(res);
});

const update = asyncHandler(async (req, res) => {
  const milestone = await milestoneService.updateMilestone(req.params.id, req.body, req.user);
  new ApiResponse(HTTP_STATUS.OK, milestone, 'Milestone updated successfully.').send(res);
});

const remove = asyncHandler(async (req, res) => {
  await milestoneService.deleteMilestone(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, null, 'Milestone deleted successfully.').send(res);
});

module.exports = { list, getById, create, update, remove };
