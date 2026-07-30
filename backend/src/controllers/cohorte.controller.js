/**
 * cohorte.controller.js
 * ------------------------------------------------------------------
 * Thin HTTP layer for `/api/v1/cohortes`.
 * ------------------------------------------------------------------
 */
const cohorteService = require('../services/cohorte.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const HTTP_STATUS = require('../constants/httpStatus');

const list = asyncHandler(async (req, res) => {
  const { items, meta } = await cohorteService.listCohortes(req.query);
  new ApiResponse(HTTP_STATUS.OK, items, 'Success', meta).send(res);
});

const getById = asyncHandler(async (req, res) => {
  const cohorte = await cohorteService.getCohorteById(req.params.id);
  new ApiResponse(HTTP_STATUS.OK, cohorte, 'Success').send(res);
});

const create = asyncHandler(async (req, res) => {
  const cohorte = await cohorteService.createCohorte(req.body);
  new ApiResponse(HTTP_STATUS.CREATED, cohorte, 'Cohorte created successfully.').send(res);
});

const update = asyncHandler(async (req, res) => {
  const cohorte = await cohorteService.updateCohorte(req.params.id, req.body);
  new ApiResponse(HTTP_STATUS.OK, cohorte, 'Cohorte updated successfully.').send(res);
});

const remove = asyncHandler(async (req, res) => {
  await cohorteService.deleteCohorte(req.params.id);
  new ApiResponse(HTTP_STATUS.OK, null, 'Cohorte deleted successfully.').send(res);
});

const listStagiaires = asyncHandler(async (req, res) => {
  const { items, meta } = await cohorteService.listCohorteStagiaires(req.params.id, req.query);
  new ApiResponse(HTTP_STATUS.OK, items, 'Success', meta).send(res);
});

module.exports = { list, getById, create, update, remove, listStagiaires };
