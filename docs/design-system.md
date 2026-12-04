# TaskFlow — Complete Design System & Product Architecture

> **Product Identity**: TaskFlow is a **personal Task and Time Tracking Application** (not a team collaboration or multi-user project management suite). This document defines the complete target design system, page architecture, and component strategy, evolving the existing `apps/web` TaskHub demo pages into a cohesive, API-backed personal productivity product.

---

## 1. Product Purpose & Design Principles

1. **Single-User Focus**: Every screen centers on the authenticated user's tasks, active timer, time logs, and daily/weekly productivity—removing team directories, meeting invites, and "Go Premium" upsells.
2. **Database as Source of Truth**: All counts, durations, summaries, and active timer states come from PostgreSQL via the backend APIs (`/api/tasks`, `/api/timer/*`, `/api/time-logs`, `/api/summary/daily`, `/api/auth/*`).
3. **Timer Continuity**: A running timer is persisted in `TimeLog` (`endTime IS NULL`), survives page refreshes and route changes, and computes live elapsed time client-side from the server's `startTime`.
4. **AI-Optional Creation**: Task creation works cleanly with structured inputs (`title`, `description`, `status`) even when no AI API key is configured; natural-language parsing and title/description suggestions are progressive enhancements.
5. **Visual Continuity**: Retain the existing dark-charcoal sidebar, crisp white surface cards, muted neutral canvas (`#F4F5F6`), and lime/lavender/coral accent palette.

---

## 2. Color Palette & Semantic Color Usage (`apps/web/tailwind.config.js`)

### Core Surfaces & Neutrals
| Token | Hex | Semantic Usage |
| --- | --- | --- |
| `charcoal-sidebar` | `#181A18` | Left navigation rail, primary dark KPI card, active timer widget, active calendar day cell |
| `on-charcoal-sidebar` | `#F5F6F5` | Primary text/icons on dark charcoal surfaces |
| `charcoal-elevated` | `#272A27` | Active sidebar navigation pill, dark progress track background |
| `on-charcoal-elevated` | `#FFFFFF` | Active navigation label |
| `light-surface-muted` | `#F4F5F6` | App canvas background, muted card interiors, secondary button hover |
| `light-surface` | `#FFFFFF` | Primary content cards, top bar, modals, auth card, table containers |
| `light-on-surface` | `#181A18` | Primary headings and body text |
| `light-on-surface-muted` | `#5E6368` | Subtitles, timestamps, metadata, table headers |
| `light-outline` | `#E5E7EB` | Card borders (`border-light-outline/60`), dividers, secondary button borders |
| `light-primary` | `#181A18` | Primary action buttons (`New Task`, `Sign In`, `Create Account`) |
| `light-on-primary` | `#FFFFFF` | Text/icons on primary dark buttons |

### Brand & Semantic Accents
| Token | Hex | On-Token | Semantic Usage |
| --- | --- | --- | --- |
| `lime-accent` | `#B6E843` | `#161B0E` | Active nav icon, running timer indicator/CTA, completed progress bars, primary highlight |
| `lavender-accent` | `#A7A2F7` | `#1B1938` | In-progress indicator, secondary chart series, confirm actions |
| `coral-accent` | `#F1998E` | `#2D120F` | Pending indicator, destructive/stop accents, alert highlights |
| `amber-accent` | `#F7BE49` | `#291D00` | Warning / attention indicators |

### Status Badges
- **Pending (`PENDING`)**: `bg-status-pending-bg` (`#FCE2DF`) / `text-on-status-pending-bg` (`#5E1C16`)
- **In Progress (`IN_PROGRESS`)**: `bg-status-progress-bg` (`#E7E5FD`) / `text-on-status-progress-bg` (`#2A246B`)
- **Completed (`COMPLETED`)**: `bg-status-completed-bg` (`#E9F8C8`) / `text-on-status-completed-bg` (`#263B08`)

---

## 3. Typography

