/**
 * upload.middleware.js
 * ------------------------------------------------------------------
 * Multer configuration for report/deliverable uploads. Uses memory
 * storage (not disk) because the file's final destination is
 * Supabase Storage (see storage.service.js) - buffering on disk
 * first would be a pointless extra step and would not survive
 * Render's ephemeral filesystem across deploys anyway.
 *
 * File type and size are validated here at the transport layer
 * (before any bytes reach a service); `report.validator.js` then
 * separately validates the accompanying form fields (title, type).
 * ------------------------------------------------------------------
 */
const multer = require('multer');
const config = require('../config/env');
const { ALLOWED_MIME_TYPES } = require('../constants/fileTypes');
const ApiError = require('../utils/ApiError');

const storage = multer.memoryStorage();

function fileFilter(req, file, cb) {
  if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    return cb(new Error(`Unsupported file type: ${file.mimetype}. Allowed: PDF, DOC, DOCX, PNG, JPEG, WEBP.`));
  }
  cb(null, true);
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: config.uploads.maxFileSizeMb * 1024 * 1024 },
});

/**
 * Wraps `upload.single(fieldName)` so any Multer error (unsupported
 * type from `fileFilter`, file too large, missing file) becomes a
 * proper `ApiError(400)` handled by the central error handler,
 * instead of Multer's raw error reaching the client unshaped.
 */
function single(fieldName) {
  const middleware = upload.single(fieldName);

  return (req, res, next) => {
    middleware(req, res, (err) => {
      if (err) return next(ApiError.badRequest(err.message));
      next();
    });
  };
}

module.exports = { single };
