The TaskFlow monorepo, Prisma database, backend foundation and existing frontend setup are complete.

Now I want to implement the first actual backend features: authentication and task management.

Work directly in the existing project. Inspect the current Prisma schema, shared package and backend configuration before making changes.

Do not rebuild the frontend or change its design. We will integrate it after the backend APIs are ready.

# Part 1: Authentication

## 1. Authentication requirements

Implement:

- POST `/api/auth/signup`
- POST `/api/auth/login`
- POST `/api/auth/logout`
- GET `/api/auth/me`

Use:
- JWT for authentication.
- bcryptjs for password hashing.
- HTTP-only cookies for storing authentication tokens.
- Zod for request validation.
- Express middleware for protected routes.

Do not use Clerk, Firebase Auth or another external authentication provider.

## 2. Signup

Request:

```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```

Requirements:

- Validate all fields using Zod.
- Normalize email to lowercase and trim whitespace.
- Hash passwords using bcryptjs with an appropriate work factor (12 rounds).
- Check for duplicate email.
- Return 409 for an existing account.
- Never return passwordHash.
- Create the user in PostgreSQL using Prisma.

After successful signup, authenticate the user using the HTTP-only cookie.

## 3. Login

Requirements:

- Validate email and password.
- Verify the password using bcryptjs.
- Return a generic invalid-credentials message for incorrect email or password.
- Return an HTTP-only JWT cookie after successful authentication.
- Never expose the JWT in the JSON response.
- Do not return passwordHash.

## 4. Logout

Requirements:

- Clear the authentication cookie.
- Use cookie settings consistent with the login cookie.
- Return a successful logout response.

Remember that clearing a stateless JWT cookie does not revoke a previously stolen token. Use a reasonable JWT expiration and document this limitation.

## 5. Authentication middleware

Create a reusable `requireAuth` middleware.

It should:

- Read the JWT from the cookie.
- Verify its signature and expiration.
- Attach the authenticated user's ID to the request.
- Return 401 when authentication is missing or invalid.

Do not trust userId supplied by the frontend.

## 6. Security

Configure:

- HTTP-only cookies.
- Secure cookies in production.
- SameSite=Lax where compatible with the deployment architecture.
- Appropriate cookie expiration.
- Rate limiting for signup and login.
- Origin validation for state-changing cookie-authenticated requests.
- Safe error messages.
- Strong JWT secret validation using environment variables.

Keep local development and production cookie configuration separate.

# Part 2: Task Management

Implement these endpoints:

- GET `/api/tasks`
- POST `/api/tasks`
- GET `/api/tasks/:id`
- PATCH `/api/tasks/:id`
- DELETE `/api/tasks/:id`

## 7. Create task

Request:

```json
{
  "title": "Complete TaskFlow backend",
  "description": "Implement authentication and task APIs",
  "status": "PENDING"
}
```

Requirements:

- Validate using Zod.
- Title is required.
- Description is optional.
- Default status should be PENDING.
- Automatically associate the task with the authenticated user.
- Never accept userId from the client.

## 8. Get tasks

Support:

- Pagination.
- Filtering by status.
- Searching by title and description.
- Sorting by creation date or updated date.

Every query must be scoped to the authenticated user.

Return useful metadata such as total count and pagination information.

## 9. Get individual task

Fetch a task by ID only if it belongs to the authenticated user.

Return 404 if the task does not exist or does not belong to that user.

## 10. Update task

Allow updating:

- Title.
- Description.
- Status.

Requirements:

- Validate updates using Zod.
- Update `updatedAt`.
- Set `completedAt` when status changes to COMPLETED.
- Clear `completedAt` if the task is reopened.
- Prevent invalid status values.
- Verify ownership before updating.

## 11. Delete task

Requirements:

- Only the owner can delete the task.
- Prevent deletion if the task has an active timer.
- Return 409 when an active timer exists.
- Use appropriate transaction or deletion behavior for related completed time logs.

Do not silently delete active timer records.

# Part 3: Architecture

Keep the backend modular.

Use:

```text
apps/backend/src/
├── modules/
│   ├── auth/
│   │   ├── auth.routes.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.validation.ts
│   │
│   └── tasks/
│       ├── tasks.routes.ts
│       ├── tasks.controller.ts
│       ├── tasks.service.ts
│       └── tasks.validation.ts
│
├── middleware/
├── config/
├── utils/
├── app.ts
└── server.ts
```

Follow this architecture:

Route → Validation → Controller → Service → Prisma.

Controllers should handle HTTP requests and responses. Business logic and database queries should remain in services.

Use the existing `asyncHandler`, centralized error handler and Prisma client.

# Part 4: Shared validation

Use `packages/shared` for schemas and types that need to be shared between the frontend and backend.

Create reusable schemas for:

- Signup.
- Login.
- Create task.
- Update task.
- Task status.
- Relevant API responses.

Do not duplicate validation rules in frontend and backend.

Keep server-only validation and secrets outside the frontend-facing shared package.

# Part 5: API response consistency

Use consistent JSON responses.

Example successful task response:

```json
{
  "data": {
    "id": "uuid",
    "title": "Complete TaskFlow backend",
    "description": "Implement authentication",
    "status": "PENDING",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

Example error response:

```json
{
  "message": "Task not found",
  "code": "NOT_FOUND"
}
```

Use appropriate HTTP status codes:

- 200: Successful request.
- 201: Resource created.
- 400: Validation error.
- 401: Unauthenticated.
- 403: Forbidden.
- 404: Not found.
- 409: Conflict.
- 500: Internal server error.

Do not expose stack traces or sensitive internal details in production.

# Part 6: Testing

Write meaningful tests for:

Authentication:
- Successful signup.
- Duplicate signup.
- Successful login.
- Incorrect credentials.
- Logout.
- Accessing protected routes without authentication.
- Accessing protected routes with an invalid token.

Tasks:
- Create task.
- Get tasks.
- Get individual task.
- Update task.
- Delete task.
- Filter and search.
- Prevent one user from accessing another user's tasks.
- Prevent deleting a task with an active timer.

Use Vitest and Supertest if they are already configured or add them if necessary.

Use a separate test database or isolated test data. Never run destructive tests against production.

# Part 7: Final verification

After implementation:

- Run TypeScript checks.
- Run backend build.
- Run tests.
- Verify all endpoints.
- Verify cookie behavior.
- Verify ownership restrictions.
- Verify Prisma queries.
- Verify the existing health endpoint still works.

Do not modify the frontend yet.

# Final report

Tell me:

1. All endpoints implemented.
2. Authentication approach and cookie configuration.
3. Database models and queries used.
4. Shared schemas created.
5. Tests passed and failed.
6. Any security concerns or remaining work.
7. Example requests and responses for each endpoint.

Do not start timer implementation yet. Finish authentication and task management first.
