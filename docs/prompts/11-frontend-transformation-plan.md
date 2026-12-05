# TaskFlow — Frontend Transformation Implementation Plan

The complete TaskFlow design system has now been updated in `docs/design-system.md`.

Before modifying any frontend implementation files, create a detailed frontend transformation plan in:

`docs/frontend-transformation-plan.md`

## 1. Inspect the actual project

Read and inspect:

- `docs/design-system.md`
- The complete existing frontend source code under `apps/web`.
- Existing frontend routes, layouts, components, styling and assets.
- Backend API routes, controllers, services and validation.
- `packages/shared` schemas and TypeScript types.
- Prisma models and relevant database fields.
- Existing timer, time-log and daily-summary implementations.

Do not rely exclusively on the design document. Verify everything against the actual implementation.

## 2. Plan the application routes

Create a complete route structure for TaskFlow.

Include:

- `/login`
- `/signup`
- `/` — Dashboard
- `/tasks` — Task Kanban
- `/tasks/:id` — Task Details
- `/calendar` — Time-tracking calendar
- `/analytics` — Personal productivity analytics
- `/time-logs` — Time-log history
- `/settings` — Profile and settings

Determine which routes should be public and which require authentication.

If you recommend any additional route, explain why it is necessary.

## 3. Create a page-by-page implementation plan

For every page, document:

- Its purpose.
- Existing components to reuse.
- Existing components to transform or remove.
- New components to create.
- Exact backend API endpoints.
- Request and response data.
- Required interactions.
- Loading, empty, error and success states.
- Responsive behaviour.
- Acceptance criteria.

Cover all of the following:

### Dashboard
Daily summary, task statistics, active timer, recent tasks and productivity overview.

### Tasks
Kanban columns, task cards, create/edit/delete, status changes, search and filters.

### Task Details
Task information, editing, deletion, timer controls, total tracked duration and task-specific time-log history.

### Calendar
Monthly time-session grid, selected-day activity, chronological timeline and date navigation.

Do not treat task creation dates as time-tracking sessions. Calendar activities must come from actual TimeLog records.

### Analytics
Date-range filters, tracked hours, completed tasks, completion rate and productivity trends.

### Time Logs
Chronological sessions, task filtering, date filtering, start/end times, durations and daily totals.

### Authentication
Signup, login, logout, authentication state and protected routes.

### Settings
Account information, timezone display and logout.

### Natural-language task creation
A user must be able to enter an ordinary-language task description and create a structured task.

The basic experience must work without an AI API key. AI-powered suggestions are optional enhancements.

## 4. Design the timer architecture carefully

This is one of the most important parts of TaskFlow.

Plan a shared timer state that:

- Retrieves the active timer from the backend.
- Survives page refreshes.
- Survives navigation between pages.
- Shows the current task and elapsed time.
- Updates the displayed elapsed time continuously.
- Supports stopping the timer.
- Prevents the frontend from starting a second timer while another is active.
- Synchronizes with the backend after start and stop operations.

The backend remains the source of truth. Do not store timer sessions only in React state or browser storage.

Plan how the timer will be accessible from:

- Task cards.
- Task details.
- Dashboard.
- Persistent sidebar or active-timer banner.

## 5. API integration and data architecture

Create an API integration plan.

Document:

- API client structure.
- Cookie-based authentication with credentials included.
- Shared TypeScript types from `@taskflow/shared`.
- API error handling.
- Authentication state management.
- Data fetching and caching strategy.
- Refreshing data after mutations.
- Handling 401, 403, 404 and 409 responses.
- Timezone handling.
- Pagination and filtering.

Use existing backend endpoints wherever possible.

Do not invent endpoints or assume that fields exist.

If an endpoint or field is missing, mark it as a backend dependency and explain what needs to change.

## 6. Assignment requirement traceability

Create a table mapping every assignment requirement to:

- Frontend page/component.
- Backend endpoint.
- Database entity or field.
- Test that verifies it.
- Implementation status.

Include authentication, user isolation, CRUD, natural-language creation, timer accuracy, persistent time logs, daily summary, analytics and deployment-related frontend requirements.

Clearly identify any requirement that is not yet supported by the backend.

## 7. Implementation phases

Break frontend implementation into small, logical stages.

Recommended grouping:

1. API client, authentication context, login/signup and protected routes.
2. Task CRUD, task forms, Kanban board and task details.
3. Shared active-timer state, persistent timer UI and time-log integration.
4. Dashboard and daily summary.
5. Calendar and time-session timeline.
6. Analytics and productivity charts.
7. Time-log history, settings and logout.
8. Responsive polish, error states and end-to-end testing.

You may adjust the grouping if the actual architecture suggests a better order.

For every phase, specify:

- Files/components expected to change.
- Dependencies on previous phases.
- Functional acceptance criteria.
- Tests to run.
- Definition of completion.

## 8. Important restrictions

- Do not modify frontend implementation files.
- Do not modify backend implementation files.
- Do not change the database schema.
- Do not create fake endpoints.
- Do not use mock data as the final application data source.
- Do not rebuild the frontend from scratch.
- Preserve the approved design direction in `docs/design-system.md`.
- Avoid implementing unnecessary team or collaboration functionality.
- Do not make AI mandatory.

This step is documentation and planning only.

## 9. Final report

After creating the plan, report:

1. The complete route structure.
2. The implementation phases.
3. Existing components that will be reused.
4. Components that will be transformed or created.
5. Backend dependencies or missing functionality.
6. Any assignment requirement that is still uncovered.
7. Confirmation that no implementation code was modified.

Use your engineering judgment to resolve design and architecture decisions. The goal is a complete, cohesive TaskFlow application, not merely a collection of connected demo pages.
