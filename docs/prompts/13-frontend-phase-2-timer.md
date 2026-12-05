# TaskFlow — Frontend Implementation Phase 2: Shared Active Timer Architecture

Phase 1 (API Client, Authentication Context, Login, Signup, Protected Routes) is complete and verified.

Now implement **Phase 2 only: Shared Active Timer State and Persistent Timer UI**.

Read these documents first:

- `docs/design-system.md`
- `docs/frontend-transformation-plan.md`

Inspect the existing implementation before making changes, particularly:

- `AuthContext.tsx`
- `api.ts`
- `ProtectedRoute.tsx`
- `DashboardLayout.tsx`
- `Sidebar.tsx`
- Existing route structure.
- Backend timer routes, controllers, services and response schemas.
- Shared `ActiveTimerDto`, `TaskDto` and related types.

Use the actual backend response structures. Do not invent fields or endpoints.

## 1. Create a shared ActiveTimerContext

Create:

`apps/web/src/features/timer/ActiveTimerContext.tsx`

It should provide a shared timer state and operations to all authenticated pages.

Suggested state:

- `activeTimer: ActiveTimerDto | null`
- `elapsedSeconds: number`
- `isLoading: boolean`
- `isStarting: boolean`
- `isStopping: boolean`
- `error: string | null`

Expose a hook such as:

`useActiveTimer()`

Operations:

- `refreshActiveTimer()`
- `startTimer(taskId)`
- `stopTimer()`

You may adjust the interface to suit the actual API and application architecture.

## 2. Timer hydration and persistence

On authenticated application startup:

- Call `GET /api/timer/active`.
- Restore the active timer if one exists.
- If no active timer exists, maintain `activeTimer: null`.
- Handle network errors without incorrectly assuming the timer has stopped.

The timer must survive:

- Browser refresh.
- Navigation between routes.
- Component remounts.
- Returning to the application after temporarily leaving it.

The backend is always the source of truth.

Never depend on localStorage or sessionStorage to persist an active timer.

## 3. Accurate elapsed-time display

Calculate elapsed seconds from the actual timer start timestamp returned by the backend.

Use:

`Math.max(0, Math.floor((Date.now() - new Date(startTime).getTime()) / 1000))`

Update the displayed value every second.

Do not increment a counter blindly, because browser throttling, inactive tabs and delayed callbacks can make it inaccurate.

Display the elapsed time in a readable format:

`HH:MM:SS`

For longer sessions, make sure the display remains readable.

When the page becomes active again after being in the background, the displayed time must immediately reflect the correct elapsed duration.

## 4. Start timer operation

Use the actual endpoint:

`POST /api/tasks/:id/timer/start`

Requirements:

- Prevent duplicate start requests.
- Disable incompatible Start actions while another timer is running.
- Show a loading state during the request.
- Update shared timer state after a successful response.
- Handle `409 ACTIVE_TIMER_EXISTS` by refreshing the active timer from the backend.
- Handle completed-task restrictions and other backend errors with useful messages.

Do not optimistically create a timer that has not been confirmed by the backend.

## 5. Stop timer operation

Use:

`POST /api/tasks/:id/timer/stop`

Verify the actual request requirements before implementing it.

Requirements:

- Prevent duplicate stop requests.
- Show a loading state.
- Clear the shared active timer only after successful confirmation.
- Refresh the active timer if the request returns a conflict or unexpected state.
- Make sure the resulting time log and updated task duration are reflected in subsequent data refreshes.

If the backend returns the stopped time log, retain or expose it where useful.

## 6. Create persistent timer UI components

Create:

### SidebarTimerWidget

`apps/web/src/components/SidebarTimerWidget.tsx`

Display:

- Currently tracked task title.
- Live elapsed time.
- Stop button.
- Link to the relevant task detail route.

When there is no active timer, display a compact, attractive idle state or omit the widget where appropriate.

### ActiveTimerBanner

`apps/web/src/components/ActiveTimerBanner.tsx`

Create a more prominent active-timer component suitable for the dashboard.

It should show:

- Task title.
- Elapsed time.
- Stop action.
- Link to task details.

Both components must use the same shared `ActiveTimerContext`.

Do not implement separate timer calculations or API calls in these components.

## 7. Integrate the timer into the authenticated application

Mount `ActiveTimerProvider` at the correct level so that it remains mounted while navigating between all protected routes.

Important:

- It must be available to the sidebar and all authenticated pages.
- It must not run for login/signup pages.
- It must not issue authenticated timer requests before authentication hydration is complete.
- It must refresh appropriately after authentication changes and logout.
- It must not create duplicate polling intervals or subscriptions.

Integrate `SidebarTimerWidget` into the existing sidebar using the approved design system.

Do not unnecessarily redesign the sidebar.

The dashboard-specific `ActiveTimerBanner` can be added to the dashboard in a later phase. For now, create the reusable component and verify it works.

## 8. Data synchronization

After successful start or stop operations, provide a clean way for later phases to refresh:

- Task data.
- Task `totalSeconds`.
- Daily summary.
- Time logs.

You may expose a timer mutation callback, shared revision counter or another lightweight invalidation mechanism.

Avoid implementing a complete data-fetching framework unnecessarily.

## 9. Error and loading states

Handle:

- Initial timer hydration.
- Network failures.
- 401 authentication expiration.
- 404 missing task.
- 409 timer conflicts.
- Failed stop request.
- Unexpected backend responses.

Never display a false stopped state merely because a request failed.

## 10. Testing and verification

Add tests for the timer context and relevant components if the current frontend test infrastructure supports them.

At minimum verify:

1. No active timer produces the idle state.
2. Existing active timer is restored on authenticated startup.
3. Elapsed time is calculated from the backend start timestamp.
4. Elapsed time updates every second.
5. Returning from a background tab corrects elapsed time.
6. Starting a timer updates all components using the shared context.
7. Starting another timer while one is active is prevented or handled through backend conflict recovery.
8. Stopping a timer clears the active state only after backend confirmation.
9. Failed stop requests do not falsely clear the timer.
10. Navigation does not reset the timer.
11. Logout clears the authenticated timer state.
12. No timer state is persisted in localStorage or sessionStorage.

Run:

- `bun run check-types`
- `bun run --filter @taskflow/web build`
- Relevant frontend tests.
- Existing backend tests if any backend files needed changes.

## 11. Important restrictions

- Implement Phase 2 only.
- Do not implement Task CRUD or TaskCard yet.
- Do not implement TaskDetailPage.
- Do not implement dashboard data integration.
- Do not modify Prisma schema.
- Do not modify backend timer logic unless an actual API incompatibility prevents integration. Report such incompatibility before making backend changes.
- Do not duplicate the timer state across pages.
- Do not use mock timer data.
- Do not rebuild the existing frontend.
- Preserve the approved design system.

## 12. Final report

Report:

1. Files created and modified.
2. Where ActiveTimerProvider is mounted.
3. How timer hydration works.
4. How elapsed time is calculated.
5. How start/stop operations work.
6. How navigation and refresh persistence were verified.
7. Error/conflict handling.
8. Tests and build results.
9. Any unresolved issues.

Stop after Phase 2. Do not begin Phase 3.
