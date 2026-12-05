# TaskFlow — Complete Design System Update and Frontend Redesign Strategy

Before creating `docs/frontend-transformation-plan.md` or modifying frontend code, I want you to thoroughly review the entire existing frontend and update our design documentation to reflect the final TaskFlow application.

## 1. Context and objective

Our current frontend is a collection of integrated demo/inspiration pages. The pages have a consistent visual identity, but their content, terminology, components and functionality are not yet aligned with the actual TaskFlow assignment.

The actual product is a **personal Task and Time Tracking Application**, not a team collaboration or project management platform.

The assignment requires:

- User signup, login and logout.
- User-specific task management.
- Natural-language task creation.
- Optional AI-powered task title/description suggestions.
- Pending, In Progress and Completed task statuses.
- Starting and stopping a timer for individual tasks.
- Persisting each tracking session as a time log.
- Viewing total tracked time per task.
- Daily productivity summaries.
- Time-log history.
- Analytics and productivity insights.
- Secure user-specific backend integration.

The frontend must eventually support every required feature through actual backend APIs. Static mock data must not remain as the source of displayed productivity information.

## 2. First inspect the complete existing application

Inspect:

- All integrated frontend pages and routes.
- All existing components and shared layouts.
- Current dashboard, task, calendar, analytics and team pages.
- Existing styling, assets, fonts, icons, charts and design tokens.
- Current responsive behaviour.
- `docs/design-system.md`, if it exists.
- Existing backend routes and services.
- Shared Zod schemas and TypeScript types.
- Timer, time-log and daily-summary functionality already implemented in the backend.

Do not make assumptions based only on screenshots. Inspect the actual source code.

Use the existing frontend as the starting point. Preserve useful components and visual patterns wherever appropriate.

## 3. Page-by-page design decisions

Use the following as design direction, not as rigid instructions. You have freedom to improve the layouts and create better components when necessary.

### A. Dashboard — retain and transform

Keep the existing dashboard's overall layout and visual identity.

Transform it into a personal productivity dashboard:

- Task statistics instead of project statistics.
- Today's tracked time.
- Tasks worked on today.
- Tasks completed today.
- Pending and in-progress task counts.
- Daily or weekly productivity visualization.
- Recent tasks or recent activity.
- A prominent active-timer component when a timer is running.
- Quick task creation.

Replace all project-related mock data and collaboration content with actual TaskFlow data.

### B. Task page — retain and transform

Keep the existing three-column Kanban structure:

- Pending.
- In Progress.
- Completed.

Transform task cards to display relevant task information, such as:

- Title.
- Description preview.
- Priority.
- Due date, if available.
- Tracked duration.
- Current timer status.

Support task creation, viewing, editing, deletion and status updates.

Make the task cards and their actions genuinely functional.

The user should be able to start or stop tracking directly from an appropriate task interaction, without having to navigate through unnecessary screens.

### C. Calendar page — retain the calendar concept and redesign its purpose

I want this page to show **what the user worked on each day and the time spent on each task**.

Explore the best design for representing time-tracking sessions.

Possible approaches include:

1. Retain the monthly calendar grid, displaying task/session bars inside each date.
2. Add a Week view for more detailed session information.
3. Add a chronological daily timeline or table with a clear visual time-range indicator.

For example, a session could be represented as:

`10:30 AM — 11:45 AM | Implement authentication`

The interface should make the following clear:

- Task title.
- Session start time.
- Session end time.
- Session duration.
- Date.
- Total tracked time for the selected day.

Allow users to select a date and inspect its activity.

You should decide whether the monthly grid, a timeline, or a combination of views provides the best experience. Do not force the original meeting calendar design onto time tracking.

Do not invent time logs or pretend that task creation dates are tracking sessions. Use actual TimeLog data.

### D. Analytics page — retain visual patterns, replace the metrics

Keep useful elements such as:

- KPI cards.
- Weekly bar charts.
- Donut charts.
- Date-range filters.

Replace team and project metrics with personal productivity metrics:

- Total time tracked.
- Completed tasks.
- Task completion rate.
- Average daily tracked time.
- Time distribution by task or status.
- Daily/weekly productivity trends.

Use actual backend data. Do not display team contributors, team velocity, review turnaround or other unsupported collaboration metrics.

Only display metrics that can be calculated reliably from available data.

### E. Team page — repurpose it

The current Team page is not required for this single-user TaskFlow assignment.

Do not implement unnecessary:

- Team member management.
- Invitations.
- Role management.
- Workload capacity.
- Contributor rankings.

Reuse the existing route/layout/components where useful, but transform this page into **Time Logs / Activity History**.

It should show:

- Chronological time-tracking sessions.
- Task title.
- Date.
- Start time.
- End time.
- Duration.
- Date-range filtering.
- Task filtering.
- Daily total time.

