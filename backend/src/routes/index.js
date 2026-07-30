/**
 * routes/index.js
 * ------------------------------------------------------------------
 * The single entry point that aggregates every feature router and
 * mounts it under the API prefix (/api). `app.js` only ever imports
 * THIS file, never individual route files directly.
 *
 * Why this matters for future modules: adding a new feature (e.g.
 * Module 4 - Stages) will only require:
 *   1. creating src/routes/stage.routes.js
 *   2. adding one line here: router.use('/stages', stageRoutes)
 * ------------------------------------------------------------------
 */
const { Router } = require('express');
const healthRoutes = require('./health.routes');
const v1Routes = require('./v1');

const router = Router();

// Unversioned: infrastructure endpoint used by uptime monitors/Render,
// not a business feature - kept out of /v1 on purpose.
router.use('/', healthRoutes);

// Versioned business API: everything here resolves under /api/v1/...
router.use('/v1', v1Routes);

// Fallback/direct API routing to support frontend calling endpoints directly under /api/...
router.use('/', v1Routes);

module.exports = router;
