Now I want to add my existing TaskFlow frontend to this monorepo.

Important: I have already generated and written the frontend code separately, but I have not integrated it into this project yet. I will provide you with the complete frontend source code.

I want you to set it up inside `apps/web` while preserving its existing design, components and functionality as much as possible.

Do not build a new frontend from scratch.

## 1. Inspect the provided frontend code

First inspect the complete frontend source code I provide.

Understand:
- Its folder structure.
- React and Vite configuration.
- TypeScript configuration.
- Existing pages and routes.
- Components and layouts.
- Styling and CSS.
- Fonts, icons and images.
- Existing dependencies.
- Existing UI libraries.
- Existing state management.
- Any existing mock data or API calls.

Do not start copying files blindly. Understand the existing implementation first.

## 2. Integrate it into apps/web

Move or copy the provided frontend source code into:

`apps/web/`

Make sure the resulting project follows the existing Bun monorepo and workspace structure.

Preserve:
- Existing dashboard design.
- Sidebar and navigation.
- Page layouts.
- Task cards and tables.
- Forms and modals.
- Charts and visualizations.
- Timer interface.
- Login and signup screens.
- Colors, typography, spacing and responsive behavior.
- Existing reusable components and assets.

Do not unnecessarily redesign or simplify anything.

If the original frontend has dependencies or configuration that conflict with the monorepo, resolve those conflicts carefully.

## 3. Configure frontend dependencies

Configure `apps/web/package.json` correctly.

Use:
- React
- Vite
- TypeScript
- Tailwind CSS if already used by the frontend
- Existing UI libraries
- React Router if needed
- `@taskflow/shared` as a workspace dependency

Use Bun for installing and managing dependencies.

Do not add `@taskflow/db`, Prisma Client, PostgreSQL drivers or backend-only packages to the frontend.

Do not install duplicate dependencies unnecessarily.

## 4. Frontend environment and API preparation

Prepare the frontend for future backend integration.

Create an API client structure if one does not already exist, but do not connect it to the backend yet.

For now:
- Do not implement real authentication.
- Do not make requests to the backend.
- Do not connect Prisma or Neon.
- Do not create backend API endpoints.
- Do not expose database credentials in frontend environment variables.

If the original frontend contains API calls, inspect them and keep them isolated or replace them with temporary mock data where necessary. Do not break the existing visual experience.

Keep the frontend capable of running independently.

## 5. Preserve and organize the existing UI

If the original project has an inconsistent structure, organize it carefully without changing its appearance.

Use a sensible structure such as:

```text
apps/web/src/
├── assets/
├── components/
├── features/
│   ├── auth/
│   ├── tasks/
│   ├── timer/
│   └── summary/
├── hooks/
├── layouts/
├── lib/
├── pages/
├── routes/
├── styles/
├── App.tsx
└── main.tsx
```

This is a suggested structure, not a reason to rewrite every component. Keep existing names and organization if they are already sensible.

## 6. Check against the assignment requirements

Inspect the provided UI and report whether it includes:

1. Signup and login screens.
2. Task creation and editing.
3. Task deletion.
4. Task status management.
5. Timer start and stop interface.
6. Task-wise time tracking.
7. Daily productivity summary.
8. Completed, pending and in-progress task views.
9. AI-assisted natural language task creation interface.

Classify each as:
- Already present.
- Partially present.
- Missing.

Do not invent functionality that is not implemented.

## 7. Visual verification

Run the frontend locally and verify:

- The application starts.
- All existing routes load.
- Images and fonts load.
- Components render correctly.
- Responsive layouts work.
- No major styling regressions occurred.
- No broken imports or missing dependencies remain.

Fix errors caused by integration.

Do not connect the frontend to the backend in this step.

## 8. Final report

Tell me:

1. How you integrated the frontend.
2. Which original files and components were preserved.
3. Which dependencies were installed or changed.
4. Whether all existing routes work.
5. Which assignment features are already present or missing.
6. Whether the frontend builds successfully.
7. Any changes you made to the original design.

Do not implement backend APIs or connect the frontend to Prisma/Neon.

Finish the frontend setup and wait for my next instruction.
