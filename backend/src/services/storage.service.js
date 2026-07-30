/**
 * storage.service.js
 * ------------------------------------------------------------------
 * Every Supabase Storage call goes through this file - no other
 * service touches `config/supabase.js` directly. That isolation
 * means swapping storage providers later (S3, local disk, ...) only
 * requires rewriting this one file.
 *
 * "Secure file access" (requirement) is implemented via short-lived
 * SIGNED URLs rather than making the bucket public: a caller must
 * first pass this API's own authorization check (see
 * report.service.js `getDownloadUrl`) before a signed URL is even
 * generated, and that URL then expires on its own.
 * ------------------------------------------------------------------
 */
const supabase = require('../config/supabase');
const config = require('../config/env');
const ApiError = require('../utils/ApiError');

function assertConfigured() {
  if (!supabase) {
    throw ApiError.internal('File storage is not configured on this server.');
  }
}

/**
 * @param {string} path - destination path inside the bucket, e.g. "reports/<stageId>/<uuid>-cv.pdf"
 * @param {Buffer} buffer
 * @param {string} contentType
 */
async function uploadFile(path, buffer, contentType) {
  assertConfigured();

  const { error } = await supabase.storage
    .from(config.supabase.storageBucket)
    .upload(path, buffer, { contentType, upsert: false });

  if (error) throw ApiError.internal(`File upload failed: ${error.message}`);
  return path;
}

/**
 * Generates a time-limited signed URL - the file is never served
 * directly from a public bucket URL.
 * @param {string} path
 * @param {number} [expiresInSeconds=300]
 */
async function getSignedUrl(path, expiresInSeconds = 300) {
  assertConfigured();

  const { data, error } = await supabase.storage
    .from(config.supabase.storageBucket)
    .createSignedUrl(path, expiresInSeconds);

  if (error) throw ApiError.internal(`Could not generate a download link: ${error.message}`);
  return data.signedUrl;
}

async function deleteFile(path) {
  assertConfigured();

  const { error } = await supabase.storage.from(config.supabase.storageBucket).remove([path]);
  if (error) throw ApiError.internal(`File deletion failed: ${error.message}`);
}

module.exports = { uploadFile, getSignedUrl, deleteFile };
