/**
 * cohorte.routes.js
 * ------------------------------------------------------------------
 * REST endpoints for `/api/v1/cohortes`. Per the spec, cohort
 * management (create/update/delete) is strictly ADMIN; read access
 * is opened up to ENCADRANT as well, since supervisors need to see
 * which cohorts exist to make sense of their stagiaires' context.
 * ------------------------------------------------------------------
 */
const { Router } = require('express');
const cohorteController = require('../../controllers/cohorte.controller');
const {
  createCohorteValidator,
  updateCohorteValidator,
  listCohortesValidator,
} = require('../../validators/cohorte.validator');
const { idParamValidator, paginationValidator } = require('../../validators/common.validator');
const validate = require('../../middlewares/validate.middleware');
const { authenticateJWT, authorizeRoles } = require('../../middlewares/auth.middleware');
const { ROLES } = require('../../constants/roles');

const router = Router();

router.use(authenticateJWT);

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateCohorteInput:
 *       type: object
 *       required: [name, startDate, endDate]
 *       properties:
 *         name: { type: string, example: 'Promo 2026 - DevOps' }
 *         description: { type: string }
 *         startDate: { type: string, format: date }
 *         endDate: { type: string, format: date }
 */

/**
 * @swagger
 * /v1/cohortes:
 *   get:
 *     tags: [Users]
 *     summary: List cohorts (ADMIN, ENCADRANT)
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *     responses:
 *       200: { description: Paginated list of cohorts (each includes its stagiaire count). }
 *   post:
 *     tags: [Users]
 *     summary: Create a cohort (ADMIN only)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CreateCohorteInput' }
 *     responses:
 *       201: { description: Cohort created. }
 *       400: { description: startDate must be before endDate. }
 *       409: { description: A cohort with this name already exists. }
 */
router.get(
  '/',
  authorizeRoles(ROLES.ADMIN, ROLES.ENCADRANT),
  listCohortesValidator,
  validate,
  cohorteController.list
);
router.post('/', authorizeRoles(ROLES.ADMIN), createCohorteValidator, validate, cohorteController.create);

/**
 * @swagger
 * /v1/cohortes/{id}:
 *   get:
 *     tags: [Users]
 *     summary: Get a cohort's details (ADMIN, ENCADRANT)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Cohort found (includes stagiaire count). }
 *       404: { description: Cohort not found. }
 *   put:
 *     tags: [Users]
 *     summary: Update a cohort (ADMIN only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Cohort updated. }
 *       404: { description: Cohort not found. }
 *       409: { description: A cohort with this name already exists. }
 *   delete:
 *     tags: [Users]
 *     summary: Delete a cohort (ADMIN only) - refused if stagiaires are still assigned
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Cohort deleted. }
 *       404: { description: Cohort not found. }
 *       409: { description: Cohort still has stagiaires assigned. }
 */
router.get(
  '/:id',
  authorizeRoles(ROLES.ADMIN, ROLES.ENCADRANT),
  idParamValidator,
  validate,
  cohorteController.getById
);
router.put(
  '/:id',
  authorizeRoles(ROLES.ADMIN),
  idParamValidator,
  updateCohorteValidator,
  validate,
  cohorteController.update
);
router.delete('/:id', authorizeRoles(ROLES.ADMIN), idParamValidator, validate, cohorteController.remove);

/**
 * @swagger
 * /v1/cohortes/{id}/stagiaires:
 *   get:
 *     tags: [Users]
 *     summary: List the stagiaires belonging to a cohort (ADMIN, ENCADRANT)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Paginated list of stagiaires in this cohort. }
 *       404: { description: Cohort not found. }
 */
router.get(
  '/:id/stagiaires',
  authorizeRoles(ROLES.ADMIN, ROLES.ENCADRANT),
  idParamValidator,
  paginationValidator,
  validate,
  cohorteController.listStagiaires
);

module.exports = router;
