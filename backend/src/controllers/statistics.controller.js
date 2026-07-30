/**
 * statistics.controller.js
 * ------------------------------------------------------------------
 * Thin HTTP layer for `/api/v1/statistics`.
 * ------------------------------------------------------------------
 */
const statisticsService = require('../services/statistics.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const HTTP_STATUS = require('../constants/httpStatus');

const getDashboard = asyncHandler(async (req, res) => {
  const stats = await statisticsService.getDashboardStatistics();
  new ApiResponse(HTTP_STATUS.OK, stats, 'Success').send(res);
});

module.exports = { getDashboard };
