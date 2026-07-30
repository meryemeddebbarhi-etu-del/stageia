/**
 * encadrant.routes.js
 * ------------------------------------------------------------------
 * REST endpoints for `/api/v1/encadrants`. Same two-layer
 * authorization pattern as stagiaire.routes.js: coarse role check
 * here, fine "is this MY profile" check inside encadrant.service.js.
 * ------------------------------------------------------------------
 */
const { Router } = require('express');
const encadrantController = require('../../controllers/encadrant.controller');
const {
  createEncadrantValidator,
  updateEncadrantValidator,
  assignStagiairesValidator,
  listEncadrantsValidator,
} = require('../../validators/encadrant.validator');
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
 *     CreateEncadrantInput:
 *       type: object
 *       required: [email, password, firstName, lastName]
 *       properties:
 *         email: { type: string, format: email }
 *         password: { type: string, format: password }
 *         firstName: { type: string }
 *         lastName: { type: string }
 *         department: { type: string }
 *         specialty: { type: string }
 *         phone: { type: string }
 */

/**
 * @swagger
 * /v1/encadrants:
 *   get:
 *     tags: [Users]
 *     summary: List encadrants (ADMIN only)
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
 *       200: { description: Paginated list of encadrants. }
 *   post:
 *     tags: [Users]
 *     summary: Create an encadrant account + profile (ADMIN only)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CreateEncadrantInput' }
 *     responses:
 *       201: { description: Encadrant created. }
 *       409: { description: Email already in use. }
 */
router.get('/', authorizeRoles(ROLES.ADMIN), listEncadrantsValidator, validate, encadrantController.list);
router.post('/', authorizeRoles(ROLES.ADMIN), createEncadrantValidator, validate, encadrantController.create);

/**
 * @swagger
 * /v1/encadrants/{id}:
 *   get:
 *     tags: [Users]
 *     summary: Get an encadrant's profile (ADMIN, or the encadrant themself)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Encadrant found. }
 *       403: { description: Not authorized. }
 *       404: { description: Encadrant not found. }
 *   put:
 *     tags: [Users]
 *     summary: Update an encadrant's profile (ADMIN, or the encadrant themself)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Encadrant updated. }
 *       403: { description: Not authorized. }
 *       404: { description: Encadrant not found. }
 */
router.get(
  '/:id',
  authorizeRoles(ROLES.ADMIN, ROLES.ENCADRANT),
  idParamValidator,
  validate,
  encadrantController.getById
);
router.put(
  '/:id',
  authorizeRoles(ROLES.ADMIN, ROLES.ENCADRANT),
  idParamValidator,
  updateEncadrantValidator,
  validate,
  encadrantController.update
);

/**
 * @swagger
 * /v1/encadrants/{id}/stagiaires:
 *   get:
 *     tags: [Users]
 *     summary: List the stagiaires assigned to an encadrant (ADMIN, or the encadrant themself)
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
 *       200: { description: Paginated list of assigned stagiaires. }
 *       403: { description: Not authorized. }
 *       404: { description: Encadrant not found. }
 */
router.get(
  '/:id/stagiaires',
  authorizeRoles(ROLES.ADMIN, ROLES.ENCADRANT),
  idParamValidator,
  paginationValidator,
  validate,
  encadrantController.getAssignedStagiaires
);

/**
 * @swagger
 * /v1/encadrants/{id}/assign:
 *   put:
 *     tags: [Users]
 *     summary: Bulk-assign stagiaires to an encadrant (ADMIN only)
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
 *             required: [stagiaireIds]
 *             properties:
 *               stagiaireIds:
 *                 type: array
 *                 items: { type: string, format: uuid }
 *     responses:
 *       200: { description: Stagiaires assigned. }
 *       404: { description: Encadrant not found. }
 */
router.put(
  '/:id/assign',
  authorizeRoles(ROLES.ADMIN),
  idParamValidator,
  assignStagiairesValidator,
  validate,
  encadrantController.assignStagiaires
);

module.exports = router;