- **Font Family**: `"Plus Jakarta Sans", sans-serif` (Google Fonts weights `400`, `500`, `600`, `700`) mapped to `font-display`, `font-headline`, `font-title`, `font-body`, `font-label`.
- **Icons**: `Material Symbols Outlined` (`wght,FILL@100..700,0..1`) with `.material-symbols-outlined` alignment rules in `apps/web/src/styles/index.css`.
- **Tabular Numbers**: Always apply `tabular-nums` to timers (`00:24:15`), durations (`1h 35m`), KPI counts, dates, and percentages.
- **Scale**:
  - `display-lg`: `40px/48px` (`700`, `-0.75px`) — large timer clock / hero metric
  - `headline-lg`: `24px/32px` (`600`, `-0.3px`) — page `<h1>` titles
  - `headline-md`: `18px/24px` (`600`, `-0.2px`) — card headers & KPI values
  - `title-md`: `15px/20px` (`600`) — section/task card titles
  - `body-md`: `13px/18px` (`400`) — default prose and table cells
  - `body-sm`: `12px/16px` (`400`) — helper text, timestamps, subtitles
  - `label-lg`: `13px/18px` (`600`) — buttons & active nav items
  - `label-sm`: `11px/14px` (`600`, `0.2px`) — badges, status pills, keyboard hints

---

## 4. Spacing, Borders, Radii & Shadows

- **Spacing Scale**: `gutter-xs` (`4px`), `gutter-sm` (`8px`), `gutter-md` (`12px`), `gutter-lg` (`16px`), `gutter-xl` (`24px`), `section` (`32px`).
- **Border Radius**: `sm` (`8px`), `DEFAULT` (`12px`), `md` (`14px`), `lg` (`18px` for KPI/task cards), `xl` (`24px` for main panels/modals), `2xl` (`28px` for sidebar shell), `full` (`9999px` for pills/buttons/avatars).
- **Elevation**: Flat, crisp surfaces using `border border-light-outline/60` on `#FFFFFF` over `#F4F5F6` canvas (no heavy drop shadows).
- **Transitions**: `duration-state-change` (`120ms ease-out`) for buttons/cards; `duration-surface-enter` (`240ms cubic-bezier(0.2, 0, 0, 1)`) for modals/drawers.

---

## 5. Main Application Layout & Navigation

- **App Shell (`DashboardLayout.tsx` — *Transformed*)**:
  - Desktop (`lg:` ≥ 1024px):
    - Pages with contextual side panel (e.g., Dashboard, Calendar): `grid-cols-1 lg:grid-cols-[236px_1fr_316px] gap-gutter-lg p-gutter-lg min-h-screen`
    - Dense workspace pages (Tasks Kanban, Task Detail, Analytics, Time Logs): `grid-cols-1 lg:grid-cols-[236px_1fr] gap-gutter-lg p-gutter-lg min-h-screen` (or collapsible contextual drawer) to maximize horizontal working room.
- **Left Sidebar (`Sidebar.tsx` — *Transformed*)**:
  - Brand: `TaskFlow` (with lime `layers` badge).
  - Primary Navigation (`NavLink`):
    1. `Dashboard` (`/`)
    2. `Tasks` (`/tasks`)
    3. `Calendar` (`/calendar`) *(spelling fixed from "Calender")*
    4. `Time Logs` (`/time-logs`) *(repurposed from `/team`)*
    5. `Analytics` (`/analytics`)
  - Bottom Section:
    - Compact **Active Timer Mini-Card** (when a timer is running, visible across all pages) OR quick-start prompt.
    - Footer links: `Settings` (`/settings`), `Log out` (action button calling `POST /api/auth/logout`).
    - *Removed*: `Go Premium` promo card, `Team` link, static `6 New` badge.
- **Top Bar (`TopBar.tsx` — *Transformed*)**:
  - Live search input (`Search tasks...` + `⌘ F` shortcut focus) instead of static `<span>`.
  - Authenticated user pill (name/initials, link to `/settings`) + `+ New Task` quick-create trigger.
  - *Removed*: Voice mic button, overlapping collaborator avatars, invite `+` button.
- **Right Contextual Panel (`RightSidebar.tsx` — *Transformed*)**:
  - **Dashboard**: `ActiveTimerCard` + Today's Focus summary (`completedTodayCount`, `tasksWorkedOnCount`).
  - **Calendar**: Selected Day Session Breakdown (date, total tracked time, chronological session list).
  - **Tasks / Task Detail / Time Logs / Analytics**: Omit right sidebar by default so Kanban columns, task details, charts, and log tables have full width.

---

## 6. Dashboard Design (`/` — *Transformed*)

- **Header**: Greeting (`Hello, {user.name}`), current date + browser timezone indicator, and `+ New Task` primary button.
- **Active Timer Banner / Card** (prominent when `GET /api/timer/active` is non-null): Dark charcoal card (`bg-charcoal-sidebar`) showing task title, live `HH:MM:SS` counter, link to `/tasks/:id`, and lime `Stop Timer` button.
- **4 KPI Cards** (from `GET /api/summary/daily`):
  1. **Today's Tracked Time** (dark charcoal card, e.g. `2h 45m`, lime dot)
  2. **Completed Today** (`completedTodayCount`)
  3. **In Progress** (`counts.inProgress`)
  4. **Pending** (`counts.pending`)
