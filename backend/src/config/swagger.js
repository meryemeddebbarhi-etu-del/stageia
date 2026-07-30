/**
 * swagger.js
 * ------------------------------------------------------------------
 * Builds the OpenAPI specification for the StageIA API using
 * swagger-jsdoc. Every route file will document its endpoints with
 * `@swagger` JSDoc blocks (see routes/health.routes.js for the first
 * example); this file scans those comments and assembles them into
 * one spec, served by swagger-ui-express at GET /api-docs.
 *
 * Why this file exists:
 *  - Keeps documentation next to the code that implements it (in the
 *    route files), instead of a separate hand-maintained YAML file
 *    that drifts out of sync.
 *  - Gives the frontend team (and graders) an interactive, always
 *    up-to-date reference of every endpoint, its payloads and its
 *    responses.
 * ------------------------------------------------------------------
 */

const swaggerJSDoc = require('swagger-jsdoc');
const config = require('./env');

const swaggerDefinition = {
  openapi: '3.0.3',
  info: {
    title: 'StageIA API',
    version: '1.0.0',
    description:
      'REST API for StageIA - the internal internship management platform of IAAI Academy. ' +
      'Handles authentication, internships, tasks, milestones, Git integration, meetings, ' +
      'reports, evaluations, notifications, AI summaries, statistics and file uploads.',
    contact: {
      name: 'IAAI Academy - StageIA Project',
    },
  },
  servers: [
    {
      url: `http://localhost:${config.app.port}${config.app.apiPrefix}`,
      description: 'Local development server',
    },
    {
      url: `https://api.stageia.onrender.com${config.app.apiPrefix}`,
      description: 'Production server (Render)',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'JWT access token obtained from POST /auth/login',
      },
    },
    schemas: {
      ApiError: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          message: { type: 'string', example: 'Resource not found' },
          errors: {
            type: 'array',
            items: { type: 'object' },
            nullable: true,
          },
        },
      },
    },
  },
  // Every route can be protected by default; individual public routes
  // (e.g. /auth/login, /health) override this in their own JSDoc block.
  security: [{ bearerAuth: [] }],
  tags: [
    { name: 'Health', description: 'System health and readiness checks' },
    { name: 'Auth', description: 'Authentication, JWT access/refresh tokens, RBAC' },
    { name: 'Users', description: 'User & role management (later module)' },
    { name: 'Stages', description: 'Internship management: CRUD, assignment, status, timeline' },
    { name: 'Tasks', description: 'Task tracking within an internship, with change history' },
    { name: 'Milestones', description: 'Milestone/checkpoint tracking within an internship' },
    { name: 'Meetings', description: 'Meeting scheduling, notes, and participants' },
    { name: 'Reports', description: 'Report/deliverable upload, review workflow, and secure download' },
    { name: 'Evaluations', description: 'Evaluations (future module - not yet implemented)' },
    { name: 'Files', description: 'File uploads via Supabase Storage (see Reports)' },
    { name: 'Statistics', description: 'Dashboard statistics and activity overview' },
    { name: 'Notifications', description: 'In-app notifications, read state, and ADMIN broadcast' },
    { name: 'Git', description: 'GitHub repository linking and commit history (sync is a documented placeholder)' },
  ],
};

const options = {
  swaggerDefinition,
  // Scans every route (and later, docs/*.js) file for @swagger JSDoc blocks.
  apis: ['./src/routes/*.js', './src/routes/**/*.js', './src/docs/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
