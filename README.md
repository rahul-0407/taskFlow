# TaskFlow

A personal task management and time-tracking web application built as a Bun + Turborepo monorepo with React, Express, Prisma 7, and PostgreSQL (Neon).

---

## 1. Project Overview

TaskFlow helps individual users organize personal tasks, generate structured task titles and descriptions from natural-language notes (via Google Gemini AI with an optional local fallback parser), track active work with a persistent live timer, review historical time logs on a calendar and timeline, and analyze personal productivity metrics.

---

## 2. Live Demo

- **Frontend (Vercel):** *[task-flow-fawn-zeta](https://task-flow-fawn-zeta.vercel.app/)*
- **Backend API (Render):** *[taskflow-backend-0w7z](https://taskflow-backend-0w7z.onrender.com/)*
- **Health Check:** *[GET /api/health](https://taskflow-backend-0w7z.onrender.com/api/health)*

---

## 3. Test Credentials / Reviewer Registration

  email - user1@gmail.com
  password - 12345678

1. Navigate to `/signup` on the deployed frontend.
2. Enter a name, email address, and password (minimum 8 characters).
3. Submitting the form creates an isolated user account and signs you in automatically via an HTTP-only JWT cookie.

---

## 4. Features

- **Authentication**: User signup, login, logout, and session persistence via HTTP-only JWT cookies (`/login`, `/signup`, `/api/auth/*`).
- **Task Management**:
  - Create, read, update, and delete user-owned tasks (`PENDING`, `IN_PROGRESS`, `COMPLETED`).
  - Kanban board view (`/tasks`) and task detail view (`/tasks/:id`).
  - New tasks default to `PENDING` and automatically move to `IN_PROGRESS` when a timer starts.
- **AI-Powered Task Generation & Local Fallback**:
  - `POST /api/ai/suggest-task` integrates Google Gemini (`gemini-2.5-flash`) with structured JSON output + Zod validation.
  - Populates editable `title` and `description` fields in `TaskFormModal` without auto-creating the task.
  - Preserves user input on error and offers an explicit **Use Local Fallback** deterministic parser (`parseNaturalLanguageTask`), clearly labeled as non-AI.
- **Persistent Active Timer**:
  - Start and stop timers on individual tasks (`POST /api/tasks/:id/timer/start`, `POST /api/tasks/:id/timer/stop`).
  - Enforces at most one active timer per user at the database level (`TimeLog_one_active_timer_per_user_idx`).
  - Shared `ActiveTimerContext` keeps the live timer synchronized across all authenticated routes and page reloads.
- **Personal Productivity Dashboard (`/`)**:
  - Daily summary KPIs, active timer banner, and task overview backed by `/api/summary/daily` and `/api/tasks`.
- **Time-Tracking Calendar (`/calendar`)**:
  - Monthly calendar grid and daily timeline backed by persisted `TimeLog` records.
- **Personal Productivity Analytics (`/analytics`)**:
  - 30-day time-tracking bar chart, task status breakdown, and personal productivity metrics.
- **Time Logs (`/time-logs`)**:
  - Filterable, paginated history of persisted tracking sessions with interval-overlap date range filtering and full task filter support.
- **Settings (`/settings`)**:
  - Account profile details and session sign-out.

---

## 5. Screenshots

- ![Screenshot 1](docs/screenshots/Screenshot_20261206_040722.png)
- ![Screenshot 2](docs/screenshots/Screenshot_20261206_040729.png)
- ![Screenshot 3](docs/screenshots/Screenshot_20261206_040740.png)
- ![Screenshot 4](docs/screenshots/Screenshot_20261206_040751.png)
- ![Screenshot 5](docs/screenshots/Screenshot_20261206_040756.png)
- ![Screenshot 6](docs/screenshots/Screenshot_20261206_040801.png)

---

## 6. Technology Stack

- **Runtime & Package Manager**: Bun (`1.3.9`), Node.js (`>= 24` engines)
- **Monorepo & Task Runner**: Turborepo + Bun Workspaces
- **Frontend (`apps/web`)**: React 19, Vite 6, TypeScript, Tailwind CSS 3, React Router 7
- **Backend (`apps/backend`)**: Express 5, TypeScript (executed with Bun), Zod, `bcryptjs`, `jsonwebtoken`, `helmet`, `cors`, `express-rate-limit`
- **AI Integration**: Google Gemini REST API (`gemini-2.5-flash`, server-side only)
- **Database & ORM (`packages/db`)**: PostgreSQL on Neon, Prisma 7 (`@prisma/adapter-pg` + `pg`)
- **Shared Contracts (`packages/shared`)**: Shared Zod schemas and TypeScript DTOs
- **Testing**: Vitest + Supertest (backend), `bun test` (frontend unit tests)
- **Coding Assistant**: Antigravity (for project setup and boilerplate code generation)

---

## 7. Architecture Diagram

```text
┌──────────────────────────────────────────────────────────────────────┐
│                         User Browser (HTTPS)                         │
└───────────────┬──────────────────────────────────────┬───────────────┘
                │                                      │
                ▼                                      ▼
┌───────────────────────────────┐      ┌───────────────────────────────┐
│      Vercel (Frontend)        │      │       Render (Backend)        │
│  apps/web (React 19 + Vite 6) │─────▶│  apps/backend (Bun + Express) │
│  + @taskflow/shared           │      │  + @taskflow/shared           │
│  SPA rewrite -> /index.html   │      │  + @taskflow/db               │
└───────────────────────────────┘      └───────┬───────────────┬───────┘
                                               │               │
                                               ▼               ▼
                                 ┌──────────────────┐  ┌───────────────┐
                                 │ Neon PostgreSQL  │  │ Google Gemini │
                                 │ DATABASE_URL     │  │ API           │
                                 │ DIRECT_URL       │  │ GEMINI_API_KEY│
                                 └──────────────────┘  └───────────────┘
```

---

## 8. Project Folder Structure

```text
.
├── apps/
│   ├── backend/          # Express + Bun REST API, auth/task/timer/AI modules, Vitest suite
│   └── web/              # React 19 + Vite + Tailwind CSS frontend
├── packages/
│   ├── db/               # Prisma 7 schema, migrations, generated client, prisma.config.ts
│   ├── shared/           # Shared Zod validation schemas and TypeScript DTOs
│   ├── eslint-config/    # Shared ESLint configuration
│   ├── typescript-config/# Shared TypeScript configuration
│   └── ui/               # Shared UI package from monorepo template
├── docs/                 # Design system, deployment guide, submission checklist, prompts
├── .bun-version          # Pinned Bun runtime version (1.3.9)
├── render.yaml           # Render backend deployment blueprint
├── vercel.json           # Vercel frontend deployment & SPA rewrite config
├── package.json          # Root scripts and workspace configuration
└── turbo.json            # Turborepo pipeline configuration
```

---

## 9. Database Schema and Relationships

Defined in `packages/db/prisma/schema.prisma`:

- **`User`**: `id` (UUID PK), `name`, `email` (unique), `passwordHash`, `createdAt`, `updatedAt`.
  - One-to-many with `Task` (`onDelete: Cascade`).
  - One-to-many with `TimeLog` (`onDelete: Cascade`).
- **`Task`**: `id` (UUID PK), `userId` (UUID FK -> `User.id`), `title`, `description`, `status` (`PENDING` | `IN_PROGRESS` | `COMPLETED`), `createdAt`, `updatedAt`, `completedAt`.
  - Composite unique key `@@unique([id, userId])` (`Task_id_userId_key`).
- **`TimeLog`**: `id` (UUID PK), `userId` (UUID FK -> `User.id`), `taskId` (UUID), `startTime`, `endTime` (nullable while active), `duration` (seconds), `createdAt`.
  - Composite foreign key `[taskId, userId]` -> `Task(id, userId)` (`TimeLog_taskId_userId_fkey`), enforcing ownership integrity at the database level.
  - Partial unique index `TimeLog_one_active_timer_per_user_idx` ensuring at most one `endTime IS NULL` row per user.

---

## 10. Local Development Setup

### Prerequisites
- [Bun](https://bun.sh/) (`1.3.9`)
- Node.js (`>= 24`)
- PostgreSQL database (e.g., [Neon](https://neon.tech/))

### Steps
1. Install dependencies from the repository root:
   ```bash
   bun install
   ```
2. Copy environment templates:
   ```bash
   cp packages/db/.env.example packages/db/.env
   cp apps/backend/.env.example apps/backend/.env
   cp apps/web/.env.example apps/web/.env
   ```
3. Fill in `DATABASE_URL` and `DIRECT_URL` in `packages/db/.env`, `JWT_SECRET` (32+ chars) in `apps/backend/.env`, and optionally `GEMINI_API_KEY` in `apps/backend/.env`.
4. Generate the Prisma client and run migrations:
   ```bash
   bun run db:generate
   bun run db:migrate
   ```
5. Start all development servers:
   ```bash
   bun run dev
   ```
   - Frontend: `http://localhost:3000`
   - Backend: `http://localhost:4000`

---

## 11. Environment Variables

### `packages/db/.env` (`packages/db/.env.example`)
- `DATABASE_URL` — Pooled PostgreSQL connection string (used at runtime).
- `DIRECT_URL` — Direct/unpooled PostgreSQL connection string (used by Prisma CLI migrations).

### `apps/backend/.env` (`apps/backend/.env.example`)
- `NODE_ENV` — `development`, `test`, or `production`.
- `PORT` — HTTP port (default `4000`).
- `CORS_ORIGIN` — Allowed frontend origin (e.g. `http://localhost:3000`).
- `JWT_SECRET` — Secret key for signing JWTs (minimum 32 characters).
- `JWT_EXPIRES_IN` — Token lifetime (default `7d`).
- `COOKIE_NAME` — HTTP-only cookie name (default `taskflow_token`).
- `COOKIE_SAME_SITE` — `lax` (default), `strict`, or `none`.
- `COOKIE_DOMAIN` — Optional cookie domain (leave empty for default domains).
- `GEMINI_API_KEY` — Google Gemini API key (server-side only; optional if using local fallback).
- `GEMINI_MODEL` — Gemini model name (default `gemini-2.5-flash`).
- `GEMINI_TIMEOUT_MS` — Request timeout in ms (default `10000`).

### `apps/web/.env` (`apps/web/.env.example`)
- `VITE_API_URL` — Backend API base URL (default `http://localhost:4000`).

---

## 12. Database Generation and Migration Commands

Run from the repository root:

```bash
bun run db:generate   # Generate Prisma Client
bun run db:validate   # Validate Prisma schema
bun run db:migrate    # Run development migrations
bun run db:deploy     # Apply pending migrations in production
bun run db:studio     # Open Prisma Studio
bun run db:seed       # Run seed script
```

---

## 13. API Endpoint Overview

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Health check & database connectivity |
| `POST` | `/api/auth/signup` | Public | Register user & set HTTP-only JWT cookie |
| `POST` | `/api/auth/login` | Public | Authenticate user & set HTTP-only JWT cookie |
| `POST` | `/api/auth/logout` | Public | Clear HTTP-only JWT cookie |
| `GET` | `/api/auth/me` | Required | Get current authenticated user |
| `POST` | `/api/ai/suggest-task` | Required | Generate structured task title & description via Gemini AI |
| `GET` | `/api/tasks` | Required | List user tasks (filter, sort, paginate) |
| `POST` | `/api/tasks` | Required | Create a task |
| `GET` | `/api/tasks/:id` | Required | Get a user-owned task |
| `PATCH` | `/api/tasks/:id` | Required | Update a user-owned task |
| `DELETE` | `/api/tasks/:id` | Required | Delete a user-owned task |
| `POST` | `/api/tasks/:id/timer/start` | Required | Start timer for a task |
| `POST` | `/api/tasks/:id/timer/stop` | Required | Stop active timer for a task |
| `GET` | `/api/timer/active` | Required | Get user's active timer (or `null`) |
| `GET` | `/api/time-logs` | Required | List time logs (interval-overlap date filter, `taskId`, paginate) |
| `GET` | `/api/tasks/:id/time-logs` | Required | List time logs for a specific task |
| `GET` | `/api/summary/daily` | Required | Get daily tracked time & task summary |

---

## 14. Authentication and Security

- **HTTP-only JWT Cookies**: Tokens are stored in `HttpOnly` cookies (`credentials: "include"` on frontend `fetch`), never `localStorage` or `sessionStorage`.
- **Password Hashing**: `bcryptjs` with 12 salt rounds.
- **Security Middleware**: `helmet`, `cors` (restricted to `CORS_ORIGIN` with `credentials: true`), `originCheck` on `POST`/`PUT`/`PATCH`/`DELETE`, `authRateLimiter` (20 req / 15 min), and `aiRateLimiter` (15 req / min).
- **Cross-Origin Production Cookies**: Default `*.vercel.app` and `*.onrender.com` URLs are cross-site and require `COOKIE_SAME_SITE="none"` with `NODE_ENV="production"` (`secure: true`). For reliable cookie behavior across all browsers (including Safari), custom subdomains under the same registrable domain (`app.yourdomain.com` + `api.yourdomain.com`) with `COOKIE_SAME_SITE="lax"` and `COOKIE_DOMAIN=".yourdomain.com"` are recommended.

---

## 15. Testing Commands

```bash
# Backend Vitest + Supertest integration & unit tests (requires database access)
bun run --filter @taskflow/backend test

# Frontend unit tests
bun test apps/web/src/lib/formatDuration.test.ts apps/web/src/lib/parseNaturalLanguageTask.test.ts apps/web/src/lib/calendarUtils.test.ts apps/web/src/lib/analyticsUtils.test.ts apps/web/src/lib/timeLogsUtils.test.ts apps/web/src/components/taskFormAiHelpers.test.ts

# Typecheck all workspaces
bun run check-types

# Production builds
bun run --filter @taskflow/web build
bun run --filter @taskflow/backend build
```

---

## 16. Deployment Instructions (Vercel + Render + Neon)

See [docs/DEPLOYMENT-GUIDE.md](docs/DEPLOYMENT-GUIDE.md) for full step-by-step instructions, exact Vercel/Render settings, environment variable tables, cross-site cookie guidance, and troubleshooting.

- **Database (Neon)**: Run `bun run db:deploy` using `DIRECT_URL` (unpooled) and configure `DATABASE_URL` (pooled) for runtime.
- **Backend (Render)**: Web Service with Bun runtime (`.bun-version` = `1.3.9`), Root Directory `.`, Build Command `bun install && bun run db:generate && bun run --filter @taskflow/backend build`, Pre-Deploy Command `bun run db:deploy`, Start Command `bun run --filter @taskflow/backend start`, Health Check Path `/api/health`.
- **Frontend (Vercel)**: Vite preset, Root Directory `.`, Install Command `bun install`, Build Command `bun run --filter @taskflow/web build`, Output Directory `apps/web/dist`, SPA rewrite via `vercel.json`.

---

## 17. Known Limitations

- **Cross-site cookies on default hosting domains**: Browsers with strict third-party cookie blocking (e.g., Safari ITP) may block cookies between `*.vercel.app` and `*.onrender.com` unless custom subdomains on the same registrable domain are used.
- **Pre-existing ESLint + Bun issue**: Running `eslint` via `@repo/eslint-config` (`@babel/eslint-parser`) under Bun's isolated `node_modules` fails with `Cannot find package '@babel/preset-typescript'` (inherited from the starter `create-turbo` template). TypeScript type-checking (`bun run check-types`), builds, and tests run cleanly.
- **Live browser E2E pending**: Automated browser E2E tests were not run in this environment; manual live verification after deployment is tracked in [docs/SUBMISSION-CHECKLIST.md](docs/SUBMISSION-CHECKLIST.md).
