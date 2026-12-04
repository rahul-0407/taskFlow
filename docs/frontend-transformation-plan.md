# TaskFlow — Frontend Transformation Implementation Plan

> **Scope**: Plan for transforming the static TaskHub demo pages in `apps/web` into the complete, API-backed **TaskFlow** personal task and time-tracking application, aligned with [docs/design-system.md](./design-system.md) and the existing backend in `apps/backend`.

---

## 1. Complete Application Route Structure

| Route | Access | Page Component | Layout | Purpose |
| --- | --- | --- | --- | --- |
| `/login` | Public (guest-only; redirects to `/` if authenticated) | `LoginPage` | `AuthLayout` | User sign-in with email/password |
| `/signup` | Public (guest-only; redirects to `/` if authenticated) | `SignupPage` | `AuthLayout` | New account registration |
| `/` | Protected (`ProtectedRoute`) | `DashboardPage` | `DashboardLayout` (with contextual `RightSidebar`) | Personal daily summary, active timer, recent tasks |
| `/tasks` | Protected (`ProtectedRoute`) | `TasksPage` | `DashboardLayout` (no right sidebar) | 3-column Kanban board (`PENDING`, `IN_PROGRESS`, `COMPLETED`) |
| `/tasks/:id` | Protected (`ProtectedRoute`) | `TaskDetailPage` | `DashboardLayout` (no right sidebar) | Full task details, edit/delete, timer, task time-log history |
| `/calendar` | Protected (`ProtectedRoute`) | `CalendarPage` | `DashboardLayout` (with contextual `RightSidebar`) | Month `TimeLog` calendar + selected-day session timeline |
| `/analytics` | Protected (`ProtectedRoute`) | `AnalyticsPage` | `DashboardLayout` (no right sidebar) | Personal productivity KPIs, weekly/range charts, task breakdown |
| `/time-logs` | Protected (`ProtectedRoute`) | `TimeLogsPage` | `DashboardLayout` (no right sidebar) | Chronological session history (repurposed from `/team`) |
| `/settings` | Protected (`ProtectedRoute`) | `SettingsPage` | `DashboardLayout` (no right sidebar) | Account profile, detected browser timezone, logout |
| `*` | Public/Protected | Redirect | — | Authenticated → `/`; Unauthenticated → `/login` |

*(No additional routes are needed; `/team` is replaced by `/time-logs`, and `/team` can redirect to `/time-logs` or `/` during transition if desired.)*

---

## 2. Page-by-Page Implementation Plan

### A. Authentication (`/login`, `/signup`)
- **Purpose**: Authenticate users via HTTP-only JWT cookies and protect all app routes.
- **Reuse / Transform / Create**:
  - **Create**: `AuthLayout.tsx`, `AuthContext.tsx`, `ProtectedRoute.tsx`, `LoginPage.tsx`, `SignupPage.tsx`.
- **Backend Endpoints**:
  - `POST /api/auth/signup` (`SignupInput` → `201 { data: { user: AuthUser } }`, sets cookie)
  - `POST /api/auth/login` (`LoginInput` → `200 { data: { user: AuthUser } }`, sets cookie)
  - `GET /api/auth/me` (`200 { data: { user: AuthUser } }` or `401`)
  - `POST /api/auth/logout` (`200 { data: { message } }`, clears cookie)
- **Interactions & States**: Client-side validation with `signupSchema` / `loginSchema` from `@taskflow/shared`; loading spinner on submit; inline field errors; `401`/`409`/`429` error banners; redirect to `/` on success.
- **Responsive**: Centered `max-w-md` card with `p-gutter-lg` on mobile and `p-gutter-xl` on tablet/desktop.
- **Acceptance Criteria**: Refreshing any protected route preserves session via `/api/auth/me`; invalid credentials show generic error; unauthenticated users are redirected to `/login`.

