# StageIA — Backend

REST API for **StageIA**, the internal internship management platform of IAAI Academy.
Built with Node.js, Express, Prisma ORM and PostgreSQL (Supabase).

This backend is designed to plug directly into the existing React frontend's
`src/services/api.js` Axios instance, which reads its base URL from
`VITE_API_URL` (e.g. `http://localhost:4000/api`).

## Module 1 — What's included

- Clean, layered folder structure (`controllers / services / repositories / ...`)
- Express app with Helmet, CORS, rate limiting, Morgan, compression
- Centralized environment configuration (`src/config/env.js`)
- Prisma Client singleton wired to Supabase PostgreSQL
- Central error handler + custom `ApiError` / `ApiResponse`
- Swagger/OpenAPI docs served at `/api-docs`
- `GET /api/health` endpoint (checks API + database)

## Module 2 — Authentication & Authorization

- Prisma models: `Role` enum, `User`, `RefreshToken`
- `POST /api/v1/auth/register`, `/login`, `/logout`, `/refresh`, `GET /me`
- bcrypt password hashing, JWT access + refresh tokens (rotation + reuse detection)
- `authenticateJWT` / `authorizeRoles` middleware (RBAC foundation)
- express-validator on every input endpoint
- Full Swagger documentation for every auth endpoint

Run `npm run prisma:migrate` after configuring `.env` to create the `users` and
`refresh_tokens` tables in Supabase.

Business feature modules (Stages, Tasks, Milestones, ...) arrive next.

## Module 3 — User Management (Administration)

- Prisma models: `Cohorte`, `Stagiaire`, `Encadrant` (+ `User.deletedAt` for soft delete)
- `POST/GET/PUT/DELETE /api/v1/users` (ADMIN only)
- `POST/GET/PUT /api/v1/stagiaires`, `PUT /:id/cohorte`, `PUT /:id/encadrant`
- `POST/GET/PUT /api/v1/encadrants`, `GET /:id/stagiaires`, `PUT /:id/assign`
- `POST/GET/PUT/DELETE /api/v1/cohortes`, `GET /:id/stagiaires`
- `GET /api/v1/statistics/dashboard` (ADMIN only)
- Pagination, sorting, search-by-name/email/CIN, filter-by-role/cohort on every list endpoint
- Role-based + ownership-based authorization (ADMIN / assigned ENCADRANT / self STAGIAIRE)

Run `npm run prisma:migrate` again after pulling this module to add the
`cohortes`, `stagiaires`, and `encadrants` tables (and the new `users.deletedAt`
column) to Supabase.

## Getting started

```bash
cd backend
cp .env.example .env      # then fill in your Supabase credentials
npm install
npm run prisma:generate
npm run dev
```

The API starts on `http://localhost:4000` (configurable via `PORT`).

- Health check: `GET http://localhost:4000/api/health`
- Swagger UI: `http://localhost:4000/api-docs`

## Environment variables

See [`.env.example`](./.env.example) for the full list, including:
- Supabase PostgreSQL connection strings (`DATABASE_URL`, `DIRECT_URL`)
- JWT access/refresh secrets
- CORS allowed origins (must include your Vite dev URL and Vercel domain)
- Supabase Storage and OpenAI credentials (used in later modules)

## Project structure

```
backend/
├── prisma/
│   └── schema.prisma        # datasource + generator (models added in Module 2)
├── src/
│   ├── config/               # env, database (Prisma), swagger
│   ├── constants/             # roles, HTTP status codes
│   ├── controllers/           # (Module 2+) request/response glue
│   ├── docs/                  # (optional) extra swagger JSDoc files
│   ├── middlewares/            # security, central error handler
│   ├── repositories/          # (Module 2+) Prisma queries only
│   ├── routes/                 # health.routes.js, index.js
│   ├── services/               # (Module 2+) business logic
│   ├── uploads/                 # local dev file storage (gitignored)
│   ├── utils/                    # ApiError, ApiResponse, asyncHandler, logger
│   ├── validators/               # (Module 2+) express-validator schemas
│   ├── app.js                     # Express app (no listener - testable)
│   └── server.js                   # process entry point
├── .env.example
├── nodemon.json
└── package.json
```
