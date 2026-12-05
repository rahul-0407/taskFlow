# TaskFlow — Frontend Implementation Phase 6: Personal Productivity Analytics

Phases 1–5 are complete and verified.

Now implement **Phase 6 only: Transform the existing Analytics page into a real, API-backed personal productivity analytics dashboard.**

Read:

- `docs/design-system.md`
- `docs/frontend-transformation-plan.md`

Inspect the actual existing implementation before modifying anything:

- `apps/web/src/pages/AnalyticsPage.tsx`
- Existing chart components and SVG chart implementations.
- `apps/web/src/lib/api.ts`
- `apps/web/src/lib/formatDuration.ts`
- `apps/web/src/lib/calendarUtils.ts`
- `apps/web/src/features/timer/ActiveTimerContext.tsx`
- Shared `TaskDto`, `TimeLogDto` and related types.
- Backend task and time-log endpoints.
- Backend filtering, sorting and pagination behaviour.

Use actual backend response structures. Do not invent fields or endpoints.

## 1. Transform the Analytics page

Remove all project/team-oriented analytics.

Replace them with personal productivity analytics.

The page should feel like a polished productivity reporting dashboard, consistent with the existing TaskFlow design system.

Keep useful existing visual patterns such as KPI cards, bar charts and donut charts, but redesign the actual metrics and labels.

## 2. Date range selection

Provide at least:

- Last 7 Days.
- Last 30 Days.

Clearly display the selected date range.

Use the user's IANA timezone from the existing `getBrowserTimeZone()` utility.

Date boundaries must be calculated consistently with the calendar and daily-summary pages.

Switching the range must refresh the relevant analytics data.

Avoid mixing UTC calendar dates with browser-local calendar dates.

## 3. Productivity KPI cards

Display metrics that can be calculated accurately from the actual backend records.

Recommended metrics:

- Total tracked time.
- Tasks completed.
- Average tracked time per active day.
- Number of tasks worked on.
- Completion rate, if the available task data supports an accurate calculation.

Use the actual meaning of each field.

For example:

- Total tracked time should be based on actual time-log durations within the selected date range.
- Tasks worked on should count distinct tasks with sessions in the range.
- Average daily tracked time should divide by days with actual tracked activity, not automatically by all calendar days.
- Completion rate must have a clearly defined denominator and must not be misleading.

If a metric cannot be calculated accurately with existing API responses, do not fabricate it.

## 4. Daily productivity bar chart

Create a chart showing tracked time per day across the selected date range.

Requirements:

- Seven bars for the last seven days.
- Thirty daily values for the last thirty days, or an equally clear weekly grouping if that produces a more usable chart.
- Show dates or weekday labels.
- Show tracked duration in a readable format.
- Handle days with zero activity.
- Display a useful empty state when no sessions exist.
- Make the chart responsive.

Use existing chart patterns or create a reusable component.

Do not introduce a large charting dependency unless genuinely necessary.

## 5. Task time distribution

Create a section showing which tasks consumed the most tracked time.

Display:

- Task title.
- Total tracked time in the selected range.
- Proportion of total tracked time.
- Link to task details.

A horizontal bar chart or ranked list may be clearer than a donut chart.

You may retain the existing SVG donut pattern if it provides useful information.

Avoid showing many tiny chart segments that are difficult to understand.

Group small categories into an appropriate Other category if necessary.

## 6. Task completion and status overview

Show personal task completion information using actual task records.

Possible metrics:

- Completed tasks.
- Pending tasks.
- In-progress tasks.
- Completion rate.

Inspect the backend and available task fields before deciding how to represent completed tasks within a selected date range.

Important:

- Do not assume `createdAt` means a task was completed during the selected range.
- If `completedAt` is available, use it appropriately.
- Clearly distinguish current status distribution from tasks completed during a date range.
- Do not mix these two concepts into one misleading chart.

## 7. Data fetching and pagination

Use the actual existing endpoints:

- `GET /api/time-logs`
- `GET /api/tasks`

Inspect supported filters, date parameters, pagination metadata and response shapes.

