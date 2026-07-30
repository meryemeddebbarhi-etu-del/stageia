/**
 * task.controller.js
 * ------------------------------------------------------------------
 * Thin HTTP layer for `/api/v1/tasks`.
 * ------------------------------------------------------------------
 */
const taskService = require('../services/task.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const HTTP_STATUS = require('../constants/httpStatus');

const list = asyncHandler(async (req, res) => {
  const { items, meta } = await taskService.listTasks(req.query, req.user);
  new ApiResponse(HTTP_STATUS.OK, items, 'Success', meta).send(res);
});

const getById = asyncHandler(async (req, res) => {
  const task = await taskService.getTaskById(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, task, 'Success').send(res);
});

const create = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(req.body, req.user);
  new ApiResponse(HTTP_STATUS.CREATED, task, 'Task created successfully.').send(res);
});

const update = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(req.params.id, req.body, req.user);
  new ApiResponse(HTTP_STATUS.OK, task, 'Task updated successfully.').send(res);
});

const remove = asyncHandler(async (req, res) => {
  await taskService.deleteTask(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, null, 'Task deleted successfully.').send(res);
});

module.exports = { list, getById, create, update, remove };
