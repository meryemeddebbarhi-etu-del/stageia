/**
 * routes/v1/index.js
 * ------------------------------------------------------------------
 * Aggregates every v1 feature router. Mounted by src/routes/index.js
 * at `/v1`, so combined with the global `/api` prefix, auth ends up
 * at `/api/v1/auth/*` - matching the frontend's expected contract.
 * ------------------------------------------------------------------
 */
const { Router } = require('express');
const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const stagiaireRoutes = require('./stagiaire.routes');
const encadrantRoutes = require('./encadrant.routes');
const cohorteRoutes = require('./cohorte.routes');
const statisticsRoutes = require('./statistics.routes');
const stageRoutes = require('./stage.routes');
const taskRoutes = require('./task.routes');
const milestoneRoutes = require('./milestone.routes');
const meetingRoutes = require('./meeting.routes');
const reportRoutes = require('./report.routes');
const notificationRoutes = require('./notification.routes');
const gitRoutes = require('./git.routes');

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/stagiaires', stagiaireRoutes);
router.use('/encadrants', encadrantRoutes);
router.use('/cohortes', cohorteRoutes);
router.use('/statistics', statisticsRoutes);
router.use('/stages', stageRoutes);
router.use('/tasks', taskRoutes);
router.use('/milestones', milestoneRoutes);
router.use('/meetings', meetingRoutes);
router.use('/reports', reportRoutes);
router.use('/notifications', notificationRoutes);
router.use('/git', gitRoutes);

// Module 9: router.use('/ai', aiRoutes);
// Module 11: router.use('/search', searchRoutes);

module.exports = router;
