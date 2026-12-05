# TaskFlow — Frontend Implementation Phase 5: Time-Tracking Calendar and Daily Timeline

Phases 1–4 are complete and verified.

Now implement **Phase 5 only: Transform the existing Calendar page into a real time-tracking calendar backed by persisted TimeLog records.**

Read:

- `docs/design-system.md`
- `docs/frontend-transformation-plan.md`

Inspect the actual implementation before changing files:

- Existing `CalendarPage.tsx`
- `DashboardLayout.tsx`
- `RightSidebar.tsx`
- `api.ts`
- Shared `TimeLogDto` and `DailySummaryDto`
- Backend time-log routes, controllers, services and summary implementation
- Existing timer context and duration utilities

Use the actual backend response structures. Do not invent fields or endpoints.

## 1. Product objective

The calendar must answer:

- On which days did I work?
- Which tasks did I work on?
- When did each session start and end?
- How long did I work on each task?
- How much total time did I track that day?

This is a time-tracking calendar, not a meeting calendar or task due-date calendar.

## 2. Retain and transform the monthly calendar

Keep the useful visual structure of the existing calendar.

Transform its content to represent actual time-tracking activity.

Each date cell should show appropriate information derived from TimeLog records, such as:

- Total tracked time for that date.
- Number of tracking sessions.
- A small number of task/session indicators.
- Visual intensity based on tracked activity, if appropriate.

Use clear and consistent colours that fit the existing TaskFlow design system.

Do not overcrowd date cells. On dates with many sessions, show a compact summary and let the user inspect the detailed timeline.

## 3. Calendar navigation

Support:

- Previous month.
- Next month.
- Today button.
- Current month/year label.
- Selecting a date.
- Clear selected-date highlighting.

Ensure that month transitions handle year boundaries correctly.

Use a consistent definition of the user's local timezone.

## 4. Daily chronological timeline

When a date is selected, show its actual tracking sessions in chronological order.

The timeline should display:

- Task title.
- Session start time.
- Session end time.
- Duration.
- A visual time-range indicator.

Example:

`10:30 AM ━━━━━━━━━ 11:45 AM`
`Implement authentication`
`1h 15m`

Another possible design is a compact chronological table with a thick coloured duration bar.

Use your design judgment to choose the clearest presentation.

Do not simply reproduce a generic table if a visual timeline communicates the information better.

Each task title should link to `/tasks/:id`.

## 5. Month and daily activity data

Use:

`GET /api/time-logs`

Inspect the backend implementation to confirm:

- Supported date filter names.
- Pagination behaviour.
- Response structure.
- How active sessions are represented.
- Whether date filtering uses start time or session overlap.

Load all required sessions for the visible calendar month.

Do not silently display incomplete calendar data if the API is paginated.

If necessary, implement page-by-page fetching or an appropriate load-more mechanism.

For the selected day, use:

`GET /api/summary/daily?date=YYYY-MM-DD&tz=<IANA timezone>`

Use this endpoint for authoritative timezone-aware daily totals and task breakdowns.

If the endpoint provides a task-wise breakdown, use it to supplement the session timeline.

Do not invent a new backend endpoint.

## 6. Timezone and midnight-crossing sessions

This is critical.

Use the user's detected IANA timezone through the existing `getBrowserTimeZone()` utility.

Make sure:

- The calendar displays dates in the user's timezone.
- Session times are displayed in the user's timezone.
- Daily totals agree with the backend daily-summary endpoint.
- A session crossing midnight is represented consistently.
- Sessions are not double-counted.
- Date navigation does not accidentally use the server timezone.

Inspect how the backend handles sessions crossing midnight.

If the time-log list endpoint does not return enough information to represent a session on both affected calendar dates, report that limitation rather than silently misrepresenting the data.

An active session should be displayed as currently running, without fabricating an end time.

## 7. Right sidebar integration

Transform the existing contextual `RightSidebar` for the calendar.

It should show information relevant to the selected date:

- Selected date.
- Total tracked time.
- Tasks worked on.
- Chronological session summary.
- Link to the corresponding task details.

Do not duplicate the entire calendar in the sidebar.

On narrow screens, present the selected-day information below the calendar or in an appropriate responsive panel.

## 8. Active timer integration

Use the existing `ActiveTimerContext`.

If a timer is currently running:

- Clearly identify its task.
- Display its live elapsed duration.
- Mark it as an active session.
- Link to the task details.

Do not create another timer state or another interval.

Do not invent an end time for an active session.

## 9. Calendar design quality

Use the approved design system.

Preserve:

- Existing typography.
- Rounded card language.
- Lime, lavender and coral accents.
- Light workspace and dark sidebar.
- Existing spacing conventions.

Create or refactor components where useful, for example:

- CalendarHeader
- MonthGrid
- CalendarDayCell
- SelectedDayTimeline
- TimeSessionItem
- DailyActivitySummary

These names are suggestions, not mandatory architecture.

Use creativity and design judgment to make the calendar feel purpose-built for TaskFlow.

The result should work well on desktop, tablet and mobile.

## 10. Loading, empty and error states

Handle:

- Initial month loading.
- Month navigation loading.
- No activity on a selected day.
- No activity during an entire month.
- API errors and retry.
- Partial pagination failures.
- Active timer display.
- Invalid or missing task references.

Never treat a failed API request as a day with zero tracked time.

## 11. Testing and verification

Verify:

1. Month navigation works, including December/January transitions.
2. Selecting a date loads the correct daily summary.
3. Actual TimeLog records appear on the correct dates.
4. Sessions are ordered chronologically.
5. Session start/end times are formatted correctly.
6. Session durations are displayed accurately.
7. Task links navigate to the correct task details.
8. Dates without activity show an appropriate empty state.
9. Active sessions do not display fabricated end times.
10. Month data handles pagination correctly.
11. Midnight-crossing sessions agree with backend daily summaries.
12. Calendar dates and session times use the browser timezone.
13. Existing dashboard, task and timer functionality remains intact.

Run:

- `bun run check-types`
- `bun run --filter @taskflow/web build`
- Relevant frontend tests.
- Existing backend tests if backend code was changed.

## 12. Important restrictions

- Implement Phase 5 only.
- Do not implement Analytics.
- Do not implement the Time Logs page.
- Do not modify Prisma schema.
- Do not invent calendar data.
- Do not use task creation dates as tracking sessions.
- Do not create a second timer implementation.
- Do not modify backend logic unless an actual API limitation blocks correct calendar behaviour; report the limitation first.
- Do not rebuild the frontend from scratch.
- Preserve Phases 1–4.
- Do not start Phase 6.

## 13. Final report

Report:

1. Files created and modified.
2. Calendar layout and components.
3. Actual API endpoints and filters used.
4. Month pagination strategy.
5. Selected-day timeline behaviour.
6. Timezone and midnight-crossing handling.
7. Active timer integration.
8. Loading, empty and error states.
9. Tests and build results.
10. Any unresolved backend limitations.

Stop after Phase 5.
