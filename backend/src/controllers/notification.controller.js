/**
 * notification.controller.js
 * ------------------------------------------------------------------
 * Thin HTTP layer for `/api/v1/notifications`.
 * ------------------------------------------------------------------
 */
const notificationService = require('../services/notification.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const HTTP_STATUS = require('../constants/httpStatus');

const list = asyncHandler(async (req, res) => {
  const { items, meta } = await notificationService.listMyNotifications(req.query, req.user);
  new ApiResponse(HTTP_STATUS.OK, items, 'Success', meta).send(res);
});

const markAsRead = asyncHandler(async (req, res) => {
  const notification = await notificationService.markAsRead(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, notification, 'Notification marked as read.').send(res);
});

const markAllAsRead = asyncHandler(async (req, res) => {
  const result = await notificationService.markAllAsRead(req.user);
  new ApiResponse(HTTP_STATUS.OK, result, 'All notifications marked as read.').send(res);
});

const broadcast = asyncHandler(async (req, res) => {
  const result = await notificationService.broadcastNotification(req.body);
  new ApiResponse(HTTP_STATUS.CREATED, result, 'Notification broadcast successfully.').send(res);
});

module.exports = { list, markAsRead, markAllAsRead, broadcast };
