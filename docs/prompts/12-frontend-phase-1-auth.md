# TaskFlow — Frontend Implementation Phase 1: API Client and Authentication

Read these documents first:

- `docs/design-system.md`
- `docs/frontend-transformation-plan.md`

We are now starting frontend implementation.

Implement **Phase 1 only: API Client, Authentication Context, Login, Signup and Protected Routes.**

Use the existing frontend as the foundation. Preserve the approved TaskFlow design system and reuse existing components where appropriate.

## 1. Inspect before changing files

Inspect the actual:

- Frontend project structure.
- Existing router and application entry point.
- Existing DashboardLayout, Sidebar and shared styles.
- Backend authentication routes, controllers and response structures.
- Shared authentication schemas and types.
- Cookie configuration and CORS settings.

Verify actual API response shapes and schema names before writing frontend code. Do not assume the documentation is always more accurate than the implementation.

## 2. API client

Create a reusable typed API client, preferably at:

`apps/web/src/lib/api.ts`

Requirements:

- Use `fetch`.
- Set `credentials: "include"` on every API request.
- Support JSON requests and responses.
- Use the configured backend URL through environment variables, with an appropriate local development fallback.
- Provide consistent API error handling.
- Preserve backend error codes and messages.
- Avoid duplicating fetch logic across components.

Use the existing shared types from `@taskflow/shared`.

## 3. Authentication context

Create:

`apps/web/src/features/auth/AuthContext.tsx`

Support:

- Authenticated user state.
- Authentication loading/hydration state.
- Login.
- Signup.
- Logout.
- Refreshing the current user through `GET /api/auth/me`.

Important:

- On initial application load, call `/api/auth/me`.
- Do not redirect users before this request finishes.
- A 401 response should establish an unauthenticated state.
- Do not store JWT tokens in localStorage or sessionStorage.
- Use the HTTP-only cookie already managed by the backend.
- Handle failed network requests separately from an ordinary unauthenticated response.

## 4. Login and signup pages

Create:

- `AuthLayout.tsx`
- `LoginPage.tsx`
- `SignupPage.tsx`

Use the visual language documented in `docs/design-system.md`.

Login:

- Email.
- Password.
- Submit.
- Link to signup.

Signup:

- Name.
- Email.
- Password.
- Submit.
- Link to login.

Use the actual shared Zod schemas for validation.

Include:

- Field-level validation.
- Loading states.
- Disabled submit button while submitting.
- Clear API error messages.
- Duplicate-email handling.
- Successful navigation to the dashboard.

Do not invent additional authentication fields.

## 5. Protected routes and guest-only routes

Create a proper route protection mechanism.

Protected routes must:

- Wait until authentication hydration finishes.
- Redirect unauthenticated users to `/login`.
- Render protected content only when authenticated.

Guest-only routes must:

- Redirect authenticated users to `/`.
- Render login/signup only for unauthenticated users.

The catch-all route must respect authentication state.

## 6. Integration

Integrate authentication into the existing application router.

Do not redesign the entire DashboardLayout.

Preserve existing dashboard pages, even if they still contain mock data at this stage.

Do not implement:

- Task CRUD.
- Task detail page.
- Timer context.
- Time logs.
- Calendar integration.
- Analytics integration.

Those belong to later phases.

## 7. Testing and verification

Verify:

1. Signup creates a user.
2. Signup establishes an authenticated session.
3. Login works with valid credentials.
4. Invalid credentials show a clear error.
5. Duplicate signup shows an appropriate error.
6. Refreshing the browser preserves authentication.
7. Opening a protected route while logged out redirects to login.
8. Opening login while authenticated redirects to dashboard.
9. Logout clears the session and redirects to login.
10. The frontend never accesses or stores the JWT directly.

Run:

- `bun run check-types`
- `bun run --filter @taskflow/web build`

Fix any issues caused by this phase.

## 8. Important restrictions

- Implement Phase 1 only.
- Do not start Phase 2.
- Do not modify backend authentication unless an actual incompatibility prevents frontend integration; if one exists, report it before making backend changes.
- Do not change the Prisma schema.
- Do not remove existing pages or mock data.
- Do not rebuild the application from scratch.
- Do not introduce unnecessary dependencies.

At completion, report the files created/modified, actual endpoints integrated, tests and build results, and any unresolved issues.
