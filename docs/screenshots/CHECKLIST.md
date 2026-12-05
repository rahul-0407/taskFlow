# Screenshots & Demo Video Guide

Capture real screenshots from the deployed Vercel URL (or local `http://localhost:3000` if capturing pre-deploy) and save them inside `docs/screenshots/`.

## Required Screenshots Checklist
- [ ] `01-login-signup.png` — Login / Signup screen
- [ ] `02-dashboard.png` — Personal Productivity Dashboard (`/`)
- [ ] `03-tasks-kanban.png` — Tasks Kanban Board (`/tasks`)
- [ ] `04-task-creation-ai.png` — Task creation modal showing natural-language input & AI suggestion
- [ ] `05-active-timer.png` — Active timer running in sidebar/header and banner
- [ ] `06-calendar.png` — Time-Tracking Calendar & Daily Timeline (`/calendar`)
- [ ] `07-time-logs.png` — Filterable Time Logs (`/time-logs`)
- [ ] `08-analytics.png` — Personal Productivity Analytics (`/analytics`)
- [ ] `09-settings.png` — Account Settings (`/settings`)

## How to Capture Clean Screenshots
1. Open the deployed frontend URL in Chrome/Edge/Firefox at `1440x900` (desktop) and optionally `375x812` (mobile).
2. Sign up or log in with a clean test account and create 4–6 realistic tasks across `PENDING`, `IN_PROGRESS`, and `COMPLETED`, with 2–3 completed time-tracking sessions.
3. Capture full-window screenshots without browser DevTools open and save them under `docs/screenshots/` using the filenames above.
4. Link them in Section 5 of `README.md`.

## Suggested 60–90 Second Demo Video Sequence
1. **0:00–0:15 — Auth & Dashboard**: Show `/signup` or `/login`, land on `/` Dashboard with KPIs.
2. **0:15–0:35 — AI Task Creation & Kanban**: Open New Task modal, enter a natural-language note, click **Generate with AI**, edit the populated fields, click **Create Task**, and drag/move statuses on `/tasks`.
3. **0:35–0:55 — Persistent Timer**: Start a timer on a task, navigate to another page and refresh to show persistence, then stop the timer.
4. **0:55–1:20 — Calendar, Time Logs & Analytics**: Show the logged session on `/calendar` (daily timeline), filter it on `/time-logs`, and highlight tracked hours on `/analytics`.