Provide a useful empty state when the user has not tracked any time.

### F. Task Details page — create a proper page

Create a dedicated task detail page if the existing application does not have a suitable one.

It should contain:

- Task title and description.
- Status.
- Priority and due date, if supported.
- Edit and delete actions.
- Total tracked time.
- Start/stop timer controls.
- Current session's elapsed time.
- Historical time logs for this task.

This should be the central place for understanding and working on an individual task.

### G. Timer experience — design it as a persistent interaction

Timer functionality must be accessible from the task card and task detail page.

Also design a persistent active-timer component that can be accessed while navigating between pages.

It should show:

- Currently tracked task.
- Live elapsed duration.
- Stop action.
- Link to the task details.

The timer must reflect backend state. It must survive refreshes and navigation.

Do not rely on a frontend-only timer or assume that a running timer has stopped just because the page was refreshed.

### H. Authentication pages — create if missing

Design proper login and signup pages using the existing design language.

Include:

- Form validation.
- Loading states.
- Error messages.
- Success feedback.
- Appropriate navigation between login and signup.

Authenticated pages must be protected.

### I. Natural-language task creation

Create a task creation experience where users can describe a task naturally.

For example:

"Complete the DBMS assignment by Friday. It is high priority."

The interface should support structured task creation and optional AI suggestions for improving the title or description.

Do not make the entire application dependent on an AI API key. The core task creation flow must work without AI.

### J. Profile and settings

Keep only settings that are meaningful for the current assignment, such as account information and logout.

Do not implement unnecessary team or subscription features.

## 4. Reconsider the right sidebar

The existing right sidebar contains meeting cards and team-oriented information.

Replace these with useful contextual information.

Examples:

- Dashboard: active timer, today's focus and recent activity.
- Task page: active timer and selected-task information.
- Calendar: selected day's activity and tracked time.
- Analytics: relevant productivity insight.
- Time Logs: selected session details or daily totals.

You may decide that some pages work better without the right sidebar. Prioritize usable workspace and responsive behaviour rather than preserving it everywhere.

## 5. Visual design and component strategy

Retain the existing design identity where it makes sense:

- Dark sidebar.
- Light main workspace.
- Lime, lavender and coral accent colours.
- Rounded cards.
- Existing typography and spacing language.
- Existing useful icons, charts and reusable components.

However, do not preserve components simply because they already exist.

You have the freedom to:

- Create new components.
- Reuse and refactor existing components.
- Remove irrelevant components.
- Change page layouts.
- Introduce new visual patterns.
- Improve navigation.
- Improve mobile and tablet layouts.

Use your own design judgment and creativity to produce a cohesive, polished application.

Do not blindly copy the original demo pages. The result should feel like one intentionally designed TaskFlow product.

## 6. Update the design documentation FIRST

Update `docs/design-system.md` to describe the complete intended TaskFlow application.

It should document:

1. Product purpose and design principles.
2. Colour palette and semantic colour usage.
3. Typography.
4. Spacing, borders, radii and shadows.
5. Main application layout and navigation.
6. Dashboard design.
7. Task Kanban and task card design.
8. Task detail page.
9. Timer component and persistent timer behaviour.
10. Calendar and time-session visualisation.
11. Time-log history.
12. Analytics and chart patterns.
13. Authentication forms.
14. Natural-language task creation.
15. Profile and settings.
16. Reusable component inventory.
17. Loading, empty, error and success states.
18. Responsive design rules.
19. Accessibility and interaction conventions.

Clearly distinguish between existing components that should be reused, existing components that should be transformed, and newly proposed components.

Make the documentation reflect the actual final TaskFlow design direction, not merely describe the old demo pages.

## 7. Important restrictions

- Do not modify frontend implementation code yet.
- Do not delete existing pages or assets.
- Do not start implementing the frontend transformation.
- Do not create fake backend endpoints.
- Do not assume unsupported database fields exist.
- Do not introduce unnecessary team/collaboration features.
- Do not make AI mandatory.
- Do not replace the existing design system with an unrelated template.
- Do not duplicate existing backend functionality.

This is a design and planning/documentation step only.

## 8. Final report

After updating the design documentation, report:

1. Which existing pages should be retained.
2. Which pages should be transformed.
3. Which pages should be replaced.
4. Which new pages are necessary.
5. Which existing components can be reused.
6. Which components need to be created.
7. Any backend or shared-schema gaps that prevent a proposed UI feature.
8. Confirmation that frontend implementation files were not modified.

Use your engineering and design judgment. I want you to make good decisions independently rather than simply following every suggestion literally.

The final objective is a complete, cohesive TaskFlow application in which every assignment requirement is accessible and functional through the frontend.
