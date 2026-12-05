The TaskFlow monorepo and Prisma database setup are complete. The initial migration has been applied successfully.

Now I want to work on the backend foundation and inspect my existing frontend.

Important context: I have already generated a complete frontend for TaskFlow. It is not an exact match for all the assignment requirements, but it is a good starting point. I have the existing source code. Do not rebuild it from scratch or replace its design.

Work directly in my current repository.

## 1. First inspect the entire project

Before changing anything, inspect:

- Root package.json and Turborepo configuration.
- apps/backend.
- apps/web.
- packages/db.
- packages/shared.
- Existing frontend pages, routes, components, styling and functionality.
- Existing dependencies and scripts.

Understand how the current frontend works.

Do not delete existing components, pages, assets, styles or functionality just because you would implement them differently.

## 2. Connect the backend to the database

Inside `apps/backend`, configure the existing Express + TypeScript backend to use:

- Bun runtime.
- Prisma ORM 7.
- `@taskflow/db`.
- `@taskflow/shared`.

The backend should import the Prisma client using:

```ts
import { prisma } from "@taskflow/db";
```

Do not initialize another Prisma Client inside the backend.

Make sure the generated Prisma Client and PostgreSQL adapter are used correctly.

## 3. Backend structure

Use this structure, adapting existing files where necessary:

```text
apps/backend/src/
├── config/
├── middleware/
├── modules/
│   ├── auth/
│   ├── tasks/
│   ├── timer/
│   └── summary/
├── utils/
├── app.ts
└── server.ts
```

Keep `app.ts` responsible for Express configuration and exporting the app.

Keep `server.ts` responsible for starting the server.

## 4. Configure backend middleware

Set up:

- Express JSON middleware.
- Helmet.
- CORS for local development.
- Cookie parser.
- Centralized error handling.
- Not-found handling.
- Environment variable validation using Zod.
- Configurable PORT.
- Graceful shutdown.
- Prisma disconnection on shutdown.

Configure `trust proxy` appropriately for future deployment behind Render or another reverse proxy.

Do not add unnecessary dependencies.

## 5. Health endpoint

Implement:

`GET /api/health`

It should:
- Confirm the backend is running.
- Check database connectivity using Prisma.
- Return a meaningful status.
- Avoid exposing database credentials or internal errors.

Test the endpoint locally.

## 6. Audit my existing frontend

This part is important.

I already have a frontend. Inspect its existing implementation and create a report covering:

- Existing pages and routes.
- Dashboard layout.
- Sidebar and navigation.
- Task creation and editing UI.
- Task list, cards or board views.
- Timer UI.
- Productivity summary and charts.
- Authentication screens.
- Existing reusable components.
- Existing styling and design system.
- Existing mock data or hardcoded values.
- Features that are missing compared with the assignment.

Compare the current frontend with the TaskFlow requirements:

1. Signup, login and logout.
2. Task creation, editing, deletion and status management.
3. Start/stop timer.
4. Persistent time tracking.
5. Task-wise tracked time.
6. Daily productivity summary.
7. AI-assisted natural language task creation.

For each requirement, tell me whether it is already implemented, partially implemented or missing.

Do not modify the frontend yet. I want to finish the backend API contracts before connecting the existing UI.

## 7. Shared package

Check that `packages/shared` is correctly configured.

It should be usable by both frontend and backend for Zod validation schemas and shared API types.

Do not put Prisma Client, database credentials or server-only code inside this package.

## 8. Workspace verification

Verify these dependencies:

- Backend → `@taskflow/db` and `@taskflow/shared`.
- Frontend → `@taskflow/shared` only.

The frontend must never bundle Prisma Client or database connection credentials.

Make sure the workspace imports resolve correctly.

## 9. Testing

Run:

- Bun installation if required.
- Backend TypeScript checks.
- Frontend build.
- Database package checks.
- Backend health endpoint test.
- Database connectivity test.

Fix any errors caused by your changes.

## 10. Final report

Tell me:

1. What backend configuration you completed.
2. Whether Prisma integration works.
3. Whether `/api/health` works.
4. Whether all workspace imports work.
5. What already exists in my frontend.
6. What frontend features are missing or need modification.
7. Which files you changed.
8. Any remaining issues.

Do not implement authentication, task CRUD, timer APIs or frontend redesign in this step.

Finish the backend foundation and frontend audit first. Then wait for my next instruction.
