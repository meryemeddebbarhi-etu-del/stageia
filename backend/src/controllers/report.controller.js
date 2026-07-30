/**
 * report.controller.js
 * ------------------------------------------------------------------
 * Thin HTTP layer for `/api/v1/reports`.
 * ------------------------------------------------------------------
 */
const reportService = require('../services/report.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const HTTP_STATUS = require('../constants/httpStatus');

const list = asyncHandler(async (req, res) => {
  const { items, meta } = await reportService.listReports(req.query, req.user);
  new ApiResponse(HTTP_STATUS.OK, items, 'Success', meta).send(res);
});

const getById = asyncHandler(async (req, res) => {
  const report = await reportService.getReportById(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, report, 'Success').send(res);
});

const upload = asyncHandler(async (req, res) => {
  const report = await reportService.uploadReport(req.body, req.file, req.user);
  new ApiResponse(HTTP_STATUS.CREATED, report, 'Report uploaded successfully.').send(res);
});

const download = asyncHandler(async (req, res) => {
  const result = await reportService.getDownloadUrl(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, result, 'Success').send(res);
});

const review = asyncHandler(async (req, res) => {
  const report = await reportService.reviewReport(req.params.id, req.body, req.user);
  new ApiResponse(HTTP_STATUS.OK, report, 'Report reviewed successfully.').send(res);
});

const remove = asyncHandler(async (req, res) => {
  await reportService.deleteReport(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, null, 'Report deleted successfully.').send(res);
});

module.exports = { list, getById, upload, download, review, remove };
