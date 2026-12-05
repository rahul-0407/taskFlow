# TaskFlow

A personal task management and time-tracking web application built as a Bun + Turborepo monorepo with React, Express, Prisma 7, and PostgreSQL (Neon).

---

## 1. Project Overview

TaskFlow helps individual users organize their work, track time spent on tasks with a persistent live timer, review historical time logs on a calendar and timeline, and analyze personal productivity metrics.

---

## 2. Features

- **Authentication**: User signup, login, logout, and session persistence via HTTP-only JWT cookies.
- **Task Management**:
  - Create, read, update, and delete user-owned tasks (`PENDING`, `IN_PROGRESS`, `COMPLETED`).
  - Natural-language task creation parser (extracts due dates, priority, and tags/estimates on the client).
  - Kanban board view (`/tasks`) and individual task detail view (`/tasks/:id`).
- **Persistent Active Timer**:
  - Start and stop timers on individual tasks (`TimeLog` records).
  - Enforces at most one active timer per user at the database level (`TimeLog_one_active_timer_per_user_idx`).
  - Shared `ActiveTimerContext` keeps the live timer synchronized across all authenticated routes.
- **Personal Productivity Dashboard (`/`)**:
  - Daily summary KPIs, active timer banner, and task overview backed by `/api/summary/daily` and `/api/tasks`.
- **Time-Tracking Calendar (`/calendar`)**:
  - Monthly calendar grid and daily timeline backed by persisted `TimeLog` records and daily summaries.
- **Personal Productivity Analytics (`/analytics`)**:
  - 30-day time-tracking bar chart, task status breakdown, and personal productivity metrics.
- **Time Logs (`/time-logs`)**:
  - Filterable, paginated history of persisted tracking sessions with interval-overlap date range filtering and full task filter support.
- **Settings (`/settings`)**:
  - Account profile details and session sign-out.

---

## 3. Tech Stack

- **Runtime & Package Manager**: Bun (`1.3.9`), Node.js (`>= 24` engines)
- **Monorepo & Task Runner**: Turborepo + Bun Workspaces
- **Frontend (`apps/web`)**: React 19, Vite 6, TypeScript, Tailwind CSS 3, React Router 7
- **Backend (`apps/backend`)**: Express, TypeScript (executed with Bun), Zod, `bcryptjs`, `jsonwebtoken`, `helmet`, `cors`
- **Database & ORM (`packages/db`)**: PostgreSQL on Neon, Prisma 7 (`7.10.1`) with `@prisma/adapter-pg`
- **Shared Contracts (`packages/shared`)**: Shared Zod schemas and TypeScript DTOs
- **Testing**: Vitest + Supertest (backend integration tests), `bun test` (frontend unit tests)

---

## 4. Architecture Overview

- **Frontend (`apps/web`)**: Single-page application served by Vite in development (port `3000`) and built to static assets (`dist/`) for production. Communicates with the backend via a typed fetch client (`apps/web/src/lib/api.ts`) with `credentials: "include"` so HTTP-only auth cookies are sent automatically.
- **Backend (`apps/backend`)**: Express REST API running on Bun. Validates inputs with `@taskflow/shared` Zod schemas, enforces authentication via `requireAuth` middleware, scopes all queries and mutations to `req.user.id`, and applies `helmet`, `cors`, `originCheck`, and `authRateLimiter` security middleware.
- **Database (`packages/db`)**: Prisma 7 schema (`User`, `Task`, `TimeLog`) backed by Neon PostgreSQL. Composite key `Task_id_userId_key` and foreign key `TimeLog_taskId_userId_fkey` enforce task ownership integrity, and a partial unique index `TimeLog_one_active_timer_per_user_idx` prevents concurrent active timers per user.

---

## 5. Monorepo Structure

```text
.
├── apps/
│   ├── backend/          # Express + Bun REST API and Vitest/Supertest suite
│   └── web/              # React 19 + Vite + Tailwind CSS frontend
├── packages/
│   ├── db/               # Prisma 7 schema, migrations, client, and seed scripts
│   └── shared/           # Shared Zod validation schemas and TypeScript types
├── docs/                 # Design system and frontend transformation documentation
├── package.json          # Root scripts and workspace configuration
└── turbo.json            # Turborepo pipeline configuration
```

---

## 6. Local Setup

### Prerequisites

