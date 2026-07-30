/**
 * fileTypes.js
 * ------------------------------------------------------------------
 * Whitelist of MIME types accepted by upload endpoints (reports and
 * deliverables): PDF, Word documents, and common image formats.
 * ------------------------------------------------------------------
 */
const ALLOWED_MIME_TYPES = Object.freeze([
  'application/pdf',
  'application/msword', // .doc
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
  'image/png',
  'image/jpeg',
  'image/webp',
]);

module.exports = { ALLOWED_MIME_TYPES };
