/**
 * health.routes.js
 * ------------------------------------------------------------------
 * GET /api/health
 *
 * Why this file exists:
 *  - Render (deployment) and uptime monitors need a lightweight
 *    endpoint to confirm the service is alive.
 *  - It also verifies the Supabase PostgreSQL connection via Prisma,
 *    so a misconfigured DATABASE_URL is visible immediately instead
 *    of failing mysteriously on the first real feature request.
 *
 * This route intentionally has no controller/service/repository
 * split - it is infrastructure, not a business feature, so it is
 * kept self-contained here for Module 1.
 * ------------------------------------------------------------------
 */
const { Router } = require('express');
const { checkDatabaseConnection } = require('../config/database');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const router = Router();

/**
 * @swagger
 * /health:
 *   get:
 *     tags: [Health]
 *     summary: Check API and database health
 *     description: Public endpoint used by uptime monitors and Render to confirm the service is running and can reach the database.
 *     security: []
 *     responses:
 *       200:
 *         description: The API and database are healthy.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 message: { type: string, example: Success }
 *                 data:
 *                   type: object
 *                   properties:
 *                     status: { type: string, example: ok }
 *                     uptimeSeconds: { type: number, example: 12.34 }
 *                     database: { type: string, example: connected }
 *                     timestamp: { type: string, format: date-time }
 *       503:
 *         description: The API is running but the database is unreachable.
 */
router.get(
  '/health',
  asyncHandler(async (req, res) => {
    let databaseStatus = 'connected';

    try {
      await checkDatabaseConnection();
    } catch (err) {
      databaseStatus = 'disconnected';
    }

    const statusCode = databaseStatus === 'connected' ? 200 : 503;

    new ApiResponse(statusCode, {
      status: statusCode === 200 ? 'ok' : 'degraded',
      uptimeSeconds: process.uptime(),
      database: databaseStatus,
      timestamp: new Date().toISOString(),
    }, 'Success').send(res);
  })
);

module.exports = router;