- [Bun](https://bun.sh/) (`1.3.9` or compatible)
- Node.js (`>= 24`)
- A PostgreSQL database (e.g., [Neon](https://neon.tech/))

### Steps

1. **Install dependencies** from the repository root:
   ```bash
   bun install
   ```

2. **Configure environment variables** (see Section 7) by copying each `.env.example` to `.env`:
   ```bash
   cp packages/db/.env.example packages/db/.env
   cp apps/backend/.env.example apps/backend/.env
   cp apps/web/.env.example apps/web/.env
   ```

3. **Generate the Prisma client and apply migrations**:
   ```bash
   bun run db:generate
   bun run db:migrate
   ```

4. **Start development servers**:
   ```bash
   bun run dev
   ```

---

## 7. Environment Variables

### `packages/db/.env` (see `packages/db/.env.example`)
| Variable | Description |
| --- | --- |
| `DATABASE_URL` | Pooled PostgreSQL connection string (used at runtime) |
| `DIRECT_URL` | Direct/unpooled PostgreSQL connection string (used for Prisma migrations) |

### `apps/backend/.env` (see `apps/backend/.env.example`)
| Variable | Description |
| --- | --- |
| `NODE_ENV` | `development` or `production` |
| `PORT` | Backend HTTP port (e.g., `4000`) |
| `CORS_ORIGIN` | Allowed frontend origin (e.g., `http://localhost:3000`) |
| `JWT_SECRET` | Secret key used to sign JWT session tokens |
| `JWT_EXPIRES_IN` | JWT expiration duration (e.g., `7d`) |
| `COOKIE_NAME` | Name of the HTTP-only auth cookie |
| `GEMINI_API_KEY` | Google Gemini API key (server-side only, optional if using fallback) |
| `GEMINI_MODEL` | Gemini model name (default: `gemini-2.5-flash`) |

> Note: The backend also reads `DATABASE_URL` when connecting through `@taskflow/db`. Ensure `DATABASE_URL` is available in your backend environment when running in production or standalone.

### `apps/web/.env` (see `apps/web/.env.example`)
| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Base URL of the backend API (e.g., `http://localhost:4000`) |

---

## 8. Database Migrations & Prisma Client Generation

Run these scripts from the repository root:

```bash
# Generate Prisma Client
bun run db:generate

# Validate Prisma schema
bun run db:validate

# Create/apply development migrations
bun run db:migrate

# Apply pending migrations in production/CI
bun run db:deploy

# Open Prisma Studio
bun run db:studio

# Run database seed script
bun run db:seed
```

---

## 9. Development Commands

```bash
# Run all workspace dev servers via Turborepo
bun run dev

# Run only the backend in watch mode
bun run --filter @taskflow/backend dev

# Run only the frontend Vite dev server (port 3000)
bun run --filter @taskflow/web dev
```

---

## 10. Test & Build Commands

```bash
# Run backend Vitest + Supertest integration suite (requires database access)
bun run --filter @taskflow/backend test

# Run frontend unit tests
bun test apps/web/src/lib/formatDuration.test.ts apps/web/src/lib/parseNaturalLanguageTask.test.ts apps/web/src/lib/calendarUtils.test.ts apps/web/src/lib/analyticsUtils.test.ts apps/web/src/lib/timeLogsUtils.test.ts

# Type-check all workspaces
bun run check-types

# Build frontend and backend
bun run --filter @taskflow/web build
bun run --filter @taskflow/backend build

# Build all workspaces via Turborepo
bun run build
```

---

## 11. API Endpoint Overview

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Health check endpoint |
| `POST` | `/api/auth/signup` | Public | Register a new user and set auth cookie |
| `POST` | `/api/auth/login` | Public | Authenticate user and set auth cookie |
| `POST` | `/api/auth/logout` | Public | Clear auth cookie |
| `GET` | `/api/auth/me` | Required | Get currently authenticated user |
| `POST` | `/api/ai/suggest-task` | Required | Generate structured task title and description via Gemini AI |
| `GET` | `/api/tasks` | Required | List user tasks (supports filtering, sorting, pagination) |
| `POST` | `/api/tasks` | Required | Create a new task |
| `GET` | `/api/tasks/:id` | Required | Get a single task owned by the user |
| `PATCH` | `/api/tasks/:id` | Required | Update a task owned by the user |
| `DELETE` | `/api/tasks/:id` | Required | Delete a task owned by the user |
| `POST` | `/api/tasks/:id/timer/start` | Required | Start a timer for a task |
| `POST` | `/api/tasks/:id/timer/stop` | Required | Stop the active timer for a task |
| `GET` | `/api/timer/active` | Required | Get the user's currently active timer (or `null`) |
| `GET` | `/api/time-logs` | Required | List time logs (supports interval-overlap date filtering, `taskId`, sorting, pagination) |
| `GET` | `/api/tasks/:id/time-logs` | Required | List time logs for a specific task |
| `GET` | `/api/summary/daily` | Required | Get daily tracked time and task summary |

---

## 12. Authentication & Security Notes

- **HTTP-only Cookies**: Authentication tokens are stored in HTTP-only cookies, not `localStorage` or `sessionStorage`.
- **Password Hashing**: Passwords are hashed using `bcryptjs` with 12 salt rounds.
- **Middleware Protections**:
  - `helmet` for HTTP security headers
  - `cors` restricted to `CORS_ORIGIN` with credentials enabled
  - `originCheck` middleware for state-changing requests
  - `authRateLimiter` on authentication endpoints
  - `requireAuth` middleware validating JWT tokens on protected routes
- **Data Ownership**: All task, timer, time-log, and summary queries filter by the authenticated `userId`.
- **Cross-Origin Deployment Note**: The backend cookie configuration currently sets `sameSite: "lax"` (with `secure: NODE_ENV === "production"`). If deploying frontend and backend on **different top-level domains** (not subdomains of the same site), `sameSite` must be updated to `"none"` with `secure: true`.

---

## 13. Deployment Instructions

### 1. Database (Neon PostgreSQL)
1. Provision a Neon PostgreSQL database and obtain both `DATABASE_URL` (pooled) and `DIRECT_URL` (direct).
2. Run migrations against production:
   ```bash
   bun run db:deploy
   ```

### 2. Backend (`apps/backend`)
1. Deploy `apps/backend` to a Bun-compatible host (e.g., Railway, Render, Fly.io, or a Docker container running Bun).
2. Set production environment variables: `NODE_ENV=production`, `PORT`, `CORS_ORIGIN` (your deployed frontend URL), `JWT_SECRET`, `JWT_EXPIRES_IN`, `COOKIE_NAME`, and `DATABASE_URL`.
3. Build and start:
   ```bash
   bun run --filter @taskflow/backend build
   bun run --filter @taskflow/backend start
   ```
   *(If your host runs TypeScript directly with Bun, `bun run src/server.ts` is used by `start`.)*

### 3. Frontend (`apps/web`)
1. Deploy `apps/web` to a static/SPA host (e.g., Vercel, Netlify, or Cloudflare Pages).
2. Set `VITE_API_URL` to your deployed backend URL.
3. Build command:
   ```bash
   bun run --filter @taskflow/web build
   ```
4. Publish directory: `apps/web/dist`. Configure SPA fallback routing to `index.html` for client-side routes (`/tasks`, `/calendar`, `/analytics`, `/time-logs`, `/settings`).

---

## 14. Known Limitations

- **Cross-origin cookie setting**: Deploying frontend and backend on different top-level domains requires changing cookie `sameSite` from `"lax"` to `"none"` (with `secure: true`).
- **Pre-existing ESLint + Bun issue**: Running `eslint` via `@repo/eslint-config` under Bun's isolated `node_modules` fails with `Cannot find package '@babel/preset-typescript'` (inherited from the starter `create-turbo` template). TypeScript type-checking (`bun run check-types`), builds, and tests run cleanly.
- **AI Task Generation**: Requires `GEMINI_API_KEY` on the backend (`apps/backend/.env`) to use Google Gemini (`gemini-2.5-flash`). If unconfigured or unavailable, the UI preserves the user's input and offers an explicit local deterministic fallback parser.

---

## 15. Screenshots / Demo

- *Dashboard (`/`) — [Placeholder: add screenshot of Personal Productivity Dashboard]*
- *Task Kanban (`/tasks`) — [Placeholder: add screenshot of Kanban Board & Natural-Language Task Input]*
- *Calendar (`/calendar`) — [Placeholder: add screenshot of Time-Tracking Calendar & Daily Timeline]*
- *Analytics (`/analytics`) — [Placeholder: add screenshot of Personal Productivity Analytics]*
- *Time Logs (`/time-logs`) — [Placeholder: add screenshot of Filterable Time Logs]*
