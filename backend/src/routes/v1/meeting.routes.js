/**
 * meeting.routes.js
 * ------------------------------------------------------------------
 * REST endpoints for `/api/v1/meetings`.
 * ------------------------------------------------------------------
 */
const { Router } = require('express');
const meetingController = require('../../controllers/meeting.controller');
const {
  createMeetingValidator,
  updateMeetingValidator,
  addNotesValidator,
  updateParticipantsValidator,
  listMeetingsValidator,
} = require('../../validators/meeting.validator');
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
 *     CreateMeetingInput:
 *       type: object
 *       required: [title, scheduledAt, stageId]
 *       properties:
 *         title: { type: string }
 *         description: { type: string }
 *         scheduledAt: { type: string, format: date-time }
 *         durationMinutes: { type: integer, example: 30 }
 *         location: { type: string, example: 'https://meet.google.com/xyz' }
 *         stageId: { type: string, format: uuid }
 *         participantUserIds:
 *           type: array
 *           items: { type: string, format: uuid }
 */

/**
 * @swagger
 * /v1/meetings:
 *   get:
 *     tags: [Meetings]
 *     summary: List meetings (scoped to what the caller may see)
 *     parameters:
 *       - in: query
 *         name: stageId
 *         schema: { type: string, format: uuid }
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [SCHEDULED, COMPLETED, CANCELLED] }
 *       - in: query
 *         name: mine
 *         schema: { type: boolean, description: 'Only meetings I am a participant of.' }
 *       - in: query
 *         name: fromDate
 *         schema: { type: string, format: date-time }
 *       - in: query
 *         name: toDate
 *         schema: { type: string, format: date-time }
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Paginated list of meetings. }
 *   post:
 *     tags: [Meetings]
 *     summary: Schedule a meeting (ADMIN, or the internship's assigned ENCADRANT)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CreateMeetingInput' }
 *     responses:
 *       201: { description: Meeting scheduled. }
 *       403: { description: Stagiaires cannot schedule meetings. }
 */
router.get('/', listMeetingsValidator, validate, meetingController.list);
router.post('/', createMeetingValidator, validate, meetingController.create);

/**
 * @swagger
 * /v1/meetings/{id}:
 *   get:
 *     tags: [Meetings]
 *     summary: Get a meeting's details, including participants and notes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Meeting found. }
 *       404: { description: Meeting not found. }
 *   put:
 *     tags: [Meetings]
 *     summary: Reschedule/update a meeting (ADMIN, or its assigned ENCADRANT)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Meeting updated. }
 *       404: { description: Meeting not found. }
 *   delete:
 *     tags: [Meetings]
 *     summary: Delete a meeting (ADMIN, or its assigned ENCADRANT)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Meeting deleted. }
 *       404: { description: Meeting not found. }
 */
router.get('/:id', idParamValidator, validate, meetingController.getById);
router.put('/:id', idParamValidator, updateMeetingValidator, validate, meetingController.update);
router.delete('/:id', idParamValidator, validate, meetingController.remove);

/**
 * @swagger
 * /v1/meetings/{id}/cancel:
 *   patch:
 *     tags: [Meetings]
 *     summary: Cancel a meeting (ADMIN, or its assigned ENCADRANT)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Meeting cancelled. }
 *       404: { description: Meeting not found. }
 */
router.patch('/:id/cancel', idParamValidator, validate, meetingController.cancel);

/**
 * @swagger
 * /v1/meetings/{id}/notes:
 *   patch:
 *     tags: [Meetings]
 *     summary: Add meeting minutes and mark the meeting completed (ADMIN, or its assigned ENCADRANT)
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
 *             required: [notes]
 *             properties:
 *               notes: { type: string }
 *     responses:
 *       200: { description: Notes saved, meeting marked COMPLETED. }
 *       404: { description: Meeting not found. }
 */
router.patch('/:id/notes', idParamValidator, addNotesValidator, validate, meetingController.addNotes);

/**
 * @swagger
 * /v1/meetings/{id}/participants:
 *   put:
 *     tags: [Meetings]
 *     summary: Replace a meeting's participant list (ADMIN, or its assigned ENCADRANT)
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
 *             required: [participantUserIds]
 *             properties:
 *               participantUserIds:
 *                 type: array
 *                 items: { type: string, format: uuid }
 *     responses:
 *       200: { description: Participants updated. }
 *       404: { description: Meeting not found. }
 */
router.put(
  '/:id/participants',
  idParamValidator,
  updateParticipantsValidator,
  validate,
  meetingController.updateParticipants
);

module.exports = router;
