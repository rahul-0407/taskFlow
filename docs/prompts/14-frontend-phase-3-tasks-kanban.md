# TaskFlow — Frontend Implementation Phase 3: Task CRUD, Natural-Language Creation, Kanban and Task Details

Phase 1 (Authentication) and Phase 2 (Shared Active Timer Architecture) are complete and verified.

Now implement **Phase 3 only: Complete Task Management, Natural-Language Task Creation, Kanban Board and Task Details**.

Read these documents first:

- `docs/design-system.md`
- `docs/frontend-transformation-plan.md`

Inspect the actual existing implementation before modifying anything.

Important files to inspect:

- `apps/web/src/lib/api.ts`
- `apps/web/src/features/auth/AuthContext.tsx`
- `apps/web/src/features/timer/ActiveTimerContext.tsx`
- `apps/web/src/lib/formatDuration.ts`
- `apps/web/src/components/Sidebar.tsx`
- Existing `TasksPage.tsx`
- Existing `DashboardLayout.tsx`
- Existing `TopBar.tsx`
- `packages/shared` task schemas and types
- Backend task routes, controllers and services
- Prisma Task model

Use the actual implementation and response structures as the source of truth.

## 1. Task API integration

Extend the existing API client with a clean typed `taskApi` if it does not already exist.

Integrate:

