/**
 * security.middleware.js
 * ------------------------------------------------------------------
 * Groups every "perimeter" security concern in one file:
 *   - helmet: sets protective HTTP headers (XSS, sniffing, etc.)
 *   - cors: restricts which frontend origins may call this API
 *   - rateLimiter: throttles abusive/looping clients
 *
 * Why grouped together: these three all answer the same question
 * ("who is allowed to talk to this API, and how much"), so app.js
 * can apply them as one readable block instead of scattering raw
 * `helmet()`/`cors()` calls inline.
 * ------------------------------------------------------------------
 */
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const config = require('../config/env');
const ApiError = require('../utils/ApiError');

/**
 * Helmet with sane defaults. `crossOriginResourcePolicy` is relaxed
 * so uploaded files served from this API (Module 11) can be embedded
 * by the React frontend running on a different origin.
 */
const helmetMiddleware = helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
});

/**
 * CORS is locked down to the explicit origins listed in CORS_ORIGIN
 * (comma-separated in .env) - typically the local Vite dev server and
 * the deployed Vercel frontend. `credentials: true` is required
 * because the refresh token is delivered as an httpOnly cookie
 * (Module 3).
 */
const corsMiddleware = cors({
  origin(origin, callback) {
    // Allow non-browser tools (curl, Postman, server-to-server) with no origin header.
    if (!origin || config.security.corsOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new ApiError(403, `Origin '${origin}' is not allowed by CORS`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});

/**
 * Global rate limiter applied to every /api request. Sensitive routes
 * (e.g. POST /auth/login) will get a stricter, dedicated limiter of
 * their own in Module 3 - this one is the general-purpose safety net.
 */
const rateLimiter = rateLimit({
  windowMs: config.security.rateLimitWindowMs,
  max: config.security.rateLimitMax,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests, please try again later.',
  },
});

/**
 * Stricter limiter dedicated to credential-guessing-prone endpoints
 * (login, register). The global `rateLimiter` above is intentionally
 * generous for normal API usage; brute-forcing a password needs a
 * much tighter cap, applied per-route in routes/v1/auth.routes.js.
 */
const authRateLimiter = rateLimit({
  windowMs: config.security.rateLimitWindowMs,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again later.',
  },
});

module.exports = { helmetMiddleware, corsMiddleware, rateLimiter, authRateLimiter };
