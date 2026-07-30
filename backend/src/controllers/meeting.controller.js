/**
 * meeting.controller.js
 * ------------------------------------------------------------------
 * Thin HTTP layer for `/api/v1/meetings`.
 * ------------------------------------------------------------------
 */
const meetingService = require('../services/meeting.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const HTTP_STATUS = require('../constants/httpStatus');

const list = asyncHandler(async (req, res) => {
  const { items, meta } = await meetingService.listMeetings(req.query, req.user);
  new ApiResponse(HTTP_STATUS.OK, items, 'Success', meta).send(res);
});

const getById = asyncHandler(async (req, res) => {
  const meeting = await meetingService.getMeetingById(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, meeting, 'Success').send(res);
});

const create = asyncHandler(async (req, res) => {
  const meeting = await meetingService.createMeeting(req.body, req.user);
  new ApiResponse(HTTP_STATUS.CREATED, meeting, 'Meeting scheduled successfully.').send(res);
});

const update = asyncHandler(async (req, res) => {
  const meeting = await meetingService.updateMeeting(req.params.id, req.body, req.user);
  new ApiResponse(HTTP_STATUS.OK, meeting, 'Meeting updated successfully.').send(res);
});

const cancel = asyncHandler(async (req, res) => {
  const meeting = await meetingService.cancelMeeting(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, meeting, 'Meeting cancelled successfully.').send(res);
});

const addNotes = asyncHandler(async (req, res) => {
  const meeting = await meetingService.addNotes(req.params.id, req.body.notes, req.user);
  new ApiResponse(HTTP_STATUS.OK, meeting, 'Meeting notes saved and meeting marked completed.').send(res);
});

const updateParticipants = asyncHandler(async (req, res) => {
  const meeting = await meetingService.updateParticipants(req.params.id, req.body.participantUserIds, req.user);
  new ApiResponse(HTTP_STATUS.OK, meeting, 'Participants updated successfully.').send(res);
});

const remove = asyncHandler(async (req, res) => {
  await meetingService.deleteMeeting(req.params.id, req.user);
  new ApiResponse(HTTP_STATUS.OK, null, 'Meeting deleted successfully.').send(res);
});

module.exports = { list, getById, create, update, cancel, addNotes, updateParticipants, remove };