Do not assume that `limit=100` returns the complete history.

Implement correct pagination or an appropriate aggregation strategy.

Avoid silently truncating analytics data.

If the current backend makes efficient range aggregation difficult, report the limitation and recommend a dedicated summary endpoint rather than displaying incomplete metrics.

Do not add a backend endpoint without first establishing that the current API cannot support the requirement efficiently.

## 8. Data processing architecture

Keep analytics calculations separate from presentation components.

Consider creating:

`apps/web/src/lib/analyticsUtils.ts`

Possible pure helper functions:

- Calculate total tracked seconds.
- Group sessions by local date.
- Group sessions by task.
- Calculate average tracked time per active day.
- Calculate chart values.
- Calculate percentages.
- Calculate task completion metrics.

Use the existing duration and calendar utilities where appropriate.

Ensure calculations handle:

- Timezone boundaries.
- Sessions crossing midnight.
- Active sessions.
- Missing or zero durations.
- Empty datasets.
- Duplicate task records.
- Pagination.

Do not double-count sessions or active timer duration.

The same session must not be counted twice just because it crosses midnight.

## 9. Active timer handling

If a timer is currently running, decide carefully whether its elapsed time should be included in the selected range.

For the current day, the active timer may contribute elapsed time if the selected date range includes today.

Do not include the same elapsed time both from an active TimeLog and separately from `ActiveTimerContext`.

Document the calculation clearly.

Use `ActiveTimerContext` for the live display if useful, without creating another timer implementation.

Avoid refetching analytics data every second.

## 10. Visual and UX quality

Use `docs/design-system.md`.

Preserve:

- Existing typography.
- Lime, lavender and coral accents.
- Rounded card style.
- Consistent spacing.
- Dark sidebar and light workspace.

Create a clean visual hierarchy:

1. Page heading and date-range selector.
2. KPI cards.
3. Daily tracked-time chart.
4. Task time distribution.
5. Task status/completion overview.

Use your design judgment to make this look like a genuine productivity analytics product.

Ensure desktop, tablet and mobile layouts work correctly.

## 11. Loading, empty and error states

Implement:

- Loading skeletons.
- Empty analytics state.
- API error and retry.
- Range-switching loading feedback.
- Accessible chart descriptions or equivalent text summaries.

Never show zero metrics when the underlying API request failed.

## 12. Testing and verification

Add tests for pure analytics helpers.

Verify:

1. Last 7 days includes exactly the intended local dates.
2. Last 30 days includes exactly the intended local dates.
3. Daily totals are calculated correctly.
4. Sessions crossing midnight are split correctly without double-counting.
5. Task time totals are correct.
6. Tasks are ranked by tracked time correctly.
7. Average tracked time per active day is correct.
8. Zero-activity days appear correctly.
9. Completed-task metrics use the correct completion date/definition.
10. Active timer time is not counted twice.
11. Pagination includes all required records.
12. Range switching updates every chart and KPI.
13. API failures do not display misleading zero values.
14. Dashboard, Kanban and calendar remain functional.

Run:

- `bun run check-types`
- `bun run --filter @taskflow/web build`
- Relevant frontend tests.
- Existing backend tests if backend code changes.

## 13. Important restrictions

- Implement Phase 6 only.
- Do not implement the Time Logs page.
- Do not implement Settings.
- Do not modify Prisma schema.
- Do not invent productivity metrics.
- Do not use mock data.
- Do not assume an arbitrary API page size represents the entire history.
- Do not create a second timer implementation.
- Do not rebuild the frontend from scratch.
- Preserve Phases 1–5.
- Do not start Phase 7.

If the current backend API cannot support accurate or efficient analytics, report the exact limitation and proposed solution.

## 14. Final report

Report:

1. Files created and modified.
2. Analytics metrics implemented and their definitions.
3. Date-range and timezone handling.
4. Chart components and calculations.
5. Task time distribution implementation.
6. Task completion metric definitions.
7. Pagination and data completeness strategy.
8. Active timer calculation handling.
9. Tests and build results.
10. Any unresolved backend limitations.

Stop after Phase 6.
