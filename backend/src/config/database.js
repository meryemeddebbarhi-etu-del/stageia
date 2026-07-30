/**
 * database.js
 * ------------------------------------------------------------------
 * Owns the single PrismaClient instance used by the whole application.
 *
 * Why this file exists:
 *  - PrismaClient manages a connection pool internally. Creating more
 *    than one instance (e.g. one per repository) wastes connections
 *    and can exhaust Supabase's pooled connection limit.
 *  - Repositories (Module 2+) will simply `require('../config/database')`
 *    and reuse this single, shared client - this is the standard
 *    Prisma singleton pattern for Node.js/Express apps.
 *  - Centralizing it here also gives us one place to configure query
 *    logging and one place to handle graceful disconnects.
 * ------------------------------------------------------------------
 */

const { PrismaClient } = require('@prisma/client');
const config = require('./env');

const logLevels = config.isDevelopment
  ? ['query', 'info', 'warn', 'error']
  : ['warn', 'error'];

const prisma = new PrismaClient({
  log: logLevels,
  datasources: {
    db: { url: config.database.url },
  },
});

/**
 * Simple connectivity check used by the health-check endpoint and
 * at server boot, so a bad DATABASE_URL fails loudly instead of
 * surfacing as a mysterious 500 on the first real request.
 *
 * Retries with exponential backoff so Supabase free-tier databases
 * have time to wake from cold start (which can take 5-15 s).
 */
const MAX_RETRIES = 8;
const INITIAL_DELAY_MS = 1000;

async function checkDatabaseConnection() {
  let lastError;
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      return;
    } catch (err) {
      lastError = err;
      if (attempt < MAX_RETRIES) {
        const delay = INITIAL_DELAY_MS * 2 ** (attempt - 1);
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  }
  throw lastError;
}

/**
 * Gracefully close the Prisma connection pool. Called from
 * server.js on SIGINT/SIGTERM so Supabase connections are
 * released cleanly instead of being dropped.
 */
async function disconnectDatabase() {
  await prisma.$disconnect();
}

/**
 * Runs a callback inside a Prisma interactive transaction. Used by
 * services that must create/modify rows across more than one model
 * atomically - e.g. stagiaire.service.js creates a `User` AND its
 * `Stagiaire` profile together: if the second insert fails (e.g. a
 * duplicate CIN), the first is rolled back instead of leaving an
 * orphaned User with no profile.
 *
 * Repositories that support participating in a transaction accept an
 * optional `client` parameter (defaulting to the shared `prisma`
 * instance) - pass the `tx` given to your callback here to that
 * parameter to enlist the query in the same transaction.
 */
function transaction(callback) {
  return prisma.$transaction(callback);
}

module.exports = {
  prisma,
  checkDatabaseConnection,
  disconnectDatabase,
  transaction,
};