- **Middle Row**:
  - **Today's Task Breakdown** (replaces `ProjectAnalyticsCard` Gantt): Horizontal time-share bars per task worked on today (`tasksWorkedOn` from `/api/summary/daily`).
  - **Daily Status Split / Progress** (replaces `TaskProgressCard`): Completion ratio & status breakdown (`pending`, `inProgress`, `completed`).
- **Bottom Row**:
  - **Recent Tasks & Quick Actions** (replaces `CollaborationTable`): Shows user's recent tasks with `Title`, `Status` badge, `Total Tracked Time` (`totalSeconds` formatted), and inline `Start` / `Stop` timer button + link to `/tasks/:id`.

---

## 7. Task Kanban & Task Card Design (`/tasks` — *Transformed*)

- **Header**: `Tasks` title, live search & status filter controls, and `+ New Task` button (opening Task Creation modal/drawer).
- **4 Summary Cards**: `Total Tasks`, `Pending`, `In Progress`, `Completed` (computed from `/api/tasks`).
- **3-Column Kanban Board**: `Pending`, `In Progress`, `Completed`.
- **Task Card (`TaskCard.tsx` — *New*)**:
  - Title (links to `/tasks/:id`), description preview (2-line clamp), status pill, formatted `totalSeconds` (`tabular-nums`), and `updatedAt`/`completedAt` date.
  - **Direct Actions**:
    - `Start Timer` / `Stop Timer` button (disabled on `COMPLETED` tasks; highlights dark charcoal + lime when this task is actively running).
    - Quick status selector (`Pending` / `In Progress` / `Completed`) + `Edit` / `Delete` menu.
  - *Note on Priority & Due Date*: Visually supported in card metadata slot if added to schema later (see Backend Gaps).

---

## 8. Task Detail Page (`/tasks/:id` — *New*)

- **Breadcrumb**: `Tasks / {task.title}` + Back button.
- **Main Card**:
  - Editable title & description, status selector (`PENDING`, `IN_PROGRESS`, `COMPLETED`), `createdAt`, `updatedAt`, `completedAt`.
  - Action buttons: `Edit Task`, `Delete Task` (shows inline conflict warning if active timer is running, matching `409 ACTIVE_TIMER_EXISTS`).
- **Timer Control Panel** (`bg-charcoal-sidebar` when active):
  - Total tracked time (`totalSeconds`), current session live elapsed timer, `Start Timer` / `Stop Timer` button.
- **Task Time-Log History**:
  - Chronological list of sessions from `GET /api/tasks/:id/time-logs` (`date`, `startTime` — `endTime`, `duration`, or `Running...` badge).

---

## 9. Timer Component & Persistent Timer Behavior (*New*)

- **Global Timer Context / Hook (`useActiveTimer.ts` — *New*)**:
  - Hydrates on app load via `GET /api/timer/active`.
  - Stores `{ id, taskId, taskTitle, taskStatus, startTime }` in React state/context.
  - Runs a `1000ms` `setInterval` computing `elapsedSeconds = Math.floor((Date.now() - Date.parse(startTime)) / 1000)`—never drifting on tab sleep or lost on refresh.
  - Exposes `startTimer(taskId)` (`POST /api/tasks/:id/timer/start`) and `stopTimer(taskId)` (`POST /api/tasks/:id/timer/stop`), refreshing task lists and daily summary after mutations.
- **Persistent UI**:
  - **Sidebar Mini-Widget** (all authenticated pages) + **Dashboard Active Timer Card** + **Task Card / Task Detail** controls.
  - Shows task title, live `HH:MM:SS`, `Stop` button, and link to `/tasks/:id`.

---

## 10. Calendar & Time-Session Visualization (`/calendar` — *Transformed*)