- `GET /api/tasks`
- `POST /api/tasks`
- `GET /api/tasks/:id`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`

Verify the actual supported query parameters and response shapes before implementation.

Support:

- Pagination.
- Status filtering.
- Search by title/description.
- Sorting if supported by the backend.

Use shared types and schemas from `@taskflow/shared`.

All requests must use the existing API client and cookie credentials.

Do not duplicate fetch logic in page components.

## 2. Transform the Tasks page

Transform the existing `TasksPage.tsx` into the actual TaskFlow Kanban board.

Preserve the visual identity and useful layout from the original TaskHub design.

Keep three columns:

- Pending.
- In Progress.
- Completed.

Transform the existing mock task cards into reusable `TaskCard` components.

Each card should display available real task information:

- Task title.
- Description preview.
- Status.
- Total tracked duration (`totalSeconds`).
- Active timer indicator when applicable.

Do not display priority or due-date information unless those fields genuinely exist in the backend and shared schemas.

### Task card interactions

Every task card should support:

- Opening task details.
- Editing the task.
- Deleting the task.
- Updating its status.
- Starting the timer.
- Stopping the timer if it is currently active.

Use `useActiveTimer()` from the existing shared timer context.

Do not create another timer context or independent timer state.

The task currently being tracked must display the shared live elapsed time.

Other tasks must show their stored tracked duration.

If a timer is active on one task, prevent starting another task in the UI. Also handle backend `409 ACTIVE_TIMER_EXISTS` responses by refreshing the shared timer state.

### Kanban behaviour

- Group tasks according to actual backend status values.
- Refresh the relevant data after mutations.
- Keep counts synchronized with actual tasks.
- Show loading, empty and error states.
- Provide a clear action to create a task in an empty column.
- Maintain responsive behaviour.

If drag-and-drop status changes are not already supported, use a clear status menu/dropdown rather than introducing a complex dependency unnecessarily.

## 3. Task creation and editing

Create a reusable:

`TaskFormModal.tsx`

It should support both creation and editing.

Use the actual shared schemas:

- `createTaskSchema`
- `updateTaskSchema`

Inspect their real fields before creating form controls.

Requirements:

- Title.
- Description, if supported.
- Appropriate validation.
- Clear field errors.
- Loading state.
- Success/error feedback.
- Close/cancel behaviour.
- Reusable create/edit modes.

On successful creation or update:

- Close the modal.
- Refresh the task list.
- Update task counts.
- Keep the Kanban board synchronized.

Do not invent backend fields.

## 4. Natural-language task creation

Natural-language task creation is a core assignment requirement.

Create an easy-to-use experience inside `TaskFormModal`.

Example user input:

"Complete the DBMS assignment by Friday. High priority. Include normalization and indexing questions."

The user should be able to enter an ordinary-language task description rather than being forced to manually fill every field.

### Required baseline behaviour

The core feature must work without an AI API key or external AI service.

Implement a deterministic client-side parsing/quick-entry experience:

- Accept natural-language input.
- Extract a reasonable concise title.
- Preserve the remaining useful context in the description.
- Allow the user to review and edit the generated title and description.
- Submit through the existing `POST /api/tasks` endpoint.

Do not discard the original user input.

Do not claim that AI is being used when the parser is deterministic.

If the parsing result is ambiguous, preserve the full input in the description and let the user edit the title.

Priority and due-date extraction must not be saved as structured fields unless the backend actually supports them.

An optional AI integration can be added in a future phase, but it must never block basic task creation.

## 5. Task Details page

Create:

`apps/web/src/pages/TaskDetailPage.tsx`

Route:

`/tasks/:id`

This should be a proper individual task workspace.

Display:

- Task title.
- Description.
- Current status.
- Total tracked time.
- Task creation/update information where available.
- Timer controls.
- Time-log history for this task.

Use the actual endpoint:

`GET /api/tasks/:id`

For time-log history, use:

`GET /api/tasks/:id/time-logs`

Verify actual pagination parameters and response structures.

### Timer controls

Use the existing `ActiveTimerContext`.

When this task is not active:

- Show Start Timer.
- Disable or explain the action if another task is currently active.

When this task is active:

- Show live elapsed time.
- Show Stop Timer.

Do not create local timer state.

Do not reset the timer on navigation or page refresh.

After stopping:

- Refresh task details.
- Refresh task time-log history.
- Display the resulting tracked duration.

### Task editing and deletion

Allow editing through the reusable TaskFormModal.

Allow deletion through a confirmation dialog.

If deletion returns `409 ACTIVE_TIMER_EXISTS`, show a clear explanation and do not pretend the task was deleted.

After successful deletion, navigate back to `/tasks`.

Handle a missing task (`404`) with a proper not-found state and Back to Tasks action.

## 6. Task time-log history

Create a reusable `TimeLogTable.tsx` or equivalent.

Show available fields from the real backend response:

- Start time.
- End time.
- Duration.
- Date.

Clearly distinguish an active session from completed sessions.

Do not fabricate an end time or duration for an active session.

Show a useful empty state if the task has no tracking history.

If the backend returns paginated results, implement pagination or an appropriate load-more mechanism.

## 7. Shared timer synchronization

This phase must use the existing `ActiveTimerContext`.

After a task mutation or timer operation, keep the following synchronized:

- Task list.
- Task detail.
- Task `totalSeconds`.
- Shared active timer.
- Timer revision/invalidation mechanism.

Inspect how `timerRevision` works and integrate it where appropriate.

Avoid unnecessary refetching on every timer tick.

The live elapsed display should update locally without repeatedly requesting the backend.

## 8. Search and filtering

Implement functional task search and filtering.

Search should use backend-supported search parameters.

Support status filtering and sorting where available.

Avoid filtering only the currently loaded page while presenting it as a complete global search.

If pagination is involved, make the search/filter behaviour clear and correct.

## 9. Design and UX requirements

Use `docs/design-system.md` as the design source of truth.

Retain the existing TaskHub/TaskFlow visual identity:

- Dark sidebar.
- Light workspace.
- Lime, lavender and coral accents.
- Rounded cards.
- Existing typography and spacing.
- Responsive layouts.

Use creativity and engineering judgment when creating new components.

Do not mechanically copy the old static cards.

Create polished task cards, forms, dialogs, status badges and detail sections that feel like one coherent application.

Include:

- Loading skeletons.
- Empty states.
- Error messages.
- Success feedback.
- Confirmation dialogs.
- Disabled states during requests.

Ensure keyboard accessibility and usable mobile layouts.

## 10. Testing and verification

Add tests where the existing frontend test setup supports them.

Verify at least:

1. Task list loads from the backend.
2. Tasks appear in the correct Kanban columns.
3. Task creation persists after refresh.
4. Task editing persists after refresh.
5. Task deletion works.
6. Status changes persist.
7. Search and filters use actual backend parameters.
8. Natural-language quick entry creates a valid task without AI.
9. The full natural-language context is preserved.
10. Task details load from the correct endpoint.
11. Task time-log history displays real backend records.
12. Starting a timer from a task card updates the shared timer widget.
13. Starting a timer from Task Details updates the same shared state.
14. Stopping the timer refreshes the task duration and logs.
15. Another task cannot start while a timer is active.
16. Completed-task timer restrictions are handled correctly.
17. A task with an active timer cannot be deleted if the backend rejects it.
18. A missing task displays a proper 404 state.

Run:

- `bun run check-types`
- `bun run --filter @taskflow/web build`
- Relevant frontend tests.
- Existing backend tests if backend code was changed.

## 11. Important restrictions

- Implement Phase 3 only.
- Do not implement dashboard data integration yet.
- Do not implement calendar integration.
- Do not implement analytics integration.
- Do not implement the Time Logs page.
- Do not modify Prisma schema for optional priority/due-date fields.
- Do not invent endpoints or fields.
- Do not use mock task data as the final data source.
- Do not create a second timer implementation.
- Do not rebuild the frontend from scratch.
- Preserve authentication and timer functionality from previous phases.
- Do not start Phase 4.

If an actual backend limitation blocks a required interaction, report the limitation rather than silently working around it with fake data.

## 12. Final report

Report:

1. Files created and modified.
2. Task endpoints integrated.
3. Kanban functionality completed.
4. Task creation/editing/deletion behaviour.
5. Natural-language parser behaviour and limitations.
6. Task detail and time-log history behaviour.
7. How shared timer state is integrated.
8. Tests and build results.
9. Any unresolved issues.

Stop after Phase 3.