### B. Dashboard (`/`)
- **Purpose**: Daily personal productivity overview, active timer control, and recent tasks.
- **Reuse / Transform / Create**:
  - **Reuse**: `DashboardLayout.tsx`, `KpiCards.tsx` (parameterized as `StatCard` grid).
  - **Transform**: `Sidebar.tsx`, `TopBar.tsx`, `RightSidebar.tsx` (active timer + today's focus), `ProjectAnalyticsCard.tsx` → `DailyBreakdownCard.tsx`, `TaskProgressCard.tsx` → `StatusSummaryCard.tsx`, `CollaborationTable.tsx` → `RecentTasksTable.tsx`.
  - **Create**: `ActiveTimerBanner.tsx`.
- **Backend Endpoints**:
  - `GET /api/summary/daily?date=YYYY-MM-DD&tz=<IANA>` → `{ data: DailySummaryDto }`
  - `GET /api/timer/active` → `{ data: ActiveTimerDto | null }`
  - `GET /api/tasks?page=1&limit=5&sortBy=updatedAt&sortOrder=desc` → `{ data: TaskDto[], meta }`
  - `POST /api/tasks/:id/timer/start`, `POST /api/tasks/:id/timer/stop`
- **Interactions & States**: Live ticking active timer; quick `+ New Task` modal trigger; inline start/stop timer on recent tasks; skeleton loaders; empty state prompting first task creation.
- **Responsive**: 3-column at `lg:`, 2-column KPI grid on mobile/tablet, stacked charts below `xl:`.
- **Acceptance Criteria**: Zero static mock data; all counts, tracked time, and task rows reflect Neon DB state.

### C. Tasks (`/tasks`)
- **Purpose**: Manage all user tasks across `PENDING`, `IN_PROGRESS`, and `COMPLETED` Kanban columns.
- **Reuse / Transform / Create**:
  - **Reuse**: `DashboardLayout.tsx` (without right sidebar).
  - **Transform**: `TasksPage.tsx`, `TopBar.tsx` (live search input).
  - **Create**: `TaskCard.tsx`, `TaskFormModal.tsx`, `StatusBadge.tsx`, `DeleteTaskDialog.tsx`, `EmptyState.tsx`.
- **Backend Endpoints**:
  - `GET /api/tasks?page=1&limit=100&status=...&search=...&sortBy=updatedAt&sortOrder=desc`
  - `POST /api/tasks` (`CreateTaskInput` → `201 { data: TaskDto }`)
  - `PATCH /api/tasks/:id` (`UpdateTaskInput` → `200 { data: TaskDto }`)
  - `DELETE /api/tasks/:id` (`200 { data: { id } }` or `409 ACTIVE_TIMER_EXISTS`)
  - `POST /api/tasks/:id/timer/start`, `POST /api/tasks/:id/timer/stop`
- **Interactions & States**: Search by title/description; filter by status; open Create/Edit modal; change status via dropdown/menu; delete with confirmation (showing clear error if `409 ACTIVE_TIMER_EXISTS`); start/stop timer directly on card.
- **Responsive**: 3 columns on `xl:`, stacked columns on mobile/tablet.
- **Acceptance Criteria**: Creating, editing, deleting, status-changing, and starting/stopping timers persist across refreshes and update `totalSeconds`.

### D. Task Details (`/tasks/:id`)
- **Purpose**: Central workspace for inspecting/editing a single task, running its timer, and viewing its session history.
- **Reuse / Transform / Create**:
  - **Reuse**: `DashboardLayout.tsx`, `StatusBadge.tsx`, `DeleteTaskDialog.tsx`, `TaskFormModal.tsx`.
  - **Create**: `TaskDetailPage.tsx`, `TimeLogTable.tsx`.
- **Backend Endpoints**:
  - `GET /api/tasks/:id` → `{ data: TaskDto }` (`404` handled with Back to Tasks state)
  - `PATCH /api/tasks/:id`, `DELETE /api/tasks/:id`
  - `GET /api/tasks/:id/time-logs?page=1&limit=20` → `{ data: TimeLogDto[], meta }`
  - `POST /api/tasks/:id/timer/start`, `POST /api/tasks/:id/timer/stop`
- **Interactions & States**: Inline or modal edit; status transition; live session elapsed clock when this task is active; paginated task time logs; `404` not-found view.
- **Acceptance Criteria**: Displays accurate `totalSeconds` (completed logs + active elapsed), prevents timer start when `COMPLETED`, and blocks deletion while timer is active.

### E. Calendar (`/calendar`)
- **Purpose**: Visualize **actual `TimeLog` sessions** by day and inspect chronological session timelines.
- **Reuse / Transform / Create**:
  - **Reuse**: `DashboardLayout.tsx` (with contextual `RightSidebar.tsx`).
  - **Transform**: `CalendarPage.tsx`, `RightSidebar.tsx` (selected-day timeline).
- **Backend Endpoints**:
  - `GET /api/time-logs?from=YYYY-MM-DD&to=YYYY-MM-DD&limit=100` (fetch logs for visible month; paginate if needed)
  - `GET /api/summary/daily?date=YYYY-MM-DD&tz=<IANA>` (authoritative timezone-split total and task breakdown for selected day)
- **Interactions & States**: Month prev/next navigation; `Today` button; clicking a date cell highlights it (`bg-charcoal-sidebar`) and loads that day's `TimeLog` sessions in the right panel (`10:30 AM — 11:45 AM | Task Title | 1h 15m`); links each session to `/tasks/:id`. Never displays `task.createdAt` as a tracking session.
- **Acceptance Criteria**: Midnight-crossing logs and timezone boundaries match `/api/summary/daily`.

### F. Analytics (`/analytics`)
- **Purpose**: Personal productivity trends, completion rate, and time distribution over a selectable date range.
- **Reuse / Transform / Create**:
  - **Reuse**: `DashboardLayout.tsx`, `StatCard` KPI grid, SVG donut chart pattern.
  - **Transform**: `AnalyticsPage.tsx` (replace team/contributor metrics with personal metrics).
- **Backend Endpoints**:
  - `GET /api/tasks?limit=100` (status counts & completion rate)
  - `GET /api/time-logs?from=YYYY-MM-DD&to=YYYY-MM-DD&limit=100` (aggregated client-side by local date and task for the 7-day/30-day bar chart and task breakdown table)
- **Interactions & States**: Date range switcher (`Last 7 Days`, `Last 30 Days`); empty state when zero logs exist in range.
- **Acceptance Criteria**: Every displayed metric is derived from real `Task` and `TimeLog` records.

### G. Time Logs (`/time-logs`)
- **Purpose**: Filterable chronological history of all time-tracking sessions (replaces `/team`).
- **Reuse / Transform / Create**:
  - **Reuse**: `DashboardLayout.tsx`.
  - **Transform**: `TeamPage.tsx` → `TimeLogsPage.tsx` (removed), `CollaborationTable.tsx` → `TimeLogTable.tsx`.
- **Backend Endpoints**:
  - `GET /api/time-logs?page=1&limit=20&taskId=...&from=...&to=...`
  - `GET /api/tasks?limit=100` (populate task filter dropdown)
- **Interactions & States**: Task filter dropdown, `from`/`to` date inputs, pagination controls, total duration summary for current page/filter, empty state.
- **Acceptance Criteria**: Cross-user isolation enforced by backend; active logs clearly marked without fake `endTime`.

### H. Settings (`/settings`)
- **Purpose**: Display authenticated user info, browser timezone, and logout control.
- **Reuse / Transform / Create**:
  - **Create**: `SettingsPage.tsx`.
- **Backend Endpoints**:
  - `GET /api/auth/me`, `POST /api/auth/logout`.
- **Acceptance Criteria**: Displays `user.name`, `user.email`, `user.createdAt`, detected IANA timezone, and logs out cleanly.

### I. Natural-Language Task Creation (`TaskFormModal.tsx`)
- **Purpose**: Allow entering ordinary-language task descriptions (e.g., `"Complete the DBMS assignment by Friday. It is high priority."`) while keeping core creation 100% functional without AI.
- **Mechanism**:
  - Toggle or quick-entry field at top of `TaskFormModal`:
    - **Without AI (default baseline)**: Deterministic client-side parser extracts a concise `title` (first sentence/clause, ≤ 200 chars) and places remaining context into `description`, allowing immediate review/edit before `POST /api/tasks`.
    - **Optional AI Enhancement**: If an optional backend suggestion endpoint is later added, an `AI Suggest` button can refine `title`/`description`; if absent or failing, it silently falls back to the structured form without blocking task creation.

---

## 3. Shared Timer Architecture

- **Context & Hook**: `ActiveTimerContext` (`apps/web/src/features/timer/ActiveTimerContext.tsx`) wrapping all authenticated routes inside `ProtectedRoute`.
- **State**:
  - `activeTimer: ActiveTimerDto | null`
  - `elapsedSeconds: number` (recomputed every `1000ms` via `Math.max(0, Math.floor((Date.now() - Date.parse(activeTimer.startTime)) / 1000))`)
  - `isStarting: boolean`, `isStopping: boolean`, `error: string | null`
- **Lifecycle**:
  1. On auth hydration, calls `GET /api/timer/active` so active timers survive refreshes and route changes.
  2. `startTimer(taskId)` calls `POST /api/tasks/:id/timer/start`. Before calling, UI disables `Start` on other tasks if `activeTimer !== null` (and handles `409 ACTIVE_TIMER_EXISTS` gracefully by re-syncing `GET /api/timer/active`).
  3. `stopTimer(taskId)` calls `POST /api/tasks/:id/timer/stop`, clears `activeTimer`, and triggers a lightweight invalidation/refetch callback for tasks, summary, and time logs.
- **Surfaces**:
  - `SidebarTimerWidget` (persistent across all authenticated pages)
  - `ActiveTimerBanner` on `DashboardPage` (and `RightSidebar`)
  - `TaskCard` start/stop button on `/tasks`
  - Timer control panel on `TaskDetailPage` (`/tasks/:id`)

---

## 4. API Integration & Data Architecture

- **API Client (`apps/web/src/lib/api.ts`)**:
  - Uses `fetch` with `credentials: "include"` on every request (for HTTP-only JWT cookies).
  - Base URL: `import.meta.env.VITE_API_URL ?? "http://localhost:4000"` (or `/api` via Vite dev proxy).
  - Sends `Content-Type: application/json` for JSON bodies and `x-timezone: Intl.DateTimeFormat().resolvedOptions().timeZone` on summary requests.
  - Typed with `@taskflow/shared` (`AuthUser`, `TaskDto`, `ActiveTimerDto`, `TimeLogDto`, `DailySummaryDto`, `PaginatedResponse<T>`, `ApiSuccess<T>`, `ApiError`).
- **Error Handling**:
  - `401 UNAUTHORIZED`: Clear `AuthContext` user (unless already on `/login`/`/signup`) and redirect to `/login`.
  - `403 FORBIDDEN`: Display origin/permission error banner.
  - `404 NOT_FOUND`: Render page-level not-found state (e.g., `/tasks/:id`).
  - `409 CONFLICT`: Surface specific actionable message (`EMAIL_ALREADY_EXISTS`, `ACTIVE_TIMER_EXISTS`, `NO_ACTIVE_TIMER`) and re-sync active timer if needed.
- **Data Fetching & Mutation Refresh**:
  - Lightweight custom hooks (`useTasks`, `useDailySummary`, `useTimeLogs`) or `@tanstack/react-query` (optional; custom hooks + `ActiveTimerContext` revision counter keep dependencies minimal and predictable).
  - Any task or timer mutation increments a shared `dataVersion` counter (or invalidates queries) so Dashboard, Kanban, and Timer stay synchronized.

---

## 5. Assignment Requirement Traceability

| Assignment Requirement | Frontend Page / Component | Backend Endpoint | DB Entity / Field | Existing Backend Test | Status |
| --- | --- | --- | --- | --- | --- |
| Signup, login, logout | `LoginPage`, `SignupPage`, `Sidebar` | `POST /api/auth/signup`, `login`, `logout`, `GET /api/auth/me` | `User` (`id`, `email`, `passwordHash`) | `auth.test.ts` (8 tests) | Backend Ready; Frontend Pending |
| User isolation | `ProtectedRoute`, `AuthContext` | `requireAuth` + `userId` scoping | `Task.userId`, `TimeLog.userId`, `Task_id_userId_key` | `tasks.test.ts`, `time-logs.test.ts` | Backend Ready; Frontend Pending |
| Task CRUD & status | `TasksPage`, `TaskDetailPage`, `TaskFormModal`, `DeleteTaskDialog` | `GET/POST /api/tasks`, `GET/PATCH/DELETE /api/tasks/:id` | `Task` (`title`, `description`, `status`, `completedAt`) | `tasks.test.ts` (6 tests) | Backend Ready; Frontend Pending |
| Natural-language task creation | `TaskFormModal` (NL input + deterministic fallback) | `POST /api/tasks` (optional AI endpoint future) | `Task` (`title`, `description`) | `tasks.test.ts` | Core Ready; Optional AI Endpoint Missing |
| Priority & due date fields | `TaskCard`, `TaskDetailPage` | *(Not in backend yet)* | *(Not in `Task` model)* | — | **Backend & Shared Schema Gap** |
| Start/stop timer & one-active rule | `ActiveTimerContext`, `TaskCard`, `TaskDetailPage`, `SidebarTimerWidget` | `POST /api/tasks/:id/timer/start`, `stop`, `GET /api/timer/active` | `TimeLog` + `TimeLog_one_active_timer_per_user_idx` | `timer.test.ts` (8 tests) | Backend Ready; Frontend Pending |
| Persistent time logs & task total | `TimeLogsPage`, `TaskDetailPage`, `TaskCard` | `GET /api/time-logs`, `GET /api/tasks/:id/time-logs` | `TimeLog` (`startTime`, `endTime`, `duration`) | `time-logs.test.ts`, `timer.test.ts` | Backend Ready; Frontend Pending |
| Daily productivity summary (TZ) | `DashboardPage`, `CalendarPage` | `GET /api/summary/daily?date=...&tz=...` | `TimeLog` + `Task.completedAt` | `summary.test.ts` (3 tests) | Backend Ready; Frontend Pending |
| Weekly / range analytics | `AnalyticsPage` | `GET /api/time-logs?from=...&to=...` + `GET /api/tasks` | `TimeLog`, `Task` | `time-logs.test.ts`, `tasks.test.ts` | Client aggregation ready; dedicated `/api/summary/range` optional |

---

## 6. Phased Implementation Roadmap

### Phase 1: API Client, Auth Context, Login/Signup & Protected Routes
- **Files**: `apps/web/src/lib/api.ts`, `features/auth/AuthContext.tsx`, `layouts/AuthLayout.tsx`, `routes/ProtectedRoute.tsx`, `pages/LoginPage.tsx`, `pages/SignupPage.tsx`, `routes/AppRouter.tsx`.
- **Dependencies**: None.
- **Acceptance**: Unauthenticated visits redirect to `/login`; signup/login set HTTP-only cookie and load `/`; logout clears cookie.
- **Checks**: `bun run check-types`, `bun run --filter @taskflow/web build`.

### Phase 2: Shared Active Timer State & Persistent Timer UI
- **Files**: `features/timer/ActiveTimerContext.tsx`, `components/SidebarTimerWidget.tsx`, `components/ActiveTimerBanner.tsx`, `components/Sidebar.tsx`.
- **Dependencies**: Phase 1.
- **Acceptance**: Active timer hydrates from `/api/timer/active` on refresh, ticks every second from `startTime`, and stops cleanly across pages.
- **Checks**: `bun run check-types`, `bun run --filter @taskflow/web build`.

### Phase 3: Task CRUD, Natural-Language Creation, Kanban & Task Details
- **Files**: `pages/TasksPage.tsx`, `pages/TaskDetailPage.tsx`, `components/TaskCard.tsx`, `components/TaskFormModal.tsx`, `components/StatusBadge.tsx`, `components/DeleteTaskDialog.tsx`, `components/TopBar.tsx`.
- **Dependencies**: Phase 1 & Phase 2.
- **Acceptance**: Full create/read/update/delete, NL quick entry (works without AI key), status transitions, search, `totalSeconds` display, inline start/stop timer, `409` delete guard.
- **Checks**: `bun run check-types`, `bun run --filter @taskflow/web build`.

### Phase 4: Dashboard & Daily Productivity Summary
- **Files**: `pages/DashboardPage.tsx`, `components/RightSidebar.tsx`, `components/DailyBreakdownCard.tsx`, `components/StatusSummaryCard.tsx`, `components/RecentTasksTable.tsx`.
- **Dependencies**: Phase 2 & Phase 3.
- **Acceptance**: Dashboard displays real `/api/summary/daily` metrics, active timer banner, and recent tasks; zero static mock data remains.
- **Checks**: `bun run check-types`, `bun run --filter @taskflow/web build`.

### Phase 5: Calendar & Time-Session Timeline
- **Files**: `pages/CalendarPage.tsx`, `components/RightSidebar.tsx` (selected-day timeline mode).
- **Dependencies**: Phase 1 & Phase 4.
- **Acceptance**: Month grid renders `TimeLog` totals per day; selecting a day shows chronological sessions (`startTime — endTime | title | duration`).
- **Checks**: `bun run check-types`, `bun run --filter @taskflow/web build`.

### Phase 6: Analytics & Productivity Charts
- **Files**: `pages/AnalyticsPage.tsx`.
- **Dependencies**: Phase 3 & Phase 5.
- **Acceptance**: Range selector (`7d`/`30d`), personal KPIs, weekly bar chart, SVG status donut, and task breakdown table all driven by `/api/tasks` and `/api/time-logs`.
- **Checks**: `bun run check-types`, `bun run --filter @taskflow/web build`.

### Phase 7: Time-Log History, Settings & Cleanup
- **Files**: `pages/TimeLogsPage.tsx`, `components/TimeLogTable.tsx`, `pages/SettingsPage.tsx`, remove `pages/TeamPage.tsx` & `data/mockData.ts`.
- **Dependencies**: Phase 1 & Phase 3.
- **Acceptance**: `/time-logs` filters by task and date range with pagination; `/settings` displays user info, timezone, and logout; `mockData.ts` removed.
- **Checks**: `bun run check-types`, `bun run --filter @taskflow/web build`.

### Phase 8: Responsive Polish, Error States & End-to-End Verification
- **Files**: Mobile drawer in `Sidebar.tsx`, `EmptyState.tsx`, `LoadingSkeleton.tsx`, `ErrorBanner.tsx`, `apps/web` tests if added.
- **Dependencies**: Phases 1–7.
- **Acceptance**: All routes pass type-check, production build, mobile/tablet/desktop layout checks, and live end-to-end flows against `apps/backend`.
- **Checks**: `bun run check-types`, `bun run --filter @taskflow/web build`, `bun run --filter @taskflow/backend test`.
