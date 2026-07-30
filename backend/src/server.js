/**
 * server.js
 * ------------------------------------------------------------------
 * The actual process entry point (referenced by `npm run dev` /
 * `npm start` and by `main` in package.json). Responsibilities:
 *   1. Verify the database is reachable BEFORE accepting traffic.
 *   2. Start the HTTP server.
 *   3. Register global safety nets (uncaught exceptions, unhandled
 *      promise rejections) and graceful shutdown on SIGINT/SIGTERM
 *      (used by Render when redeploying) so in-flight requests and
 *      the Prisma connection pool are closed cleanly.
 * ------------------------------------------------------------------
 */
const app = require('./app');
const config = require('./config/env');
const logger = require('./utils/logger');
const { checkDatabaseConnection, disconnectDatabase } = require('./config/database');

let server;

async function startServer() {
  try {
    await checkDatabaseConnection();
    logger.info('Database connection established (Supabase PostgreSQL).');
  } catch (err) {
    logger.error('Failed to connect to the database. Check DATABASE_URL / DIRECT_URL.', err);
    process.exit(1);
  }

  server = app.listen(config.app.port, () => {
    logger.info(`StageIA API running in "${config.env}" mode on port ${config.app.port}`);
    logger.info(`Swagger docs available at http://localhost:${config.app.port}/api-docs`);
  });
}

async function shutdown(signal) {
  logger.info(`${signal} received. Shutting down gracefully...`);
  if (server) {
    server.close(async () => {
      await disconnectDatabase();
      logger.info('HTTP server and database connections closed. Bye.');
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled Promise Rejection:', reason);
  // Let the process crash intentionally - a supervisor (Render/nodemon)
  // will restart it. Swallowing this would leave the app in an
  // unknown state.
  process.exit(1);
});

process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception:', err);
  process.exit(1);
});

startServer();
