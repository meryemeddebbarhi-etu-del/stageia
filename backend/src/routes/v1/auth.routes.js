/**
 * auth.routes.js
 * ------------------------------------------------------------------
 * REST endpoints for authentication, mounted at /api/v1/auth.
 * Each route wires together: [rate limiter] -> validator -> validate
 * -> [authenticateJWT] -> controller. Routes themselves contain NO
 * logic - only composition of middleware + controller, and their
 * Swagger documentation.
 * ------------------------------------------------------------------
 */
const { Router } = require('express');
const authController = require('../../controllers/auth.controller');
const { registerValidator, loginValidator } = require('../../validators/auth.validator');
const validate = require('../../middlewares/validate.middleware');
const { authenticateJWT } = require('../../middlewares/auth.middleware');
const { authRateLimiter } = require('../../middlewares/security.middleware');

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     RegisterInput:
 *       type: object
 *       required: [email, password, firstName, lastName]
 *       properties:
 *         email: { type: string, format: email, example: stagiaire@iaai-academy.com }
 *         password: { type: string, format: password, example: SecurePass123 }
 *         firstName: { type: string, example: Meryem }
 *         lastName: { type: string, example: Eddebbarhi }
 *         role: { type: string, enum: [ADMIN, ENCADRANT, STAGIAIRE], example: STAGIAIRE }
 *     LoginInput:
 *       type: object
 *       required: [email, password]
 *       properties:
 *         email: { type: string, format: email }
 *         password: { type: string, format: password }
 *     UserPublic:
 *       type: object
 *       properties:
 *         id: { type: string, format: uuid }
 *         email: { type: string }
 *         firstName: { type: string }
 *         lastName: { type: string }
 *         role: { type: string, enum: [ADMIN, ENCADRANT, STAGIAIRE] }
 *         isActive: { type: boolean }
 *         lastLoginAt: { type: string, format: date-time, nullable: true }
 *         createdAt: { type: string, format: date-time }
 *     AuthSuccess:
 *       type: object
 *       properties:
 *         success: { type: boolean, example: true }
 *         message: { type: string }
 *         data:
 *           type: object
 *           properties:
 *             user: { $ref: '#/components/schemas/UserPublic' }
 *             accessToken: { type: string, description: 'Short-lived JWT sent in the Authorization header of subsequent requests.' }
 */

/**
 * @swagger
 * /v1/auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Create a new account
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/RegisterInput' }
 *     responses:
 *       201:
 *         description: Account created. Sets an httpOnly refresh-token cookie and returns an access token.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/AuthSuccess' }
 *       400: { description: Validation failed, content: { application/json: { schema: { $ref: '#/components/schemas/ApiError' } } } }
 *       409: { description: Email already registered, content: { application/json: { schema: { $ref: '#/components/schemas/ApiError' } } } }
 */
router.post('/register', authRateLimiter, registerValidator, validate, authController.register);

/**
 * @swagger
 * /v1/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Authenticate with email and password
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/LoginInput' }
 *     responses:
 *       200:
 *         description: Authenticated. Sets an httpOnly refresh-token cookie and returns an access token.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/AuthSuccess' }
 *       400: { description: Validation failed }
 *       401: { description: Invalid email or password }
 *       403: { description: Account deactivated }
 */
router.post('/login', authRateLimiter, loginValidator, validate, authController.login);

/**
 * @swagger
 * /v1/auth/refresh:
 *   post:
 *     tags: [Auth]
 *     summary: Exchange the refresh-token cookie for a new access token
 *     description: Reads the httpOnly refresh-token cookie (no body required), rotates it, and returns a new access token.
 *     security: []
 *     responses:
 *       200:
 *         description: New access token issued.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/AuthSuccess' }
 *       401: { description: Missing, invalid, expired, or revoked refresh token }
 */
router.post('/refresh', authController.refresh);

/**
 * @swagger
 * /v1/auth/logout:
 *   post:
 *     tags: [Auth]
 *     summary: Revoke the current refresh token and clear the session cookie
 *     security: []
 *     responses:
 *       200:
 *         description: Logged out (idempotent - always succeeds).
 */
router.post('/logout', authController.logout);

/**
 * @swagger
 * /v1/auth/me:
 *   get:
 *     tags: [Auth]
 *     summary: Get the currently authenticated user's profile
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Current user profile.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 message: { type: string }
 *                 data: { $ref: '#/components/schemas/UserPublic' }
 *       401: { description: Missing/invalid access token, or user no longer active }
 */
router.get('/me', authenticateJWT, authController.me);

module.exports = router;
