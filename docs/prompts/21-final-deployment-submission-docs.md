# TaskFlow — Final Deployment, GitHub Submission, README and Documentation

My immediate priority is to deploy and submit my Full Stack TaskFlow assignment. I will study the codebase and prepare for interviews after submission.

## 1. Required deployment architecture

Use exactly this deployment architecture:

- **Frontend:** Vercel — React + Vite.
- **Backend:** Render — Bun + Express + TypeScript.
- **Database:** Existing Neon PostgreSQL database.
- **Repository:** GitHub.

Do not recommend or configure Railway.

Inspect the actual monorepo before preparing deployment configuration.

### Vercel frontend

Inspect:
- `apps/web`
- Root `package.json`
- `turbo.json`
- Bun workspace configuration.
- `packages/shared` dependencies.
- Frontend build scripts.

Determine the correct Vercel configuration for this monorepo.

Provide exact settings for:
- GitHub repository.
- Framework preset.
- Root directory.
- Install command.
- Build command.
- Output directory.
- Environment variables.
- SPA fallback for React Router.

Make sure Vercel can access and build the required shared workspace packages. Do not configure `apps/web` as an isolated project if that prevents it from resolving workspace dependencies.

Use the actual build command and output directory from this repository.

### Render backend

Inspect:
- `apps/backend`
- Root workspace configuration.
- `packages/db`
- `packages/shared`
- Prisma configuration.
- Backend build and start scripts.

Render must build and run the backend with Bun.

Prefer Render's native Bun runtime if compatible with the existing project. Pin the Bun version using the repository's actual lockfile or an appropriate `.bun-version`/Render setting.

Because this is a monorepo with shared packages, carefully choose the Render Root Directory. The backend build must be able to access the root workspace, `packages/db`, and `packages/shared`.

Do not isolate `apps/backend` if doing so prevents access to required workspace packages.

Provide exact:
- Render service type.
- Runtime.
- Root directory.
- Build command.
- Start command.
- Pre-deploy migration command, if appropriate.
- Health-check path.
- Environment variables.

Inspect the actual scripts before writing commands. Do not invent commands.

### Neon database

Continue using the existing Neon PostgreSQL database.

Inspect:
- `DATABASE_URL`
- `DIRECT_URL`
- `packages/db/prisma.config.ts`
- Prisma adapter configuration.
- Existing migration history.

Use the appropriate pooled connection for application runtime and direct connection for migrations if required by the existing configuration.

Never reset the database or delete migration history.

Use the safe production migration command, normally `prisma migrate deploy` through the repository's actual database script.

Do not run destructive commands.

## 2. Production authentication and cookies

This is especially important.

The application uses JWT authentication through HttpOnly cookies.

Inspect the actual implementation and prepare the correct Vercel-to-Render production configuration.

Verify:
- Exact frontend origin in backend CORS.
- `credentials: true` in Express CORS.
- `credentials: "include"` in frontend fetch.
- Cookie `httpOnly`.
- Cookie `secure`.
- Cookie `sameSite`.
- Cookie domain, if required.
- Origin checking.
- HTTPS.
- Signup, login, logout and `/api/auth/me`.

Vercel and Render default domains may be cross-site. Explain the consequences for cookies and browser third-party-cookie restrictions.

Recommend custom frontend and backend subdomains under the same registrable domain if this is necessary for reliable cookie behavior.

Do not blindly change SameSite settings.

Do not claim authentication works in production until it has been tested in an actual browser using the deployed URLs.

## 3. Final application verification

Before deployment, inspect the current implementation and check for unresolved bugs.

Verify:
- Signup/login/logout.
- Protected routes and backend endpoints.
- User-specific task isolation.
- Task CRUD.
- New tasks default to PENDING.
- Status transitions.
- Natural-language task creation.
- Actual AI integration, if implemented.
- Timer start/stop.
- Active timer persistence.
- Single active timer per user.
- Time Logs.
- Dashboard.
- Calendar.
- Analytics.
- Settings.
- Responsive navigation.
- Error handling.

Do not assume that previously reported fixes are complete.

Report tests separately:
1. Frontend unit tests.
2. Backend/API integration tests.
3. Actual browser E2E tests.
4. Manual responsive checks.

A successful build alone does not prove that the full user journey works.

If browser automation is unavailable, clearly identify what I must manually test.

Fix only critical deployment blockers. Do not introduce unrelated features.

## 4. Complete README.md according to the assignment

Update the root `README.md`.

The assignment explicitly requires:

### Deployment
- Live demo link.
- Working authentication.
- Optional test credentials.

### GitHub deliverables
- All frontend source code.
- All backend source code.
- Clean project structure.
- Meaningful Git commit history.
- README.md.

### README contents
- Local development setup instructions.
- Brief technology stack.
- Live deployed link.
- Screenshots or demo video (optional).

Also include:

1. Project overview.
2. Live demo.
3. Test credentials or registration instructions.
4. Features.
5. Screenshots.
6. Technology stack.
7. Architecture diagram showing Vercel, Render and Neon.
8. Project folder structure.
9. Database schema and relationships.
10. Local development setup.
11. Environment variables.
12. Database generation and migration commands.
13. API endpoint overview.
14. Authentication and security.
15. Testing commands.
16. Deployment instructions for Vercel, Render and Neon.
17. Known limitations.

