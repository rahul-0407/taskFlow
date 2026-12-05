I have already initialized my TaskFlow project. I don't want you to recreate the project or overwrite my existing setup.

First inspect my existing project structure, package.json files, installed dependencies and current configuration. Understand what is already present before making changes.

I want to use this architecture:

```text
taskflow/
├── apps/
│   ├── web/                 # Existing React + Vite frontend
│   └── backend/             # Bun + Express + TypeScript backend
│
├── packages/
│   ├── db/
│   │   ├── prisma/
│   │   │   ├── schema.prisma
│   │   │   ├── migrations/
│   │   │   └── seed.ts
│   │   ├── generated/
│   │   │   └── prisma/
│   │   ├── src/
│   │   │   └── client.ts
│   │   ├── prisma.config.ts
│   │   └── package.json
│   │
│   └── shared/
│       ├── src/
│       │   ├── schemas/
│       │   └── types/
│       └── package.json
│
├── docs/
├── package.json
├── bun.lock
├── turbo.json
└── tsconfig.json
```

Adapt this structure to my existing project rather than blindly creating duplicate folders.

### 1. Existing project preservation

- Keep my existing frontend code, components, routes and configurations.
- Do not delete or replace existing files unnecessarily.
- If `apps/web` already exists, work with it.
- If the backend already exists, inspect it and adapt it instead of recreating it.
- Do not reinstall dependencies that are already correctly installed.
- Do not switch package managers. I want Bun.

### 2. Monorepo workspace configuration

Configure the root package.json for Bun workspaces:

- `apps/*`
- `packages/*`

Use these package names:

- Frontend: `@taskflow/web`
- Backend: `@taskflow/backend`
- Database: `@taskflow/db`
- Shared: `@taskflow/shared`

Set up Turborepo if it is not already configured.

Ensure the existing frontend still starts and builds after workspace configuration.

### 3. Database workspace

Create `packages/db` with Prisma ORM 7.

I specifically want the schema here:

`packages/db/prisma/schema.prisma`

Use this structure:

- `packages/db/prisma/schema.prisma`
- `packages/db/prisma/migrations/`
- `packages/db/prisma/seed.ts`
- `packages/db/generated/prisma/`
- `packages/db/src/client.ts`
- `packages/db/prisma.config.ts`

Use Prisma 7 with PostgreSQL and the appropriate PostgreSQL driver adapter.

Configure the Prisma generator output to:

`../generated/prisma`

relative to `packages/db/prisma/schema.prisma`.

Use the Prisma 7 configuration approach. Do not mix Prisma 6 and Prisma 7 APIs.

### 4. Workspace package dependencies

Configure the package dependencies correctly.

Backend:
- `@taskflow/db`
- `@taskflow/shared`

Frontend:
- `@taskflow/shared` only.

Database:
- Prisma Client
- Prisma CLI
- PostgreSQL driver
- Prisma PostgreSQL adapter.

Shared:
- Zod
- shared TypeScript types.

Use `workspace:*` for internal workspace dependencies.

Make sure `@taskflow/db` exports its database client so the backend can later import:

`import { prisma } from "@taskflow/db";`

Make sure `@taskflow/shared` exports its schemas and types so both frontend and backend can import them.

The frontend must never import Prisma Client or connect directly to Neon.

### 5. Important: do not connect to Neon yet

For this first step:

- Do not ask me for the Neon connection string yet.
- Do not create a fake DATABASE_URL.
- Do not run database migrations.
- Do not run `prisma migrate dev`.
- Do not attempt to connect to a database.

Just prepare the Prisma workspace and its configuration so I can add the Neon connection string in the next step.

### 6. Stop after setup

Run `bun install` from the project root if needed.

Check:
- Bun workspace configuration.
- Package imports and exports.
- TypeScript configuration.
- Existing frontend build.
- Prisma package configuration.
- Whether the schema location is correct.

Do not start implementing authentication, task APIs, timers or summaries.

When finished, show me:
1. My updated project structure.
2. Files you created or modified.
3. Dependencies installed.
4. Any issues found in my existing setup.
5. The exact location where I will add the Neon connection string in the next step.

Stop and wait for my confirmation before continuing.
