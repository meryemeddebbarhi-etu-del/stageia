/**
 * task.routes.js
 * ------------------------------------------------------------------
 * REST endpoints for `/api/v1/tasks`. All roles may read/update
 * within their scope; only ADMIN/ENCADRANT may create or delete
 * (enforced inside task.service.js, since it also needs to check
 * WHICH internship the task belongs to).
 * ------------------------------------------------------------------
 */
const { Router } = require('express');
const taskController = require('../../controllers/task.controller');
const { createTaskValidator, updateTaskValidator, listTasksValidator } = require('../../validators/task.validator');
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
 *     CreateTaskInput:
 *       type: object
 *       required: [title, stageId]
 *       properties:
 *         title: { type: string }
 *         description: { type: string }
 *         status: { type: string, enum: [TODO, IN_PROGRESS, DONE, BLOCKED] }
 *         priority: { type: string, enum: [LOW, MEDIUM, HIGH, URGENT] }
 *         dueDate: { type: string, format: date-time }
 *         stageId: { type: string, format: uuid }
 */

/**
 * @swagger
 * /v1/tasks:
 *   get:
 *     tags: [Tasks]
 *     summary: List tasks (scoped to what the caller may see)
 *     parameters:
 *       - in: query
 *         name: stageId
 *         schema: { type: string, format: uuid }
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [TODO, IN_PROGRESS, DONE, BLOCKED] }
 *       - in: query
 *         name: priority
 *         schema: { type: string, enum: [LOW, MEDIUM, HIGH, URGENT] }
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Paginated list of tasks. }
 *   post:
 *     tags: [Tasks]
 *     summary: Create a task on an internship (ADMIN, or its assigned ENCADRANT)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CreateTaskInput' }
 *     responses:
 *       201: { description: Task created. }
 *       403: { description: Stagiaires cannot create tasks. }
 */
router.get('/', listTasksValidator, validate, taskController.list);
router.post('/', createTaskValidator, validate, taskController.create);

/**
 * @swagger
 * /v1/tasks/{id}:
 *   get:
 *     tags: [Tasks]
 *     summary: Get a task, including its change history
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Task found (with `history`). }
 *       404: { description: Task not found. }
 *   put:
 *     tags: [Tasks]
 *     summary: Update a task (ADMIN/ENCADRANT can edit any field; STAGIAIRE may only update status/progress)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Task updated. }
 *       404: { description: Task not found. }
 *   delete:
 *     tags: [Tasks]
 *     summary: Delete a task (ADMIN, or its assigned ENCADRANT)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200: { description: Task deleted. }
 *       403: { description: Stagiaires cannot delete tasks. }
 *       404: { description: Task not found. }
 */
router.get('/:id', idParamValidator, validate, taskController.getById);
router.put('/:id', idParamValidator, updateTaskValidator, validate, taskController.update);
router.delete('/:id', idParamValidator, validate, taskController.remove);

module.exports = router;
