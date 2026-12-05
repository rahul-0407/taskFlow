The TaskFlow monorepo, database, backend foundation, authentication, task CRUD and complete frontend demo pages are now set up.

Authentication and task management APIs have already been implemented and tested successfully.

Now I want to implement the next major backend functionality:

1. Timer management.
2. Persistent time logs.
3. Task-wise time tracking.
4. Daily productivity summary.

I also want to prepare a design reference document from my complete existing frontend, which we will use during frontend/backend integration.

Work directly in the existing project. Inspect the existing Prisma schema, backend modules, shared package and frontend before making changes.

Do not rebuild the frontend or change its design in this step.

# Part 1: Timer functionality

## 1. Required endpoints

Implement:

- POST `/api/tasks/:id/timer/start`
- POST `/api/tasks/:id/timer/stop`
- GET `/api/timer/active`

All endpoints must require authentication.

## 2. Start timer

When a user starts a timer:

- Verify that the task exists and belongs to the authenticated user.
- Do not allow starting a timer for a COMPLETED task.
- Check whether the user already has an active timer.
- Create a new TimeLog record.
- Set `startTime` using the database time.
- Keep `endTime` and `duration` null while active.
- Automatically move a PENDING task to IN_PROGRESS.
- Return the active timer details.

If the user already has an active timer, return HTTP 409.

Important: Enforce the one-active-timer-per-user rule at both the application and database levels. The existing PostgreSQL partial unique index must remain the final protection against concurrent requests.

Handle unique constraint violations gracefully.

## 3. Stop timer

When a user stops a timer:

- Find the active timer belonging to the authenticated user.
- Set `endTime` using database time.
- Calculate duration in seconds using database time.
- Persist the completed TimeLog.
- Return the completed time log.

Use an atomic database update so that two simultaneous stop requests cannot stop the same timer twice.

If no active timer exists, return HTTP 409 with a meaningful message.

Do not trust duration or timestamps supplied by the frontend.

## 4. Get active timer

Implement:

`GET /api/timer/active`

Return the currently active timer for the authenticated user.

If no timer is active, return an appropriate response with null active timer data.

The response should include:
- Timer ID.
- Task ID.
- Task title.
- Start time.
- Current status.

The frontend will use `startTime` to calculate and display elapsed time.

The timer must continue correctly after a page refresh because its start time is stored in PostgreSQL.

# Part 2: Time Logs

## 5. Time log endpoints

Implement:

- GET `/api/time-logs`
- GET `/api/tasks/:id/time-logs`

Both must require authentication.

Support useful filters such as:

- Date range.
- Task ID.
- Pagination where appropriate.

All queries must be scoped to the authenticated user.

Do not expose another user's time logs.

## 6. Task-wise tracked time

Update task responses so they can include:

`totalSeconds`

This should represent:

- All completed time logs for that task.
- Plus the elapsed time of its active timer, if one exists.

Do not permanently store a continuously changing duration for an active timer.

Use database values as the source of truth.

# Part 3: Daily Productivity Summary

## 7. Summary endpoint

Implement:

`GET /api/summary/daily?date=YYYY-MM-DD&tz=Asia/Kolkata`

The date and timezone should be configurable.

If date or timezone is omitted, use sensible defaults, including the current date and the user's browser timezone when available.

Validate both parameters.

## 8. Summary data

Return:

1. Total tracked time for the selected day.
2. Number of tasks worked on.
3. Tasks worked on, with task-wise tracked time.
4. Number of completed tasks for that day.
5. Pending tasks.
6. In-progress tasks.
7. Completed tasks.
8. A useful task-wise breakdown.

The summary must use actual TimeLog and Task records, not mock data.

## 9. Timezone handling

This is important.

Do not calculate daily summaries using the server's local timezone.

Calculate the selected day's start and end boundaries using the supplied timezone.

Handle time logs that cross midnight correctly.

For example:

- Timer starts at 11:30 PM.
- Timer stops at 12:30 AM.
- The first day should receive 30 minutes.
- The second day should receive 30 minutes.

For an active timer, calculate its elapsed portion only up to the selected day's current boundary.

Completed tasks for the day should be determined using `completedAt`, not simply `updatedAt`.

