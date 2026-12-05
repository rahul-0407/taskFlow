The TaskFlow monorepo, Prisma configuration and database schema are ready. I have now added my Neon PostgreSQL connection strings to the environment file.

Continue from the existing setup. Do not recreate the project, change the folder structure or unnecessarily modify the schema.

### 1. Verify environment configuration

First inspect the existing Prisma configuration and environment files.

I have configured:

- `DATABASE_URL`: Neon pooled connection string (contains `-pooler`).
- `DIRECT_URL`: Neon direct connection string (does not contain `-pooler`).

Verify that:

- `packages/db/src/client.ts` uses `DATABASE_URL` through the Prisma PostgreSQL adapter.
- `packages/db/prisma.config.ts` uses `DIRECT_URL` for Prisma CLI database operations.
- Prisma uses `packages/db/prisma/schema.prisma`.
- Migrations are stored in `packages/db/prisma/migrations`.
- The environment file is loaded correctly from the database package.

Do not print, expose or log either connection string or its password.

If the configuration is incorrect, fix it before continuing.

### 2. Inspect the existing migration

I already have an offline initial migration generated.

Inspect:

- `packages/db/prisma/migrations/`
- The existing initial migration SQL.
- `migration_lock.toml`.
- `packages/db/prisma/schema.prisma`.

Check whether the migration SQL matches the current Prisma schema.

Verify that it contains:

- User table.
- Task table.
- TimeLog table.
- Primary and foreign keys.
- Unique email constraint.
- Required indexes.
- The composite ownership constraint between TimeLog and Task, if implemented in the schema.
- The partial unique index for one active timer per user.

The partial unique index should be equivalent to:

```sql
CREATE UNIQUE INDEX "TimeLog_one_active_timer_per_user_idx"
ON "TimeLog" ("userId")
WHERE "endTime" IS NULL;
```

Do not generate a duplicate migration or overwrite existing migration history blindly.

If the existing SQL is not a valid Prisma migration or does not match the schema, explain the issue and correct it safely before applying anything.

### 3. Validate the schema

Run Prisma schema validation using the configured Prisma 7 setup.

Make sure there are no schema, relation, generator or configuration errors.

### 4. Generate Prisma Client

Generate Prisma Client into:

`packages/db/generated/prisma/`

Verify that:

- The generated client exists.
- The import path in `packages/db/src/client.ts` is correct.
- The PostgreSQL adapter is initialized correctly.
- The exported `prisma` instance can be imported by the backend through `@taskflow/db`.

### 5. Apply the initial migration

Once validation and generation succeed:

- Verify that the connection to the development Neon database works.
- Apply the initial migration using the direct connection (`DIRECT_URL`).
- Use Prisma's migration workflow.
- Use `prisma migrate dev --name init` only if this is genuinely a new, empty development database and the migration history is consistent.
- If an initial migration already exists, use it rather than creating a duplicate.
- Do not use `db push` as a replacement for migrations.
- Do not run production migrations against the production branch.

If Prisma detects an existing schema or migration-history conflict, stop and report the issue instead of resetting or deleting database objects without my approval.

### 6. Verify the database

After migration:

- Check Prisma migration status.
- Verify that User, Task and TimeLog tables exist.
- Verify the unique email constraint.
- Verify foreign keys and indexes.
- Verify the one-active-timer partial unique index.
- Verify the composite ownership constraint if implemented.
- Check that the migration is recorded in `_prisma_migrations`.

Do not claim a constraint exists unless you have verified it.

### 7. Test Prisma Client

Use the exported database client from:

`packages/db/src/client.ts`

Run a small connectivity test against Neon.

Verify that the application can connect through the pooled `DATABASE_URL` and execute a simple query.

Do not create unnecessary test users or modify real application data.

### 8. Verify package scripts

Make sure the following commands work from the monorepo root:

```bash
bun run db:validate
bun run db:generate
bun run db:migrate
bun run db:deploy
bun run db:studio
```

Ensure they execute in the correct workspace and use the correct Prisma configuration.

Use `migrate dev` for development and `migrate deploy` for production.

### 9. Final report

When finished, tell me:

1. Whether Prisma validation succeeded.
2. Whether Prisma Client was generated successfully.
3. Whether the existing initial migration was valid.
4. Whether the Neon development database connection succeeded.
5. Whether the migration was successfully applied.
6. Whether all three tables were created.
7. Whether the partial unique index was created and verified.
8. Whether the composite ownership constraint was created and verified.
9. Whether the pooled runtime connection test passed.
10. Whether any errors or manual actions remain.

Do not start implementing authentication, task CRUD, timer APIs or daily summaries yet. Finish and verify the database setup first.