### README accuracy

- Do not invent a live URL.
- Mark the live demo as Pending until I deploy it.
- Do not invent test credentials.
- Explain how reviewers can register if no demo account exists.
- Do not claim screenshots exist until actual screenshots are added.
- Use real commands from the repository.
- Use actual endpoint names and implementation details.
- Never expose secrets.

The README must be complete enough for an external evaluator to clone, configure, run and review the project.

## 5. Create deployment documentation

Create:

`docs/DEPLOYMENT-GUIDE.md`

Include:
- Deployment architecture.
- Vercel setup.
- Render setup.
- Neon configuration.
- Exact build and start commands.
- Exact environment variables.
- Production cookie and CORS configuration.
- Migration procedure.
- Health-check verification.
- Live authentication testing.
- Troubleshooting.
- Rollback considerations.

For every environment variable, explain:
- Its exact name.
- Which service needs it.
- Whether it is required.
- Where its value comes from.
- Whether it is secret.

Do not include actual secret values.

## 6. Create submission checklist

Create:

`docs/SUBMISSION-CHECKLIST.md`

Include:

- [ ] Backend tests passed.
- [ ] Frontend tests passed.
- [ ] Workspace typecheck passed.
- [ ] Frontend production build passed.
- [ ] Backend production build passed.
- [ ] Browser E2E journey verified.
- [ ] Responsive UI manually checked.
- [ ] Production database migrated safely.
- [ ] Backend deployed on Render.
- [ ] Frontend deployed on Vercel.
- [ ] Backend health endpoint works.
- [ ] Live signup works.
- [ ] Live login works.
- [ ] Live logout works.
- [ ] Task CRUD works.
- [ ] Timer works.
- [ ] Time Logs work.
- [ ] Calendar works.
- [ ] Analytics works.
- [ ] Settings works.
- [ ] Screenshots added.
- [ ] README contains the actual live URL.
- [ ] GitHub repository pushed.
- [ ] No secrets committed.
- [ ] Submission links ready.

Do not mark deployment or live tests complete until I have performed them.

## 7. Screenshots and demo video

Prepare a checklist for actual screenshots of:
- Login/signup.
- Dashboard.
- Tasks Kanban.
- Task creation.
- Active timer.
- Calendar.
- Time Logs.
- Analytics.
- Settings.

Use:

`docs/screenshots/`

Do not generate fake application screenshots.

Tell me how to capture real screenshots after deployment.

Also provide a short suggested demo-video sequence if useful.

## 8. Prompt archive — docs/prompts

Create the directory:

`docs/prompts/`

It must contain simple numbered Markdown files, one prompt per file.

Each file must contain only the actual prompt text.

Rules:
- Include only TaskFlow prompts available in this current Antigravity conversation.
- Do not retrieve prompts from other ChatGPT conversations.
- Do not include unrelated projects.
- Do not include explanations or assistant responses.
- Preserve original wording as closely as available.
- Use simple filenames such as:
  - `01-project-setup.md`
  - `02-authentication.md`
  - `03-timer-implementation.md`
  - `04-task-management.md`
  - Continue sequentially based on the actual prompts available.
- Do not create an index or README inside `docs/prompts/`.
- Do not create additional files in that directory.

If a prompt from the separate ChatGPT conversation is unavailable to you, do not invent or reconstruct it. Archive only the actual prompts you can access and report what is missing.

## 9. GitHub repository readiness

Inspect:
- Git status.
- Existing branches.
- Git history.
- `.gitignore`.
- Environment files.
- Generated files.
- Build outputs.
- Untracked files.

Ensure the repository contains all source code and required documentation.

Do not:
- Commit real secrets.
- Fabricate Git history.
- Rewrite existing commits.
- Delete important project files.

Give me the exact Git commands to commit and push the final work.

If no GitHub remote exists, give me the steps to create and connect the repository.

## 10. Execution order

Follow this order:

Phase A: Inspect the actual application and critical blockers.

Phase B: Fix critical deployment blockers only.

Phase C: Run tests, typecheck and production builds.

Phase D: Prepare Vercel deployment configuration.

Phase E: Prepare Render deployment configuration.

Phase F: Verify Neon and production migrations.

Phase G: Complete README and deployment guide.

Phase H: Create submission checklist and screenshots directory.

Phase I: Create `docs/prompts/` using only accessible prompts.

Phase J: Review GitHub readiness.

Do not deploy automatically. I will deploy manually using your instructions.

Do not request my passwords, API keys or deployment credentials.

## Final report

Provide:

1. Whether the application is ready to deploy.
2. Remaining blockers.
3. Exact Vercel settings.
4. Exact Render settings.
5. Exact Neon configuration requirements.
6. Exact environment variable names.
7. Production authentication configuration.
8. README completion status.
9. Deployment guide completion status.
10. Submission checklist status.
11. Screenshots still needed.
12. Prompt archive files created and unavailable prompts.
13. GitHub repository readiness.
14. Exact next steps I must perform.

My priority is to deploy with Vercel + Render + Neon and submit the complete GitHub repository. I will study the implementation after submission.
