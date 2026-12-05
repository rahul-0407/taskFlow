# TaskFlow — Frontend Implementation Phase 4: Real Dashboard and Daily Productivity Summary

Phases 1, 2 and 3 are complete and verified.

Now implement **Phase 4 only: Transform the existing Dashboard into a real, API-backed personal productivity dashboard.**

Read:

- `docs/design-system.md`
- `docs/frontend-transformation-plan.md`

Inspect the actual existing implementation before making changes.

Important files:

- `apps/web/src/pages/DashboardPage.tsx`
- `apps/web/src/layouts/DashboardLayout.tsx`
- `apps/web/src/components/RightSidebar.tsx`
- `apps/web/src/components/KpiCards.tsx`
- `apps/web/src/components/ActiveTimerBanner.tsx`
- `apps/web/src/features/timer/ActiveTimerContext.tsx`
- `apps/web/src/lib/api.ts`
- `apps/web/src/pages/TasksPage.tsx`
- Backend daily-summary and task endpoints.
- Shared `DailySummaryDto`, `TaskDto` and related types.

Use actual API response structures. Do not invent fields or endpoints.

## 1. Transform the dashboard

Preserve the existing TaskFlow visual identity and useful dashboard layout.

Replace all project/team-oriented content with personal productivity information.

The dashboard should include:

### A. Today's productivity KPI cards

Display appropriate real metrics, such as:

- Total time tracked today.
- Tasks worked on today.
- Tasks completed today.
- Pending/in-progress tasks.

Use the actual fields available in `DailySummaryDto`.

Do not calculate or label a metric incorrectly merely to fill a card.

### B. Active timer

Integrate the existing `ActiveTimerBanner`.

When a timer is active, show:

- Task title.
- Live elapsed time.
- Stop action.
- Link to task details.

When no timer is active, show a useful idle state or a quick-start suggestion.

Use `useActiveTimer()` exclusively. Do not create another timer state or interval.

### C. Today's task activity

Create a useful daily breakdown showing:

- Tasks worked on today.
- Time spent on each task.
- Total tracked time per task.
- Completed/pending/in-progress information where supported.

Use actual daily summary data.

Make task titles link to `/tasks/:id`.

### D. Recent tasks

Transform the old collaboration/project table into a Recent Tasks section.

Display real tasks sorted by recent activity, using the backend-supported sorting and pagination parameters.

Include useful information:

- Title.
- Status.
- Total tracked duration.
- Updated time, if available.

Provide a link to view all tasks.

### E. Task status overview

Transform the old project-progress widget into a personal task-status summary.

Show pending, in-progress and completed counts using real task data.

Avoid unnecessary charts if a compact status summary communicates the information better.

## 2. Daily summary API integration

Use:

`GET /api/summary/daily?date=YYYY-MM-DD&tz=<IANA timezone>`

Requirements:

- Determine the user's current local date.
- Detect timezone using `Intl.DateTimeFormat().resolvedOptions().timeZone`.
- Send the timezone in the format expected by the backend.
- Avoid assuming the server timezone is the user's timezone.
- Handle date boundaries correctly.
- Refresh summary data after task/timer mutations where appropriate.

Use the existing API client.

If a daily-summary API method does not exist, add a typed method after verifying the actual endpoint response.

## 3. Recent tasks integration

Use the actual supported `GET /api/tasks` parameters.

Fetch a reasonable number of recent tasks.

Do not fetch an arbitrary unlimited number of records.

Show a loading state, error state and empty state.

## 4. Data synchronization

The dashboard must update when:

- A task is created.
- A task is edited.
- A task is deleted.
- A task status changes.
- A timer starts.
- A timer stops.

Use the existing `timerRevision` or a clean shared invalidation approach.

Do not refetch the entire dashboard every second.

The timer display should tick locally through `ActiveTimerContext`.

Refresh summary and task data after relevant mutations.

## 5. Right sidebar redesign

Transform the existing `RightSidebar.tsx` into a contextual productivity sidebar.

Possible content:

- Active timer.
- Today's focus.
- Daily task breakdown.
- Quick task creation.
- Recent activity.

Use your design judgment. Avoid duplicating all dashboard cards in the sidebar.

The sidebar should complement the main dashboard rather than compete with it.

## 6. Remove project-management content from dashboard

Remove or transform:

- Project analytics.
- Project progress.
- Team collaboration.
- Contributor statistics.
- Meeting widgets.
- Subscription/premium content.

Do not remove reusable components that other pages still depend on.

Preserve the existing dashboard design language.

## 7. UX and responsive requirements

Include:

- Loading skeletons.
- Empty states.
- API error handling and retry.
- Clear time formatting.
- Consistent status badges.
- Responsive card layout.
- Usable mobile dashboard.
- Accessible controls.

Use existing reusable components where possible.

Create new components only when they improve clarity or reuse.

## 8. Testing and verification

Verify:

1. Dashboard loads actual data from Neon through the backend.
2. Today's total time matches the daily-summary API.
3. Task counts match actual backend records.
4. Tasks worked on today are displayed correctly.
5. Completed tasks are represented correctly.
6. Active timer banner displays the shared timer state.
7. Stopping the timer refreshes daily metrics.
8. Creating/editing/deleting tasks updates relevant dashboard data.
9. Timezone and date boundaries are handled correctly.
10. Empty state works for a new user.
11. Network errors do not produce misleading zero values.
12. No old project/team mock data remains on the dashboard.

Run:

- `bun run check-types`
- `bun run --filter @taskflow/web build`
- Relevant frontend tests.
- Existing backend tests if backend code changes.

## 9. Important restrictions

- Implement Phase 4 only.
- Do not implement Calendar.
- Do not implement Analytics.
- Do not implement Time Logs page.
- Do not modify Prisma schema.
- Do not create fake productivity metrics.
- Do not use mock data.
- Do not create a second timer implementation.
- Do not rebuild the dashboard from scratch.
- Preserve completed authentication, task and timer functionality.
- Do not start Phase 5.

If an actual backend response does not contain a metric required by the design, report the gap rather than inventing the metric.

## 10. Final report

Report:

1. Files created and modified.
2. Dashboard sections implemented.
3. Actual endpoints integrated.
4. Daily summary and timezone handling.
5. Timer integration.
6. Data synchronization strategy.
7. Removal of old dashboard mock/project content.
8. Tests and build results.
9. Unresolved issues.

Stop after Phase 4.
