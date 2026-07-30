/**
 * encadrant.controller.js
 * ------------------------------------------------------------------
 * Thin HTTP layer for `/api/v1/encadrants`.
 * ------------------------------------------------------------------
 */
const encadrantService = require('../services/encadrant.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const HTTP_STATUS = require('../constants/httpStatus');

const list = asyncHandler(async (req, res) => {
  const { items, meta } = await encadrantService.listEncadrants(req.query);
  new ApiResponse(HTTP_STATUS.OK, items, 'Success', meta).send(res);
});

const getById = asyncHandler(async (req, res) => {
  const encadrant = await encadrantService.getEncadrantById(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, encadrant, 'Success').send(res);
});

const create = asyncHandler(async (req, res) => {
  const encadrant = await encadrantService.createEncadrant(req.body);
  new ApiResponse(HTTP_STATUS.CREATED, encadrant, 'Encadrant created successfully.').send(res);
});

const update = asyncHandler(async (req, res) => {
  const encadrant = await encadrantService.updateEncadrant(req.params.id, req.body, req.user);
  new ApiResponse(HTTP_STATUS.OK, encadrant, 'Encadrant updated successfully.').send(res);
});

const getAssignedStagiaires = asyncHandler(async (req, res) => {
  const { items, meta } = await encadrantService.getAssignedStagiaires(req.params.id, req.query, req.user);
  new ApiResponse(HTTP_STATUS.OK, items, 'Success', meta).send(res);
});

const assignStagiaires = asyncHandler(async (req, res) => {
  const result = await encadrantService.assignStagiaires(req.params.id, req.body.stagiaireIds);
  new ApiResponse(HTTP_STATUS.OK, result, 'Stagiaires assigned successfully.').send(res);
});

module.exports = { list, getById, create, update, getAssignedStagiaires, assignStagiaires };
