/**
 * statistics.routes.js
 * ------------------------------------------------------------------
 * REST endpoint for `/api/v1/statistics` - admin dashboard counts.
 * ------------------------------------------------------------------
 */
const { Router } = require('express');
const statisticsController = require('../../controllers/statistics.controller');
const { authenticateJWT, authorizeRoles } = require('../../middlewares/auth.middleware');
const { ROLES } = require('../../constants/roles');

const router = Router();

/**
 * @swagger
 * /v1/statistics/dashboard:
 *   get:
 *     tags: [Statistics]
 *     summary: Get admin dashboard statistics (ADMIN only)
 *     responses:
 *       200:
 *         description: Aggregate platform counts.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 message: { type: string }
 *                 data:
 *                   type: object
 *                   properties:
 *                     totalUsers: { type: integer }
 *                     totalStagiaires: { type: integer }
 *                     totalEncadrants: { type: integer }
 *                     totalCohortes: { type: integer }
 *                     activeInternships: { type: integer, description: 'Always 0 until the internship (Stage) module is implemented.' }
 *                     recentRegistrations:
 *                       type: object
 *                       properties:
 *                         windowDays: { type: integer, example: 7 }
 *                         count: { type: integer }
 *       403: { description: Forbidden - ADMIN role required. }
 */
router.get('/dashboard', authenticateJWT, authorizeRoles(ROLES.ADMIN), statisticsController.getDashboard);

module.exports = router;
