/**
 * stagiaire.routes.js
 * ------------------------------------------------------------------
 * REST endpoints for `/api/v1/stagiaires`.
 *
 * Authorization is two-layered:
 *  1. `authorizeRoles(...)` on each route - the coarse "which roles
 *     may even call this endpoint" check.
 *  2. Inside stagiaire.service.js - the fine-grained "which specific
 *     rows can THIS user see/edit" check (an ENCADRANT may list
 *     stagiaires, but only their own assigned ones; a STAGIAIRE may
 *     view/update a profile, but only their own).
 * ------------------------------------------------------------------
 */
const { Router } = require('express');
const stagiaireController = require('../../controllers/stagiaire.controller');
const {
  createStagiaireValidator,
  updateStagiaireValidator,
  assignCohorteValidator,
  assignEncadrantValidator,
  listStagiairesValidator,
} = require('../../validators/stagiaire.validator');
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
 *     CreateStagiaireInput:
 *       type: object
 *       required: [email, password, firstName, lastName, cin]
 *       properties:
 *         email: { type: string, format: email }
 *         password: { type: string, format: password }
 *         firstName: { type: string }
 *         lastName: { type: string }
 *         cin: { type: string, example: AB123456 }
 *         phone: { type: string }
 *         school: { type: string }
 *         fieldOfStudy: { type: string }
 *         cohorteId: { type: string, format: uuid }
 *         encadrantId: { type: string, format: uuid }
 */

/**
 * @swagger
 * /v1/stagiaires:
 *   get:
 *     tags: [Users]
 *     summary: List stagiaires (ADMIN sees all, ENCADRANT sees only their assigned stagiaires)
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *       - in: query
 *         name: search
 *         schema: { type: string, description: Matches CIN, first/last name, or email. }
 *       - in: query
 *         name: cohorteId
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Paginated list of stagiaires. }
 *   post:
 *     tags: [Users]
 *     summary: Create a stagiaire account + profile (ADMIN only)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CreateStagiaireInput' }
 *     responses:
 *       201: { description: Stagiaire created. }
 *       409: { description: Email or CIN already in use. }
 */
router.get(
  '/stagiaires/',
  authorizeRoles(ROLES.ADMIN, ROLES.ENCADRANT),
  listStagiairesValidator,
  validate,
  stagiaireController.list
);
router.post(
  '/stagiaires',
  authorizeRoles(ROLES.ADMIN),
  createStagiaireValidator,
  validate,
  stagiaireController.create
);

/**
 * @swagger
 * /v1/stagiaires/{id}:
 *   get:
 *     tags: [Users]
 *     summary: Get a stagiaire's details (ADMIN, their assigned ENCADRANT, or the stagiaire themself)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Stagiaire found. }
 *       403: { description: Not authorized to view this profile. }
 *       404: { description: Stagiaire not found. }
 *   put:
 *     tags: [Users]
 *     summary: Update a stagiaire's profile (ADMIN, or the stagiaire themself for personal fields)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Stagiaire updated. }
 *       403: { description: Not authorized to edit this profile. }
 *       404: { description: Stagiaire not found. }
 */
router.get(
  '/stagiaires/:id',
  authorizeRoles(ROLES.ADMIN, ROLES.ENCADRANT, ROLES.STAGIAIRE),
  idParamValidator,
  validate,
  stagiaireController.getById
);
router.put(
  '/:id',
  authorizeRoles(ROLES.ADMIN, ROLES.STAGIAIRE),
  idParamValidator,
  updateStagiaireValidator,
  validate,
  stagiaireController.update
);

/**
 * @swagger
 * /v1/stagiaires/{id}/cohorte:
 *   put:
 *     tags: [Users]
 *     summary: Assign a stagiaire to a cohort (ADMIN only)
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
 *             required: [cohorteId]
 *             properties:
 *               cohorteId: { type: string, format: uuid }
 *     responses:
 *       200: { description: Cohorte assigned. }
 *       404: { description: Stagiaire or cohorte not found. }
 */
router.put(
  '/:id/cohorte',
  authorizeRoles(ROLES.ADMIN),
  idParamValidator,
  assignCohorteValidator,
  validate,
  stagiaireController.assignCohorte
);

/**
 * @swagger
 * /v1/stagiaires/{id}/encadrant:
 *   put:
 *     tags: [Users]
 *     summary: Assign a stagiaire to an encadrant (ADMIN only)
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
 *       200: { description: Encadrant assigned. }
 *       404: { description: Stagiaire or encadrant not found. }
 */
router.put(
  '/:id/encadrant',
  authorizeRoles(ROLES.ADMIN),
  idParamValidator,
  assignEncadrantValidator,
  validate,
  stagiaireController.assignEncadrant
);

module.exports = router;
