/**
 * user.routes.js
 * ------------------------------------------------------------------
 * REST endpoints for `/api/v1/users` - raw account administration.
 * Every route requires ADMIN, enforced by `authorizeRoles(ROLES.ADMIN)`
 * right after `authenticateJWT`.
 * ------------------------------------------------------------------
 */
const { Router } = require('express');
const userController = require('../../controllers/user.controller');
const { createUserValidator, updateUserValidator, listUsersValidator } = require('../../validators/user.validator');
const { idParamValidator } = require('../../validators/common.validator');
const validate = require('../../middlewares/validate.middleware');
const { authenticateJWT, authorizeRoles } = require('../../middlewares/auth.middleware');
const { ROLES } = require('../../constants/roles');

const router = Router();

router.use(authenticateJWT, authorizeRoles(ROLES.ADMIN));

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateUserInput:
 *       type: object
 *       required: [email, password, firstName, lastName]
 *       properties:
 *         email: { type: string, format: email }
 *         password: { type: string, format: password }
 *         firstName: { type: string }
 *         lastName: { type: string }
 *         role: { type: string, enum: [ADMIN, ENCADRANT, STAGIAIRE] }
 *     UpdateUserInput:
 *       type: object
 *       properties:
 *         email: { type: string, format: email }
 *         firstName: { type: string }
 *         lastName: { type: string }
 *         role: { type: string, enum: [ADMIN, ENCADRANT, STAGIAIRE] }
 *         isActive: { type: boolean }
 */

/**
 * @swagger
 * /v1/users:
 *   get:
 *     tags: [Users]
 *     summary: List users (ADMIN only)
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
 *         name: role
 *         schema: { type: string, enum: [ADMIN, ENCADRANT, STAGIAIRE] }
 *     responses:
 *       200: { description: Paginated list of users. }
 *       403: { description: Forbidden - ADMIN role required. }
 *   post:
 *     tags: [Users]
 *     summary: Create a user account (ADMIN only)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CreateUserInput' }
 *     responses:
 *       201: { description: User created. }
 *       409: { description: Email already in use. }
 */
router.get('/', listUsersValidator, validate, userController.list);
router.post('/', createUserValidator, validate, userController.create);

/**
 * @swagger
 * /v1/users/{id}:
 *   get:
 *     tags: [Users]
 *     summary: Get a user by ID (ADMIN only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: User found. }
 *       404: { description: User not found. }
 *   put:
 *     tags: [Users]
 *     summary: Update a user (ADMIN only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/UpdateUserInput' }
 *     responses:
 *       200: { description: User updated. }
 *       404: { description: User not found. }
 *       409: { description: Email already in use, or would leave zero administrators. }
 *   delete:
 *     tags: [Users]
 *     summary: Soft-delete a user (ADMIN only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: User soft-deleted. }
 *       400: { description: Cannot delete your own account. }
 *       404: { description: User not found. }
 *       409: { description: Would remove the last remaining administrator. }
 */
router.get('/:id', idParamValidator, validate, userController.getById);
router.put('/:id', idParamValidator, updateUserValidator, validate, userController.update);
router.delete('/:id', idParamValidator, validate, userController.remove);

module.exports = router;
