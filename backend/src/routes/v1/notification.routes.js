/**
 * notification.routes.js
 * ------------------------------------------------------------------
 * REST endpoints for `/api/v1/notifications`.
 * ------------------------------------------------------------------
 */
const { Router } = require('express');
const notificationController = require('../../controllers/notification.controller');
const { broadcastValidator, listNotificationsValidator } = require('../../validators/notification.validator');
const { idParamValidator } = require('../../validators/common.validator');
const validate = require('../../middlewares/validate.middleware');
const { authenticateJWT, authorizeRoles } = require('../../middlewares/auth.middleware');
const { ROLES } = require('../../constants/roles');

const router = Router();

router.use(authenticateJWT);

/**
 * @swagger
 * /v1/notifications:
 *   get:
 *     tags: [Notifications]
 *     summary: List my notifications
 *     parameters:
 *       - in: query
 *         name: isRead
 *         schema: { type: boolean }
 *       - in: query
 *         name: type
 *         schema: { type: string, enum: [INFO, TASK, MEETING, REPORT, MILESTONE, SYSTEM] }
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Paginated list of my notifications (meta includes `unreadCount`).
 */
router.get('/', listNotificationsValidator, validate, notificationController.list);

/**
 * @swagger
 * /v1/notifications/read-all:
 *   patch:
 *     tags: [Notifications]
 *     summary: Mark all of my notifications as read
 *     responses:
 *       200: { description: All notifications marked as read. }
 */
router.patch('/read-all', notificationController.markAllAsRead);

/**
 * @swagger
 * /v1/notifications/{id}/read:
 *   patch:
 *     tags: [Notifications]
 *     summary: Mark one notification as read
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Notification marked as read. }
 *       403: { description: Not your notification. }
 *       404: { description: Notification not found. }
 */
router.patch('/:id/read', idParamValidator, validate, notificationController.markAsRead);

/**
 * @swagger
 * /v1/notifications/broadcast:
 *   post:
 *     tags: [Notifications]
 *     summary: Broadcast a notification to all users, or all users of one role (ADMIN only)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, message]
 *             properties:
 *               title: { type: string }
 *               message: { type: string }
 *               type: { type: string, enum: [INFO, TASK, MEETING, REPORT, MILESTONE, SYSTEM] }
 *               link: { type: string }
 *               role: { type: string, enum: [ADMIN, ENCADRANT, STAGIAIRE], description: 'Omit to notify every user.' }
 *     responses:
 *       201: { description: Broadcast sent (returns recipientCount). }
 *       403: { description: Forbidden - ADMIN role required. }
 */
router.post('/broadcast', authorizeRoles(ROLES.ADMIN), broadcastValidator, validate, notificationController.broadcast);

module.exports = router;
