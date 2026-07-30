/**
 * stagiaire.controller.js
 * ------------------------------------------------------------------
 * Thin HTTP layer for `/api/v1/stagiaires`. `req.user` (populated by
 * `authenticateJWT`) is passed straight through to the service,
 * which is where the actual "can this role see this record" logic
 * lives (see stagiaire.service.js `assertCanAccess`).
 * ------------------------------------------------------------------
 */
const stagiaireService = require('../services/stagiaire.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const HTTP_STATUS = require('../constants/httpStatus');

const list = asyncHandler(async (req, res) => {
  const { items, meta } = await stagiaireService.listStagiaires(req.query, req.user);
  new ApiResponse(HTTP_STATUS.OK, items, 'Success', meta).send(res);
});

const getById = asyncHandler(async (req, res) => {
  const stagiaire = await stagiaireService.getStagiaireById(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, stagiaire, 'Success').send(res);
});

const create = asyncHandler(async (req, res) => {
  const stagiaire = await stagiaireService.createStagiaire(req.body);
  new ApiResponse(HTTP_STATUS.CREATED, stagiaire, 'Stagiaire created successfully.').send(res);
});

const update = asyncHandler(async (req, res) => {
  const stagiaire = await stagiaireService.updateStagiaire(req.params.id, req.body, req.user);
  new ApiResponse(HTTP_STATUS.OK, stagiaire, 'Stagiaire updated successfully.').send(res);
});

const assignCohorte = asyncHandler(async (req, res) => {
  const stagiaire = await stagiaireService.assignCohorte(req.params.id, req.body.cohorteId);
  new ApiResponse(HTTP_STATUS.OK, stagiaire, 'Cohorte assigned successfully.').send(res);
});

const assignEncadrant = asyncHandler(async (req, res) => {
  const stagiaire = await stagiaireService.assignEncadrant(req.params.id, req.body.encadrantId);
  new ApiResponse(HTTP_STATUS.OK, stagiaire, 'Encadrant assigned successfully.').send(res);
});

module.exports = { list, getById, create, update, assignCohorte, assignEncadrant };
