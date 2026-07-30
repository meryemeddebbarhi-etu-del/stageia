/**
 * user.controller.js
 * ------------------------------------------------------------------
 * Thin HTTP layer for `/api/v1/users`. Every handler: extract input
 * -> call user.service -> shape ApiResponse. No business rules here.
 * ------------------------------------------------------------------
 */
const userService = require('../services/user.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const HTTP_STATUS = require('../constants/httpStatus');

const list = asyncHandler(async (req, res) => {
  const { items, meta } = await userService.listUsers(req.query);
  new ApiResponse(HTTP_STATUS.OK, items, 'Success', meta).send(res);
});

const getById = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.params.id);
  new ApiResponse(HTTP_STATUS.OK, user, 'Success').send(res);
});

const create = asyncHandler(async (req, res) => {
  const user = await userService.createUser(req.body);
  new ApiResponse(HTTP_STATUS.CREATED, user, 'User created successfully.').send(res);
});

const update = asyncHandler(async (req, res) => {
  const user = await userService.updateUser(req.params.id, req.body);
  new ApiResponse(HTTP_STATUS.OK, user, 'User updated successfully.').send(res);
});

const remove = asyncHandler(async (req, res) => {
  await userService.softDeleteUser(req.params.id, req.user.id);
  new ApiResponse(HTTP_STATUS.OK, null, 'User deleted successfully.').send(res);
});

module.exports = { list, getById, create, update, remove };
