# Phase 7 — Time Logs, Settings & Frontend Cleanup

Implement Phase 7 of the TaskFlow frontend transformation. Work only on this phase. Do not start responsive polish, final E2E testing, or deployment (Phase 8).

## Project context

TaskFlow is a personal task and time-tracking application.

Architecture:
- Bun workspaces + Turborepo
- Frontend: React, Vite, TypeScript
- Backend: Express + TypeScript running with Bun
- Database: PostgreSQL on Neon, Prisma 7
- Shared types and Zod schemas: `packages/shared`
- API client: `apps/web/src/lib/api.ts`

The frontend already has completed:
- Authentication and protected routes
- Persistent shared timer architecture
- Task CRUD, Kanban, natural-language task creation, and task details
- Real productivity dashboard and daily summary
- Calendar with daily timeline
- Personal productivity analytics

Read these files before implementation:
- `docs/design-system.md`
- `docs/frontend-transformation-plan.md`
- `apps/web/src/lib/api.ts`
- `apps/web/src/routes/AppRouter.tsx`
- `apps/web/src/components/Sidebar.tsx`
- `apps/web/src/components/DashboardLayout.tsx`
- `apps/web/src/components/TimeLogTable.tsx`
- `apps/web/src/pages/CalendarPage.tsx`
- `apps/web/src/pages/AnalyticsPage.tsx`
- `apps/web/src/features/auth/AuthContext.tsx`
- `apps/web/src/features/timer/ActiveTimerContext.tsx`

Inspect the actual code and API response types before making assumptions.

## Part A — Time Logs page

Transform the existing `/time-logs` route into a complete personal time-log history page.

### Data source

Use the existing backend endpoint:

`GET /api/time-logs`

Inspect its actual query parameters and response structure. Reuse the existing `timeLogApi` if it is already implemented.

Do not create duplicate API clients or hardcode mock data.

### Required functionality

1. Display a chronological list/table of time sessions.
2. Show:
   - Task title, linked to `/tasks/:id`
   - Session date
   - Start time
   - End time, only when the session has ended
   - Duration
   - Active status for ongoing sessions
3. Provide date-range filtering.
4. Provide task filtering using actual user tasks from the API.
5. Display the total tracked duration for the currently selected range.
6. Display daily grouped totals or a useful daily breakdown.
7. Support pagination and ensure the selected filters are preserved when changing pages.
8. Refresh appropriately after timer start/stop using the existing `timerRevision` mechanism.
9. Handle empty results, loading, API errors, and retry.

### Important time-handling requirements

- Use the browser's IANA timezone.
- Display timestamps in the user's local timezone.
- An active session has `endTime === null`; display it as Running or Active.
- Never invent an end time for active sessions.
- Do not count an active session twice.
- Avoid counting sessions outside the selected date range.
- Inspect the backend's actual filtering semantics before implementing date filters.
- If the existing endpoint filters only by `startTime`, document the limitation and implement the safest practical client-side behavior. Do not silently claim complete overlap-based filtering.
- Reuse existing formatting and duration utilities wherever possible.

Reuse `TimeLogTable.tsx` if it is appropriate. Improve it rather than creating a duplicate component without reason.

## Part B — Settings page

Transform `/settings` into a useful account settings page.

Use the actual authenticated user returned by `GET /api/auth/me` through the existing AuthContext.

Display:
- User's name
- Email address
- Account creation date, if returned by the API
- Detected browser timezone using the existing timezone utility

Include a working logout button using the existing authentication flow.

Requirements:
- Do not expose password hashes, tokens, or internal database fields.
- Do not add profile editing unless a corresponding backend endpoint already exists.
- Do not store authentication details in localStorage or sessionStorage.
- Handle missing optional user fields gracefully.

## Part C — Navigation and routes

Update the sidebar/navigation:
- Remove Team.
- Add Time Logs linking to `/time-logs`.
- Add Settings linking to `/settings`.
- Preserve Dashboard, Tasks, Calendar, and Analytics.
- Preserve the existing active navigation styling and responsive behavior.

Verify:
- `/time-logs` is protected.
- `/settings` is protected.
- Unauthenticated users are redirected through the existing auth flow.
- `/team` redirects to `/time-logs` or another intentional destination.
- No navigation item points to a nonexistent route.

## Part D — Remove obsolete demo content

Inspect the frontend for:
- Unused mock data
- Old team/contributor/velocity demo components
- Unused demo-only pages
- Dead imports and obsolete route references

Remove only files and code that are genuinely unused.

Before deleting a file:
1. Search for all imports and references.
2. Confirm it is not used by another page or component.
3. Preserve shared design-system components and assets that remain relevant.

Do not perform broad destructive cleanup.

## Part E — Quality and verification

Add or update focused unit tests for any new date filtering, grouping, duration aggregation, or other pure utilities.

Run:
- Relevant frontend unit tests
- `bun run check-types`
- `bun run --filter @taskflow/web build`

Inspect the final changes for:
- TypeScript errors
- Unused imports
- Mock data still appearing in the Time Logs or Settings pages
- Incorrect active-session end times
- Duplicate duration calculations
- Broken navigation
- Accidental changes to completed phases

## Constraints

- Implement Phase 7 only.
- Do not rebuild the application.
- Preserve the existing TaskFlow design language from `docs/design-system.md`.
- Reuse the shared API client, authentication context, timer context, types, and utilities.
- Do not change database schema or create migrations unless a genuine blocker is discovered. If one is discovered, stop and report it before making schema changes.
- Do not modify authentication or timer architecture unnecessarily.
- Do not start Phase 8.

## Final report

When finished, report:

1. Files created, modified, and deleted.
2. Time Logs functionality and filters implemented.
3. Settings information and logout behavior.
4. Navigation and route changes.
5. Cleanup performed.
6. Tests, typecheck, and build results.
7. Any backend limitations or unresolved issues.
8. Anything that needs my review before Phase 8.

Stop after Phase 7 and wait for my review.