Avoid double counting time.

# Part 4: Database integrity and performance

Inspect the existing database schema and migrations before changing anything.

Check:

- One active timer per user.
- TimeLog ownership constraints.
- Foreign keys.
- Appropriate indexes.
- Atomic timer start/stop behavior.

If a database schema change is required, create a proper Prisma migration.

Do not modify or delete existing migration history.

Use transactions where necessary.

Avoid unnecessary database queries and N+1 query patterns.

# Part 5: Backend architecture

Keep the modules organized:

```text
apps/backend/src/modules/
├── auth/
├── tasks/
├── timer/
│   ├── timer.routes.ts
│   ├── timer.controller.ts
│   └── timer.service.ts
├── time-logs/
│   ├── time-logs.routes.ts
│   ├── time-logs.controller.ts
│   └── time-logs.service.ts
└── summary/
    ├── summary.routes.ts
    ├── summary.controller.ts
    └── summary.service.ts
```

Follow the existing architecture:

Route → Validation → Controller → Service → Prisma.

Reuse existing authentication middleware, error handling, asyncHandler and Prisma Client.

Use Zod for request validation.

# Part 6: Shared package

Update `packages/shared` with the schemas and TypeScript types required for:

- Timer start/stop responses.
- Active timer response.
- Time log response.
- Time log filters.
- Daily summary response.
- Task-wise time breakdown.

Make sure frontend and backend can share the appropriate types.

Do not put database-specific code in the shared package.

# Part 7: Testing

Write integration tests using Vitest and Supertest.

Test:

Timer:
- Start timer successfully.
- Prevent starting a second timer for the same user.
- Prevent starting a timer for a completed task.
- Get active timer.
- Stop timer successfully.
- Prevent stopping an already stopped timer.
- Verify timer persists after a simulated refresh.
- Verify different users can run their own timers simultaneously.

Time logs:
- List time logs.
- Filter by task and date range.
- Prevent cross-user access.

Daily summary:
- Calculate total tracked time.
- Calculate task-wise time.
- Calculate completed, pending and in-progress counts.
- Handle a timer crossing midnight.
- Handle timezone boundaries.
- Include active timer elapsed time without double counting.

Use the Neon development database or an isolated test database. Never run destructive tests against production.

# Part 8: Frontend design documentation

Alongside backend implementation, inspect the complete frontend already integrated into `apps/web`.

Create:

`docs/design-system.md`

This file will be our design reference for later frontend/backend integration.

Document the actual existing frontend, not a newly invented design.

Include:

1. Color palette and color tokens.
2. Typography and font families.
3. Sidebar and navigation design.
4. Dashboard layout and grid system.
5. Cards, tables, buttons and badges.
6. Forms, inputs, dropdowns and modals.
7. Charts and analytics components.
8. Icons and image assets.
9. Responsive breakpoints and layouts.
10. Reusable components and their locations.
11. Page-specific layouts and design patterns.
12. Existing UI interactions and visual states.

Also document which existing components could be reused for:

- Authentication pages.
- Task creation and editing.
- Task list and task details.
- Timer interface.
- Daily productivity summary.
- Analytics.

Do not modify the frontend during this step.

The design document must describe what actually exists in the code. Do not claim a component or design token exists if it does not.

We will use this document and the existing frontend code as references when implementing the final application UI.

# Part 9: Final verification

After implementation:

- Run TypeScript checks across the workspaces.
- Build the backend.
- Run all backend tests.
- Verify timer endpoints.
- Verify time log endpoints.
- Verify daily summary calculations.
- Verify the health endpoint.
- Verify existing authentication and task APIs still work.
- Ensure frontend still builds.
- Ensure no database credentials enter the frontend bundle.

Fix errors introduced by your changes.

# Part 10: Final report

Tell me:

1. All timer endpoints implemented.
2. All time log endpoints implemented.
3. Daily summary response structure.
4. How timezone calculations work.
5. How the one-active-timer rule is enforced.
6. Tests passed and failed.
7. Whether any database migration was needed.
8. Whether `docs/design-system.md` was created.
9. Any remaining issues.

Do not connect the frontend to the backend yet.

Finish the timer, time logs, productivity summary and design documentation first.
