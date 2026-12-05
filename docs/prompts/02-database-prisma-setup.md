The initial monorepo and workspace setup is complete. Now I want to finish the database package for TaskFlow.

Please inspect the existing configuration first and continue from where you left off. Do not recreate anything that already exists or change the agreed folder structure.

### 1. Prisma configuration

I want to use Prisma ORM 7 with PostgreSQL.

My Prisma schema must be located at:

`packages/db/prisma/schema.prisma`

Use these locations:

```text
packages/db/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── generated/
│   └── prisma/
├── src/
│   └── client.ts
├── prisma.config.ts
└── package.json
```

Make sure:
- Prisma Client is generated inside `packages/db/generated/prisma`.
- Prisma CLI uses the correct schema path.
- Migrations are stored inside `packages/db/prisma/migrations`.
- Prisma 7 configuration is used consistently.
- PostgreSQL driver adapter is configured correctly.
- No Prisma 6 APIs or outdated configuration are used.

### 2. Create database models

Create the following models in `schema.prisma`.

**User**
- id: UUID primary key
- name: String
- email: unique String
- passwordHash: String
- createdAt: timestamp
- updatedAt: timestamp

**Task**
- id: UUID primary key
- userId: relation to User
- title: String
- description: optional String
- status: PENDING, IN_PROGRESS or COMPLETED
- createdAt: timestamp
- updatedAt: timestamp
- completedAt: optional timestamp

**TimeLog**
- id: UUID primary key
- userId: relation to User
- taskId: relation to Task
- startTime: timestamp
- endTime: optional timestamp
- duration: optional integer (seconds)
- createdAt: timestamp

Create a TaskStatus enum with:
- PENDING
- IN_PROGRESS
- COMPLETED

### 3. Database integrity

Pay attention to these requirements:

1. A user can have multiple tasks.
2. A task belongs to exactly one user.
3. A task can have multiple time logs.
4. A time log belongs to exactly one user and one task.
5. A time log must never reference a task owned by another user.
6. A user can have only one active timer at any moment.
7. Add suitable indexes for userId, taskId, status and timestamps.
8. Use UUID identifiers and PostgreSQL timestamp types with timezone.
9. Use sensible foreign key delete behavior.

For the one-active-timer rule, prepare a custom SQL migration that creates a partial unique index on `userId` where `endTime IS NULL`.

For the time-log ownership rule, enforce the composite relationship at the database level where possible, using a unique `(id, userId)` constraint on Task and a corresponding composite foreign key on TimeLog. If Prisma cannot represent this cleanly, implement the necessary SQL migration and keep the Prisma schema consistent.

Do not silently omit these constraints.

### 4. Prisma Client setup

Create `packages/db/src/client.ts`.

It should:
- Import the generated Prisma Client.
- Initialize it using the PostgreSQL driver adapter.
- Export a reusable `prisma` instance.
- Use a singleton pattern suitable for development.
- Avoid creating a new database connection on every request.

The backend should eventually be able to use:

`import { prisma } from "@taskflow/db";`

Configure the package exports accordingly.

### 5. Environment configuration

Create an environment example file:

`packages/db/.env.example`

Prepare the configuration for:

- `DATABASE_URL`
- `DIRECT_URL` if a separate direct connection is needed for migrations.

Configure `packages/db/prisma.config.ts` to load the correct environment file and use the correct schema and migration paths.

Do not insert fake credentials.

Do not expose environment variables to the frontend.

### 6. Database package scripts

Configure these scripts in `packages/db/package.json`:

- `db:generate`
- `db:validate`
- `db:migrate`
- `db:deploy`
- `db:studio`
- `db:seed`

Also make sure I can conveniently run these commands from the root of the monorepo.

Use the correct working directory and Prisma configuration path.

### 7. Seed preparation

Create a basic seed script for development.

It should eventually be able to create a demo user and sample tasks, but do not execute it yet. Never hardcode a real password or production credentials.

### 8. Important: stop before Neon connection

I have not added my Neon connection string yet.

Therefore:
- Do not connect to Neon.
- Do not run `prisma migrate dev`.
- Do not run `prisma migrate deploy`.
- Do not run `db push`.
- Do not execute the seed script.

You may run Prisma schema validation if it does not require a database connection, and generate the client if the configuration permits it without a database connection.

### 9. Verify and report

Check the following:
- Schema syntax and model relations.
- Prisma 7 configuration.
- Generated client output path.
- Database package exports.
- Backend compatibility with the database package.
- No accidental Prisma dependency in the frontend.
- Environment files are ignored by Git.

At the end, tell me exactly:

1. Which file I should put my Neon connection string in.
2. Whether I need both `DATABASE_URL` and `DIRECT_URL`.
3. Whether Neon pooled or direct connection URLs should be used for each.
4. Which command will generate Prisma Client.
5. Which command will apply the initial migration.

Do not proceed to migration until I provide the connection string and explicitly ask you to continue.
