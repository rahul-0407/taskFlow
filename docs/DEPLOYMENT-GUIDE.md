# TaskFlow Deployment Guide (Vercel + Render + Neon)

This guide covers deploying the TaskFlow monorepo using:
- **Frontend:** Vercel (React 19 + Vite 6 + `@taskflow/shared`)
- **Backend:** Render (Bun 1.3.9 + Express + TypeScript + `@taskflow/db` + `@taskflow/shared`)
- **Database:** Neon PostgreSQL (Prisma 7 + `@prisma/adapter-pg`)

---

## 1. Deployment Architecture

```text
Browser (HTTPS)
   │
   ├──▶ Vercel (apps/web, Vite SPA + /index.html rewrite)
   │       └── fetch(..., { credentials: "include" }) ──▶ VITE_API_URL
   │
   └──▶ Render Web Service (Bun 1.3.9, apps/backend)
           ├── HTTP-only JWT Cookie (taskflow_token)
           ├── Google Gemini API (GEMINI_API_KEY, server-side only)
           └── Prisma 7 (@prisma/adapter-pg) ──▶ Neon PostgreSQL (DATABASE_URL / DIRECT_URL)
```

---

## 2. Neon PostgreSQL Setup

1. Use your existing Neon PostgreSQL project.
2. Collect both connection strings from the Neon dashboard:
   - **`DATABASE_URL`** (pooled connection string, `-pooler` host) — used at runtime by `@taskflow/db` (`PrismaPg`).
   - **`DIRECT_URL`** (direct/unpooled connection string) — used by Prisma CLI (`packages/db/prisma.config.ts`) for `prisma migrate deploy`.
3. Never reset the production database or delete `packages/db/prisma/migrations/`.
4. Safe production migration command (run from repository root):
   ```bash
   bun run db:deploy
   ```
   This executes `prisma migrate deploy --config prisma.config.ts` inside `@taskflow/db`.

---

## 3. Render Backend Setup

Because `apps/backend` depends on workspace packages `@taskflow/db` and `@taskflow/shared`, **do not** set Render's Root Directory to `apps/backend`. Keep Root Directory at the repository root (`.`). A `render.yaml` blueprint is included at the repository root, and `.bun-version` pins Bun `1.3.9`.

### Exact Render Service Settings
- **Service Type:** Web Service
- **Runtime:** Bun (`.bun-version` pins `1.3.9`)
- **Root Directory:** `.` *(repository root)*
- **Build Command:**
  ```bash
  bun install && bun run db:generate && bun run --filter @taskflow/backend build
  ```
- **Pre-Deploy Command:**
  ```bash
  bun run db:deploy
  ```
- **Start Command:**
  ```bash
  bun run --filter @taskflow/backend start
  ```
- **Health Check Path:** `/api/health`

### Render Environment Variables