- **Purpose**: Inspect **what was worked on each day and time spent per task** using real `TimeLog` records (`GET /api/time-logs?from=...&to=...` and `GET /api/summary/daily?date=YYYY-MM-DD&tz=...`).
- **Recommended Hybrid Layout**:
  - **Primary Left/Center Panel**: Month calendar grid (navigable prev/next month, `Today` button) where each date cell shows total tracked duration pill (e.g., `2h 15m` in lime/lavender) and up to 2 task-session chips; clicking any date selects it (dark charcoal highlight). Optional `Month` / `Day Timeline` view toggle.
  - **Contextual Right Panel**: Selected Day Timeline (`YYYY-MM-DD`) showing total tracked time for that day and chronological session rows:
    `10:30 AM — 11:45 AM | Implement authentication | 1h 15m`
    (linking each session's task title to `/tasks/:id`).

---

## 11. Time-Log History (`/time-logs` — *Replaces `/team`*)

- **Header**: `Time Logs` title + `Task` dropdown filter + `From` / `To` date-range inputs + pagination controls.
- **Daily Total Banner**: Displays total duration across the filtered results (or selected date via `/api/summary/daily`).
- **Chronological Session Table** (reusing `CollaborationTable` visual styling):
  - Columns: `Task` (link to `/tasks/:id`), `Date`, `Start Time`, `End Time` (or `Active` lime badge), `Duration` (`tabular-nums`).
- **Empty State**: Clean card with clock icon, `"No time logs recorded yet"`, and CTA link to `/tasks` to start a timer.

---

## 12. Analytics & Chart Patterns (`/analytics` — *Transformed*)

- **Header**: `Analytics` title + date-range selector (`Last 7 Days`, `Last 30 Days`).
- **4 Personal KPI Cards**:
  1. `Total Time Tracked` (dark card, summed from `/api/time-logs`)
  2. `Completed Tasks` (count from `/api/tasks?status=COMPLETED`)
  3. `Completion Rate` (`completed / totalTasks * 100%`)
  4. `Avg Daily Tracked` (total tracked / active days in range)
- **Charts** (retaining existing visual patterns):
  - **Daily/Weekly Tracked Hours Bar Chart**: 7-day bar chart (`Mon`–`Sun`) built from actual `TimeLog` durations grouped by day in the user's timezone.
  - **Task Status Distribution Donut Chart**: Reuses the inline SVG donut (`#B6E843` Completed, `#A7A2F7` In Progress, `#F1998E` Pending) driven by real task counts.
- **Task Time Breakdown Table**: Top tasks by tracked time (`Task Title`, `Status`, `Sessions`, `Total Time`).
- *Removed*: `Top Contributors`, team velocity, review turnaround, and contributor rankings.

---

## 13. Authentication Forms (`/login`, `/signup` — *New*)

- **Standalone Layout (`AuthLayout.tsx` — *New*)**: Centered card (`max-w-md w-full bg-light-surface rounded-2xl p-gutter-xl border border-light-outline/60`) on `bg-light-surface-muted` with `TaskFlow` brand header.
- **Login (`/login`)**: Email + password inputs (styled with `@tailwindcss/forms` + `rounded-lg border-light-outline`), inline Zod validation errors, submit button (`Sign In`) with loading spinner, server error alert (`401`), and link to `/signup`.
- **Signup (`/signup`)**: Name + email + password inputs, Zod validation, submit button (`Create Account`) with loading state, `409` duplicate-email error handling, and link to `/login`.
- **Route Protection (`ProtectedRoute.tsx` — *New*)**: Hydrates session via `GET /api/auth/me`; redirects unauthenticated users to `/login` and authenticated users away from `/login`/`/signup` to `/`.

---

## 14. Natural-Language Task Creation (*New*)

- **Task Creation Modal / Drawer (`TaskFormModal.tsx` — *New*)**:
  - Accessible from Dashboard, TopBar, and Tasks page (`+ New Task`).
  - **Two Modes (or Progressive Enhancement)**:
    1. **Quick Natural-Language Input**: Single text field (e.g., `"Complete the DBMS assignment by Friday. It is high priority."`) with optional `AI Suggest` button that pre-fills `title` and `description` when an AI endpoint is available—or falls back cleanly to using the text as the task title if AI is unavailable/disabled.
    2. **Structured Fields**: `Title` (required), `Description` (optional), `Status` (`PENDING` default, `IN_PROGRESS`, `COMPLETED`), validated with `createTaskSchema` from `@taskflow/shared`.

---

## 15. Profile & Settings (`/settings` — *New*)

- **Focused Single-User Account Page**:
  - **Profile Card**: Displays authenticated user's `name`, `email`, and `createdAt` from `GET /api/auth/me`.
  - **Session & Timezone Info**: Shows detected browser IANA timezone (`Intl.DateTimeFormat().resolvedOptions().timeZone`) used for daily summaries.
  - **Account Actions**: `Log Out` button (`POST /api/auth/logout` -> redirect to `/login`).
  - *Excluded*: Team roles, workspace billing, "Go Premium" subscription management.

---

## 16. Reusable Component Inventory

### Reuse As-Is (or Minor Props)
- `apps/web/src/layouts/DashboardLayout.tsx` (add `rightSidebar?: ReactNode` prop to allow omitting right sidebar on dense pages)
- `apps/web/src/components/KpiCards.tsx` (parameterize title/value/subtitle/accent props into a generic `StatCard` / `KpiGrid`)
- `apps/web/src/styles/index.css` (`.material-symbols-outlined`, `.striped-track`)

### Transform Existing Components
- `apps/web/src/components/Sidebar.tsx` → `TaskFlow` nav links (`/`, `/tasks`, `/calendar`, `/time-logs`, `/analytics`, `/settings`), active timer mini-widget, real logout action; remove `Go Premium` & `Team`.
- `apps/web/src/components/TopBar.tsx` → controlled search input (`⌘ F`), user avatar/name pill, `+ New Task` trigger; remove team avatars/invite/mic.
- `apps/web/src/components/RightSidebar.tsx` → contextual panel slot (Dashboard active timer/today focus, Calendar selected-day timeline); remove `Recent Meeting` and `Schedule Meeting`.
- `apps/web/src/components/CollaborationTable.tsx` → generalize into `TimeLogTable.tsx` / `RecentTasksTable.tsx`.
- `apps/web/src/components/ProjectAnalyticsCard.tsx` & `TaskProgressCard.tsx` → transform into `DailyBreakdownCard.tsx` and `StatusSummaryCard.tsx`.

### Newly Proposed Components
- **Auth**: `AuthLayout.tsx`, `ProtectedRoute.tsx`, `LoginPage.tsx`, `SignupPage.tsx`, `AuthContext.tsx`
- **Tasks**: `TaskCard.tsx`, `TaskFormModal.tsx`, `TaskDetailPage.tsx`, `StatusBadge.tsx`, `DeleteTaskDialog.tsx`
- **Timer & Logs**: `ActiveTimerContext.tsx`, `ActiveTimerBanner.tsx`, `SidebarTimerWidget.tsx`, `TimeLogsPage.tsx`, `TimeLogTable.tsx`
- **Settings**: `SettingsPage.tsx`
- **Shared UI**: `EmptyState.tsx`, `LoadingSkeleton.tsx`, `ErrorBanner.tsx`, `ConfirmDialog.tsx`

---

## 17. Loading, Empty, Error & Success States

- **Loading**: Skeleton cards (`animate-pulse bg-light-surface-muted rounded-lg`) matching exact KPI/Kanban/table dimensions; button spinners with `disabled` state during mutations.
- **Empty States**: Friendly centered card with Material Symbol icon, concise message (e.g., `"No tasks in Pending"`, `"No time logged for this date"`), and primary action button (`+ New Task` or `Start Timer`).
- **Error States**: Non-intrusive inline error banner (`bg-status-pending-bg text-on-status-pending-bg rounded-lg px-gutter-md py-gutter-sm`) displaying API `message` (e.g., `409 ACTIVE_TIMER_EXISTS`, `401`, `400`), never exposing raw stack traces.
- **Success Feedback**: Lightweight toast notification (`bg-charcoal-sidebar text-on-charcoal-sidebar rounded-full`) for task created/updated/deleted and timer started/stopped.

---

## 18. Responsive Design Rules

- **Mobile (`< 768px`)**: Single-column stack; collapsible mobile navigation drawer replacing fixed left sidebar; KPI cards in 2-column grid (`grid-cols-2`); Kanban columns stacked vertically; tables wrapped in `overflow-x-auto`.
- **Tablet (`768px–1023px`)**: Single-column main area with slide-over sidebar drawer; 2-column member/card grids; calendar cells compact.
- **Desktop (`≥ 1024px`)**: Persistent `236px` left sidebar; `1fr` main workspace; optional `316px` right contextual panel on Dashboard & Calendar; 3-column Kanban & 4-column KPI grids at `xl:` (`1280px`).

---

## 19. Accessibility & Interaction Conventions

- Semantic landmarks (`<aside>`, `<nav aria-label="Main navigation">`, `<main>`, `<header>`), single `<h1>` per page.
- Keyboard navigation: `⌘ F` / `Ctrl+F` focuses task search; `Escape` closes modals/drawers; visible focus rings (`focus-visible:outline-2 focus-visible:outline-lime-accent`) on all buttons, links, and inputs.
- All icon-only buttons require `aria-label`; decorative icons/images use `aria-hidden="true"` or `alt=""`.
- Status is never conveyed by color alone—always pair color dots/badges with explicit text labels (`Pending`, `In Progress`, `Completed`).
