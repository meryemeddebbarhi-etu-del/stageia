/**
 * supabase.js
 * ------------------------------------------------------------------
 * Singleton Supabase client used ONLY for Supabase Storage (file
 * uploads/downloads) - the database itself is accessed exclusively
 * through Prisma (see config/database.js), never through this
 * client, to keep one query layer for relational data.
 *
 * Initialized with the SERVICE ROLE key (server-side only, never
 * exposed to the frontend) so the backend can read/write the storage
 * bucket regardless of Supabase Row Level Security policies - access
 * control for files is enforced by THIS API (see report.service.js),
 * not by Supabase itself.
 * ------------------------------------------------------------------
 */
const { createClient } = require('@supabase/supabase-js');
const config = require('./env');
const logger = require('../utils/logger');

let supabase = null;

if (config.supabase.url && config.supabase.serviceRoleKey) {
  supabase = createClient(config.supabase.url, config.supabase.serviceRoleKey, {
    auth: { persistSession: false },
  });
} else {
  // Allows the rest of the app (and its tests) to boot without
  // Supabase Storage configured - file upload endpoints will fail
  // with a clear error instead of the whole server crashing at boot.
  logger.warn('SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not set - file upload endpoints will be unavailable.');
}

module.exports = supabase;
