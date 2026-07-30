/**
 * report.service.js
 * ------------------------------------------------------------------
 * Business logic for reports & deliverables. Orchestrates the upload
 * flow (validate access -> push bytes to Supabase Storage -> persist
 * metadata row) and the review workflow (ADMIN/ENCADRANT validate or
 * reject a submission). Downloads never expose a raw storage URL -
 * `getDownloadUrl` re-checks authorization on every call and only
 * then asks storage.service.js for a short-lived signed URL.
 * ------------------------------------------------------------------
 */
const { v4: uuidv4 } = require('uuid');
const reportRepository = require('../repositories/report.repository');
const stageRepository = require('../repositories/stage.repository');
const stagiaireRepository = require('../repositories/stagiaire.repository');
const encadrantRepository = require('../repositories/encadrant.repository');
const storageService = require('./storage.service');
const { assertCanAccessStage } = require('../utils/stageAccess.util');
const { getPaginationParams, buildPaginationMeta } = require('../utils/pagination.util');
const ApiError = require('../utils/ApiError');
const { ROLES } = require('../constants/roles');
const { REPORT_TYPE } = require('../constants/reportEnums');

function sanitizeFileName(name) {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_');
}

async function uploadReport(payload, file, requestingUser) {
  if (!file) throw ApiError.badRequest('A file is required.');

  const stage = await stageRepository.findById(payload.stageId);
  if (!stage) throw ApiError.badRequest('The specified internship does not exist.');
  await assertCanAccessStage(stage, requestingUser, 'reports');

  const storagePath = `reports/${payload.stageId}/${uuidv4()}-${sanitizeFileName(file.originalname)}`;
  await storageService.uploadFile(storagePath, file.buffer, file.mimetype);

  return reportRepository.create({
    title: payload.title,
    type: payload.type || REPORT_TYPE.WEEKLY,
    storagePath,
    fileName: file.originalname,
    fileSize: file.size,
    mimeType: file.mimetype,
    stageId: payload.stageId,
    submittedById: requestingUser.id,
  });
}

async function resolveScopedStageIds(requestingUser) {
  if (requestingUser.role === ROLES.STAGIAIRE) {
    const stagiaire = await stagiaireRepository.findByUserId(requestingUser.id);
    return stagiaire ? stageRepository.findIdsByStagiaireId(stagiaire.id) : ['__none__'];
  }
  if (requestingUser.role === ROLES.ENCADRANT) {
    const encadrant = await encadrantRepository.findByUserId(requestingUser.id);
    if (!encadrant) return ['__none__'];
    const stages = await stageRepository.findAll({ encadrantId: encadrant.id }, { skip: 0, take: 1000 });
    return stages.map((s) => s.id);
  }
  return null; // ADMIN: unrestricted
}

async function listReports(query, requestingUser) {
  const { page, limit, skip, take } = getPaginationParams(query);
  const filters = { status: query.status, type: query.type };

  if (query.stageId) {
    filters.stageId = query.stageId;
  } else {
    const scopedStageIds = await resolveScopedStageIds(requestingUser);
    if (scopedStageIds) filters.stageId = scopedStageIds;
  }

  const [items, total] = await Promise.all([
    reportRepository.findAll(filters, { skip, take, sortBy: query.sortBy, sortOrder: query.sortOrder }),
    reportRepository.count(filters),
  ]);

  return { items, meta: buildPaginationMeta(total, page, limit) };
}

async function getReportById(id, requestingUser) {
  const report = await reportRepository.findById(id);
  if (!report) throw ApiError.notFound('Report not found.');
  await assertCanAccessStage(report.stage, requestingUser, 'reports');
  return report;
}

/**
 * Re-validates access, then asks storage.service.js for a signed URL
 * valid for 5 minutes - "secure file access" means the caller must
 * pass THIS check every time, not that the file is merely obscure.
 */
async function getDownloadUrl(id, requestingUser) {
  const report = await getReportById(id, requestingUser);
  const url = await storageService.getSignedUrl(report.storagePath, 300);
  return { url, fileName: report.fileName, expiresInSeconds: 300 };
}

/**
 * ADMIN/ENCADRANT only: moves a report to VALIDATED or REJECTED with
 * an optional review comment.
 */
async function reviewReport(id, { status, reviewComment }, requestingUser) {
  if (requestingUser.role === ROLES.STAGIAIRE) {
    throw ApiError.forbidden('Stagiaires cannot review reports.');
  }

  const report = await reportRepository.findById(id);
  if (!report) throw ApiError.notFound('Report not found.');
  await assertCanAccessStage(report.stage, requestingUser, 'reports');

  return reportRepository.updateStatus(id, { status, reviewComment, reviewedById: requestingUser.id });
}

/**
 * ADMIN, or the original submitter, may delete a report - removing
 * both the DB row and the underlying file so the two never drift.
 */
async function deleteReport(id, requestingUser) {
  const report = await reportRepository.findById(id);
  if (!report) throw ApiError.notFound('Report not found.');
  await assertCanAccessStage(report.stage, requestingUser, 'reports');

  if (requestingUser.role !== ROLES.ADMIN && report.submittedById !== requestingUser.id) {
    throw ApiError.forbidden('You can only delete reports you submitted yourself.');
  }

  await storageService.deleteFile(report.storagePath);
  await reportRepository.remove(id);
}

module.exports = { uploadReport, listReports, getReportById, getDownloadUrl, reviewReport, deleteReport };
