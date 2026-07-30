/**
 * app.js
 * ------------------------------------------------------------------
 * Builds and configures the Express application. Deliberately
 * separated from `server.js` (which only starts the HTTP listener)
 * so the app instance can be imported by automated tests (e.g. with
 * supertest) without actually opening a network port.
 *
 * Middleware order matters and is documented inline below.
 * ------------------------------------------------------------------
 */
require('express-async-errors'); // safety net - must be required before routes are defined

const express = require('express');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');

const config = require('./config/env');
const swaggerSpec = require('./config/swagger');
const { helmetMiddleware, corsMiddleware, rateLimiter } = require('./middlewares/security.middleware');
const { notFoundHandler, errorHandler } = require('./middlewares/error.middleware');
const routes = require('./routes');
const logger = require('./utils/logger');

const app = express();

// Render/hosted environments sit behind a reverse proxy; this makes
// `req.ip` and `secure` cookies work correctly, and is required for
// express-rate-limit to see the real client IP.
app.set('trust proxy', 1);

// ---------- 1. Security headers (as early as possible) ----------
app.use(helmetMiddleware);
app.use(corsMiddleware);

// ---------- 2. Body & cookie parsing ----------
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser(config.security.cookieSecret));
app.use(compression());

// ---------- 3. HTTP request logging ----------
app.use(morgan(config.isDevelopment ? 'dev' : 'combined', { stream: logger.stream }));

// ---------- 4. Rate limiting (applied to all API routes) ----------
app.use(config.app.apiPrefix, rateLimiter);

// ---------- 5. API documentation ----------
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customSiteTitle: 'StageIA API Docs',
}));
app.get('/api-docs.json', (req, res) => res.json(swaggerSpec));

// ---------- 6. Feature routes ----------
app.use(config.app.apiPrefix, routes);

// ---------- 7. 404 + central error handler (must be LAST) ----------
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
