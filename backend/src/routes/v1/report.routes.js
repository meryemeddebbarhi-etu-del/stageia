/**
 * report.routes.js
 * ------------------------------------------------------------------
 * REST endpoints for `/api/v1/reports`. `POST /` is multipart/form-data
 * (file + text fields) - `uploadMiddleware.single('file')` runs
 * BEFORE the validators so Multer has already parsed `req.body`.
 * ------------------------------------------------------------------
 */
const { Router } = require('express');
const reportController = require('../../controllers/report.controller');
const { createReportValidator, reviewReportValidator, listReportsValidator } = require('../../validators/report.validator');
const { idParamValidator } = require('../../validators/common.validator');
const validate = require('../../middlewares/validate.middleware');
const { authenticateJWT, authorizeRoles } = require('../../middlewares/auth.middleware');
const uploadMiddleware = require('../../middlewares/upload.middleware');
const { ROLES } = require('../../constants/roles');

const router = Router();

router.use(authenticateJWT, authorizeRoles(ROLES.ADMIN, ROLES.ENCADRANT, ROLES.STAGIAIRE));

/**
 * @swagger
 * /v1/reports:
 *   get:
 *     tags: [Reports]
 *     summary: List reports (scoped to what the caller may see)
 *     parameters:
 *       - in: query
 *         name: stageId
 *         schema: { type: string, format: uuid }
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [SUBMITTED, UNDER_REVIEW, VALIDATED, REJECTED] }
 *       - in: query
 *         name: type
 *         schema: { type: string, enum: [WEEKLY, MONTHLY, FINAL, DELIVERABLE] }
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Paginated list of reports. }
 *   post:
 *     tags: [Reports]
 *     summary: Upload a report or deliverable (multipart/form-data)
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [title, stageId, file]
 *             properties:
 *               title: { type: string }
 *               type: { type: string, enum: [WEEKLY, MONTHLY, FINAL, DELIVERABLE] }
 *               stageId: { type: string, format: uuid }
 *               file: { type: string, format: binary }
 *     responses:
 *       201: { description: Report uploaded. }
 *       400: { description: Missing file, unsupported type, or file too large. }
 */
router.get('/', listReportsValidator, validate, reportController.list);
router.post('/', uploadMiddleware.single('file'), createReportValidator, validate, reportController.upload);

/**
 * @swagger
 * /v1/reports/{id}:
 *   get:
 *     tags: [Reports]
 *     summary: Get a report's metadata
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Report found. }
 *       404: { description: Report not found. }
 *   delete:
 *     tags: [Reports]
 *     summary: Delete a report (ADMIN, or the original submitter)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Report deleted (file removed from storage too). }
 *       403: { description: Not authorized. }
 *       404: { description: Report not found. }
 */
router.get('/:id', idParamValidator, validate, reportController.getById);
router.delete('/:id', idParamValidator, validate, reportController.remove);

/**
 * @swagger
 * /v1/reports/{id}/download:
 *   get:
 *     tags: [Reports]
 *     summary: Get a short-lived signed download URL for a report's file
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Signed URL (valid 5 minutes) and original file name.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   type: object
 *                   properties:
 *                     url: { type: string }
 *                     fileName: { type: string }
 *                     expiresInSeconds: { type: integer, example: 300 }
 *       403: { description: Not authorized. }
 *       404: { description: Report not found. }
 */
router.get('/:id/download', idParamValidator, validate, reportController.download);

/**
 * @swagger
 * /v1/reports/{id}/review:
 *   patch:
 *     tags: [Reports]
 *     summary: Validate or reject a report (ADMIN, or the internship's assigned ENCADRANT)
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
 *               status: { type: string, enum: [UNDER_REVIEW, VALIDATED, REJECTED] }
 *               reviewComment: { type: string }
 *     responses:
 *       200: { description: Report reviewed. }
 *       403: { description: Stagiaires cannot review reports. }
 *       404: { description: Report not found. }
 */
router.patch('/:id/review', idParamValidator, reviewReportValidator, validate, reportController.review);

module.exports = router;
