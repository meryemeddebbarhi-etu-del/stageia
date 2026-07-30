/**
 * env.js
 * ------------------------------------------------------------------
 * Single source of truth for environment configuration.
 *
 * Why this file exists:
 *  - Reading `process.env.X` directly across the codebase is fragile:
 *    typos silently return `undefined`, and there is no single place
 *    to see what configuration the app actually needs.
 *  - This module loads `.env` once, validates that every REQUIRED
 *    variable is present, and exports a single frozen `config` object
 *    with sane types (numbers as numbers, arrays as arrays, etc.).
 *  - Every other file imports `config` from here - never `process.env`
 *    directly. That makes the app's configuration surface explicit
 *    and testable.
 * ------------------------------------------------------------------
 */

const dotenv = require('dotenv');
const path = require('path');

// Load the .env file from the backend root, regardless of cwd.
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const REQUIRED_IN_PRODUCTION = [
  'DATABASE_URL',
  'DIRECT_URL',
  'JWT_ACCESS_SECRET',
  'JWT_REFRESH_SECRET',
];

const nodeEnv = process.env.NODE_ENV || 'development';

const config = Object.freeze({
  env: nodeEnv,
  isProduction: nodeEnv === 'production',
  isDevelopment: nodeEnv === 'development',
  isTest: nodeEnv === 'test',

  app: {
    port: parseInt(process.env.PORT, 10) || 4000,
    apiPrefix: process.env.API_PREFIX || '/api',
  },

  database: {
    url: process.env.DATABASE_URL,
    directUrl: process.env.DIRECT_URL,
  },

  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET,
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  },

  security: {
    bcryptSaltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS, 10) || 10,
    corsOrigins: (process.env.CORS_ORIGIN || 'http://localhost:5173')
      .split(',')
      .map((origin) => origin.trim()),
    rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 15 * 60 * 1000,
    rateLimitMax: parseInt(process.env.RATE_LIMIT_MAX, 10) || 100,
    cookieSecret: process.env.COOKIE_SECRET || 'dev_cookie_secret',
  },

  supabase: {
    url: process.env.SUPABASE_URL,
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
    storageBucket: process.env.SUPABASE_STORAGE_BUCKET || 'stageia-files',
  },

  openai: {
    apiKey: process.env.OPENAI_API_KEY,
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
  },

  uploads: {
    maxFileSizeMb: parseInt(process.env.MAX_FILE_SIZE_MB, 10) || 10,
  },
});

/**
 * Fail fast: if the app is started in production without a required
 * variable, we want a clear crash at boot time - not a confusing
 * runtime error three requests later.
 */
function validateConfig() {
  if (!config.isProduction) return;

  const missing = REQUIRED_IN_PRODUCTION.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    // eslint-disable-next-line no-console
    console.error(`[FATAL] Missing required environment variables: ${missing.join(', ')}`);
    process.exit(1);
  }
}

validateConfig();

module.exports = config;