| Variable | Service | Required | Source / Value | Secret |
| --- | --- | --- | --- | --- |
| `NODE_ENV` | Render Backend | Yes | `production` | No |
| `PORT` | Render Backend | Yes | `4000` (or Render's assigned port) | No |
| `CORS_ORIGIN` | Render Backend | Yes | Exact Vercel frontend URL with **no trailing slash** (e.g. `https://taskflow-web.vercel.app` or `https://app.yourdomain.com`) | No |
| `DATABASE_URL` | Render Backend | Yes | Neon pooled PostgreSQL connection string | Yes |
| `DIRECT_URL` | Render Backend | Yes (for `db:deploy`) | Neon direct/unpooled PostgreSQL connection string | Yes |
| `JWT_SECRET` | Render Backend | Yes | Random string, minimum 32 characters (`openssl rand -hex 32`) | Yes |
| `JWT_EXPIRES_IN` | Render Backend | Optional | `7d` (default) | No |
| `COOKIE_NAME` | Render Backend | Optional | `taskflow_token` (default) | No |
| `COOKIE_SAME_SITE` | Render Backend | Yes (for cross-site) | `lax` (same-site custom subdomains) or `none` (default `vercel.app` + `onrender.com`) | No |
| `COOKIE_DOMAIN` | Render Backend | Optional | Leave blank for default domains; set `.yourdomain.com` for shared custom subdomains | No |
| `GEMINI_API_KEY` | Render Backend | Optional (required for AI) | Google AI Studio API key | Yes |
| `GEMINI_MODEL` | Render Backend | Optional | `gemini-2.5-flash` (default) | No |
| `GEMINI_TIMEOUT_MS` | Render Backend | Optional | `10000` (default) | No |

---

## 4. Vercel Frontend Setup

Because `apps/web` imports `@taskflow/shared`, keep Vercel's Root Directory at the repository root (`.`). Root `vercel.json` is already configured for this monorepo and includes the React Router SPA rewrite.

### Exact Vercel Project Settings
- **Framework Preset:** Vite
- **Root Directory:** `.` *(repository root)*
- **Install Command:** `bun install`
- **Build Command:** `bun run --filter @taskflow/web build`
- **Output Directory:** `apps/web/dist`
- **SPA Fallback (`vercel.json`):** Rewrites `/(.*)` to `/index.html`

### Vercel Environment Variables

| Variable | Service | Required | Source / Value | Secret |
| --- | --- | --- | --- | --- |
| `VITE_API_URL` | Vercel Frontend | Yes | Your deployed Render backend URL (e.g. `https://taskflow-backend.onrender.com` or `https://api.yourdomain.com`), no trailing slash | No |

---

## 5. Production Authentication & Cross-Site Cookie Configuration

TaskFlow authenticates users via an `HttpOnly` JWT cookie (`taskflow_token`) sent on `fetch(..., { credentials: "include" })` and guarded by:
- `cors({ origin: env.CORS_ORIGIN, credentials: true })`
- `originCheck` middleware validating `Origin` / `Referer` against `env.CORS_ORIGIN` on `POST`/`PUT`/`PATCH`/`DELETE`
- `httpOnly: true`, `secure: NODE_ENV === "production" || sameSite === "none"`

### Important: Default `*.vercel.app` + `*.onrender.com` vs Custom Subdomains
- **Default domains (`https://task-flow-fawn-zeta.vercel.app` + `https://taskflow-backend-0w7z.onrender.com`) are cross-site.**
  - With `COOKIE_SAME_SITE="lax"`, browsers **will not send** the auth cookie on cross-site API calls, so login/signup will appear to succeed and `/api/auth/me` will return `401`.
  - If using default domains, you **must** set `COOKIE_SAME_SITE="none"` (with `NODE_ENV="production"` so `secure: true` is enabled) and leave `COOKIE_DOMAIN` blank.
  - Note: Browsers with strict third-party cookie blocking (e.g., Safari ITP, Incognito mode) may still block cross-site cookies between `.vercel.app` and `.onrender.com`.
- **Recommended for reliable production cookies:** Attach custom subdomains under the same registrable domain:
  - Frontend: `https://task-flow-fawn-zeta.vercel.app` (Vercel)
  - Backend: `https://taskflow-backend-0w7z.onrender.com` (Render)
  - Set `CORS_ORIGIN="https://task-flow-fawn-zeta.vercel.app"`, `COOKIE_SAME_SITE="none"`, and `COOKIE_DOMAIN=""`.
  - This makes cookies **first-party (same-site)** across all browsers.

---

## 6. Post-Deploy Verification

1. **Health Check:**
   ```bash
   curl -i https://taskflow-backend-0w7z.onrender.com/api/health
   ```
   Expected: `200 OK` with `{"status":"ok","database":"connected",...}`.
2. **Live Auth & App Flow (in a real browser):**
   - Open your Vercel URL, sign up a new user, refresh the page (`GET /api/auth/me` must keep you signed in), log out, and log back in.
   - Create a task (and test **Generate with AI** if `GEMINI_API_KEY` is set, or **Use Local Fallback**).
   - Start and stop a timer, reload mid-timer to verify persistence, and check Time Logs, Calendar, Analytics, and Settings.

---

## 7. Troubleshooting & Rollback

- **401 after login/signup on Vercel:** Check `COOKIE_SAME_SITE` (`"none"` for default `vercel.app`/`onrender.com`, `"lax"` for same-domain subdomains), `NODE_ENV="production"`, and browser third-party cookie settings.
- **403 `Invalid request origin`:** Ensure `CORS_ORIGIN` on Render matches the exact `https://...` Vercel origin with no trailing slash.
- **404 on page refresh (`/tasks`, `/calendar`):** Verify root `vercel.json` is deployed with the `/(.*) -> /index.html` rewrite.
- **Database connection failure:** Ensure `DATABASE_URL` (pooled) and `DIRECT_URL` (direct) are both set on Render.
- **Rollback:**
  - **Vercel:** Promote the previous successful deployment in Vercel Dashboard → Deployments.
  - **Render:** Roll back to the previous deploy in Render Dashboard → Events/Deploys.
  - **Database:** Never run destructive resets; only additive or forward-fix migrations should be applied via `bun run db:deploy`.
