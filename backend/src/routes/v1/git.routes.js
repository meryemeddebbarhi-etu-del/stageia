/**
 * git.routes.js
 * ------------------------------------------------------------------
 * REST endpoints for `/api/v1/git`. Repositories are addressed by
 * their owning `stageId` for link/get (one repo per internship), and
 * by their own `id` for commit listing/sync/unlink.
 * ------------------------------------------------------------------
 */
const { Router } = require('express');
const { param } = require('express-validator');
const gitController = require('../../controllers/git.controller');
const { linkRepositoryValidator, listCommitsValidator } = require('../../validators/git.validator');
const { idParamValidator } = require('../../validators/common.validator');
const validate = require('../../middlewares/validate.middleware');
const { authenticateJWT, authorizeRoles } = require('../../middlewares/auth.middleware');
const { ROLES } = require('../../constants/roles');

const router = Router();

router.use(authenticateJWT, authorizeRoles(ROLES.ADMIN, ROLES.ENCADRANT, ROLES.STAGIAIRE));

const stageIdParamValidator = [
  param('stageId').isUUID().withMessage('stageId must be a valid UUID.')
];

/**
 * @swagger
 * /v1/git/stages/{stageId}:
 *   get:
 *     tags: [Git]
 *     summary: Get the Git repository linked to an internship
 *     parameters:
 *       - in: path
 *         name: stageId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Repository found.
 *       404:
 *         description: Internship not found or no repository linked yet.
 *   post:
 *     tags: [Git]
 *     summary: Link a GitHub repository to an internship
 *     parameters:
 *       - in: path
 *         name: stageId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - url
 *             properties:
 *               url:
 *                 type: string
 *                 example: https://github.com/octocat/hello-world
 *               defaultBranch:
 *                 type: string
 *                 example: main
 *     responses:
 *       201:
 *         description: Repository linked.
 *       409:
 *         description: This internship already has a linked repository.
 */
router.get('/stages/:stageId', stageIdParamValidator, validate, gitController.getForStage);
router.post('/stages/:stageId', stageIdParamValidator, linkRepositoryValidator, validate, gitController.linkForStage);

/**
 * @swagger
 * /v1/git/repositories/{id}:
 *   delete:
 *     tags: [Git]
 *     summary: Unlink a Git repository
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Repository unlinked.
 *       404:
 *         description: Repository not found.
 */
router.delete('/repositories/:id', idParamValidator, validate, gitController.unlink);

/**
 * @swagger
 * /v1/git/repositories/{id}/commits:
 *   get:
 *     tags: [Git]
 *     summary: List commits stored for a repository
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Paginated list of commits.
 *       404:
 *         description: Repository not found.
 */
router.get('/repositories/:id/commits', idParamValidator, listCommitsValidator, validate, gitController.listCommits);

/**
 * @swagger
 * /v1/git/repositories/{id}/sync:
 *   post:
 *     tags: [Git]
 *     summary: Trigger a GitHub commit sync (placeholder)
 *     description: Git integration is not implemented yet. This endpoint currently returns a placeholder response.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Placeholder result returned.
 *       404:
 *         description: Repository not found.
 */
router.post('/repositories/:id/sync', idParamValidator, validate, gitController.sync);

module.exports = router;