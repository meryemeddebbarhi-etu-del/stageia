/**
 * milestone.routes.js
 * ------------------------------------------------------------------
 * REST endpoints for `/api/v1/milestones`.
 * ------------------------------------------------------------------
 */
const { Router } = require('express');
const milestoneController = require('../../controllers/milestone.controller');
const {
  createMilestoneValidator,
  updateMilestoneValidator,
  listMilestonesValidator,
} = require('../../validators/milestone.validator');
const { idParamValidator } = require('../../validators/common.validator');
const validate = require('../../middlewares/validate.middleware');
const { authenticateJWT, authorizeRoles } = require('../../middlewares/auth.middleware');
const { ROLES } = require('../../constants/roles');

const router = Router();

router.use(authenticateJWT, authorizeRoles(ROLES.ADMIN, ROLES.ENCADRANT, ROLES.STAGIAIRE));

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateMilestoneInput:
 *       type: object
 *       required: [title, dueDate, stageId]
 *       properties:
 *         title: { type: string }
 *         description: { type: string }
 *         dueDate: { type: string, format: date-time }
 *         stageId: { type: string, format: uuid }
 */

/**
 * @swagger
 * /v1/milestones:
 *   get:
 *     tags: [Milestones]
 *     summary: List milestones (scoped to what the caller may see)
 *     parameters:
 *       - in: query
 *         name: stageId
 *         schema: { type: string, format: uuid }
 *       - in: query
 *         name: completed
 *         schema: { type: boolean }
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Paginated list of milestones. }
 *   post:
 *     tags: [Milestones]
 *     summary: Create a milestone (ADMIN, or the internship's assigned ENCADRANT)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CreateMilestoneInput' }
 *     responses:
 *       201: { description: Milestone created. }
 *       403: { description: Stagiaires cannot manage milestones. }
 */
router.get('/', listMilestonesValidator, validate, milestoneController.list);
router.post('/', createMilestoneValidator, validate, milestoneController.create);

/**
 * @swagger
 * /v1/milestones/{id}:
 *   get:
 *     tags: [Milestones]
 *     summary: Get a milestone's details
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Milestone found. }
 *       404: { description: Milestone not found. }
 *   put:
 *     tags: [Milestones]
 *     summary: Update or complete a milestone (ADMIN, or the internship's assigned ENCADRANT)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Milestone updated. }
 *       403: { description: Stagiaires cannot manage milestones. }
 *       404: { description: Milestone not found. }
 *   delete:
 *     tags: [Milestones]
 *     summary: Delete a milestone (ADMIN, or the internship's assigned ENCADRANT)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Milestone deleted. }
 *       403: { description: Stagiaires cannot manage milestones. }
 *       404: { description: Milestone not found. }
 */
router.get('/:id', idParamValidator, validate, milestoneController.getById);
router.put('/:id', idParamValidator, updateMilestoneValidator, validate, milestoneController.update);
router.delete('/:id', idParamValidator, validate, milestoneController.remove);

module.exports = router;
