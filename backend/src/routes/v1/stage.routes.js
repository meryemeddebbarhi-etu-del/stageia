/**
 * stage.routes.js
 * ------------------------------------------------------------------
 * REST endpoints for `/api/v1/stages` (internship management).
 * ------------------------------------------------------------------
 */
const { Router } = require('express');
const stageController = require('../../controllers/stage.controller');
const {
  createStageValidator,
  updateStageValidator,
  updateStatusValidator,
  assignEncadrantValidator,
  listStagesValidator,
} = require('../../validators/stage.validator');
const { idParamValidator } = require('../../validators/common.validator');
const validate = require('../../middlewares/validate.middleware');
const { authenticateJWT, authorizeRoles } = require('../../middlewares/auth.middleware');
const { ROLES } = require('../../constants/roles');

const router = Router();

router.use(authenticateJWT);

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateStageInput:
 *       type: object
 *       required: [title, startDate, endDate, stagiaireId]
 *       properties:
 *         title: { type: string }
 *         description: { type: string }
 *         company: { type: string }
 *         startDate: { type: string, format: date }
 *         endDate: { type: string, format: date }
 *         stagiaireId: { type: string, format: uuid }
 *         encadrantId: { type: string, format: uuid }
 */

/**
 * @swagger
 * /v1/stages:
 *   get:
 *     tags: [Stages]
 *     summary: List internships (ADMIN sees all; ENCADRANT sees supervised; STAGIAIRE sees their own)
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
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [PENDING, IN_PROGRESS, COMPLETED, CANCELLED] }
 *     responses:
 *       200: { description: Paginated list of internships. }
 *   post:
 *     tags: [Stages]
 *     summary: Create an internship (ADMIN only)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CreateStageInput' }
 *     responses:
 *       201: { description: Internship created. }
 *       400: { description: Validation failed or referenced stagiaire/encadrant does not exist. }
 */
router.get(
  '/',
  authorizeRoles(ROLES.ADMIN, ROLES.ENCADRANT, ROLES.STAGIAIRE),
  listStagesValidator,
  validate,
  stageController.list
);
router.post('/', authorizeRoles(ROLES.ADMIN), createStageValidator, validate, stageController.create);

/**
 * @swagger
 * /v1/stages/{id}:
 *   get:
 *     tags: [Stages]
 *     summary: Get an internship's details
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Internship found. }
 *       403: { description: Not authorized. }
 *       404: { description: Internship not found. }
 *   put:
 *     tags: [Stages]
 *     summary: Update an internship (ADMIN, or its assigned ENCADRANT)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Internship updated. }
 *       403: { description: Not authorized. }
 *       404: { description: Internship not found. }
 *   delete:
 *     tags: [Stages]
 *     summary: Delete an internship (ADMIN only) - cascades to its tasks and milestones
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Internship deleted. }
 *       404: { description: Internship not found. }
 */
router.get(
  '/:id',
  authorizeRoles(ROLES.ADMIN, ROLES.ENCADRANT, ROLES.STAGIAIRE),
  idParamValidator,
  validate,
  stageController.getById
);
router.put(
  '/:id',
  authorizeRoles(ROLES.ADMIN, ROLES.ENCADRANT),
  idParamValidator,
  updateStageValidator,
  validate,
  stageController.update
);
router.delete('/:id', authorizeRoles(ROLES.ADMIN), idParamValidator, validate, stageController.remove);

/**
 * @swagger
 * /v1/stages/{id}/status:
 *   patch:
 *     tags: [Stages]
 *     summary: Update an internship's status (ADMIN, or its assigned ENCADRANT)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status: { type: string, enum: [PENDING, IN_PROGRESS, COMPLETED, CANCELLED] }
 *     responses:
 *       200: { description: Status updated. }
 *       403: { description: Not authorized. }
 *       404: { description: Internship not found. }
 */
router.patch(
  '/:id/status',
  authorizeRoles(ROLES.ADMIN, ROLES.ENCADRANT),
  idParamValidator,
  updateStatusValidator,
  validate,
  stageController.updateStatus
);

/**
 * @swagger
 * /v1/stages/{id}/encadrant:
 *   put:
 *     tags: [Stages]
 *     summary: Assign/change the internship's supervisor (ADMIN only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [encadrantId]
 *             properties:
 *               encadrantId: { type: string, format: uuid }
 *     responses:
 *       200: { description: Supervisor assigned. }
 *       404: { description: Internship or encadrant not found. }
 */
router.put(
  '/:id/encadrant',
  authorizeRoles(ROLES.ADMIN),
  idParamValidator,
  assignEncadrantValidator,
  validate,
  stageController.assignEncadrant
);

/**
 * @swagger
 * /v1/stages/{id}/timeline:
 *   get:
 *     tags: [Stages]
 *     summary: Get a chronological timeline of an internship's tasks and milestones
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Timeline entries sorted by date. }
 *       403: { description: Not authorized. }
 *       404: { description: Internship not found. }
 */
router.get(
  '/:id/timeline',
  authorizeRoles(ROLES.ADMIN, ROLES.ENCADRANT, ROLES.STAGIAIRE),
  idParamValidator,
  validate,
  stageController.getTimeline
);

module.exports = router;
