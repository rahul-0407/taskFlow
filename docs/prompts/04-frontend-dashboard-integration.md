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

Finish the frontend setup and wait for my next instruction.   here is the code for the frontend <!DOCTYPE html><html lang="en"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TaskHub Dashboard</title>
  <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
  <script id="tailwind-config" data-stitch-original-src="25fa8bebe1050107===../../tailwind.config.js">/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'lime-accent': '#B6E843',
        'on-lime-accent': '#161B0E',
        'lavender-accent': '#A7A2F7',
        'on-lavender-accent': '#1B1938',
        'coral-accent': '#F1998E',
        'on-coral-accent': '#2D120F',
        'orange-accent': '#F37835',
        'on-orange-accent': '#1F0B00',
        'sage-accent': '#9AC49B',
        'on-sage-accent': '#112212',
        'amber-accent': '#F7BE49',
        'on-amber-accent': '#291D00',
        'pink-accent': '#F468B4',
        'on-pink-accent': '#2B081B',
        'periwinkle-bg': '#7F93FF',
        'on-periwinkle-bg': '#0B102E',
        'indigo-accent': '#536DFE',
        'on-indigo-accent': '#101010',
        'charcoal-sidebar': '#181A18',
        'on-charcoal-sidebar': '#F5F6F5',
        'charcoal-elevated': '#272A27',
        'on-charcoal-elevated': '#FFFFFF',
        'forest-card': '#1B3321',
        'on-forest-card': '#F2F7F3',
        'status-completed-bg': '#E9F8C8',
        'on-status-completed-bg': '#263B08',
        'status-pending-bg': '#FCE2DF',
        'on-status-pending-bg': '#5E1C16',
        'status-progress-bg': '#E7E5FD',
        'on-status-progress-bg': '#2A246B',
        'status-low-bg': '#FEF2C7',
        'on-status-low-bg': '#4A3604',
        'light-primary': '#181A18',
        'light-on-primary': '#FFFFFF',
        'light-secondary': '#536DFE',
        'light-on-secondary': '#101010',
        'light-surface': '#FFFFFF',
        'light-on-surface': '#181A18',
        'light-surface-muted': '#F4F5F6',
        'light-on-surface-muted': '#5E6368',
        'light-outline': '#E5E7EB',
      },
      borderRadius: {
        'sm': '8px',
        'DEFAULT': '12px',
        'md': '14px',
        'lg': '18px',
        'xl': '24px',
        '2xl': '28px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '12px',
        'gutter-lg': '16px',
        'gutter-xl': '24px',
        'section': '32px',
        'page-margin': '20px',
      },
      fontFamily: {
        'display': ['"Plus Jakarta Sans"', 'sans-serif'],
        'headline': ['"Plus Jakarta Sans"', 'sans-serif'],
        'title': ['"Plus Jakarta Sans"', 'sans-serif'],
        'body': ['"Plus Jakarta Sans"', 'sans-serif'],
        'label': ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['40px', { lineHeight: '48px', letterSpacing: '-0.75px', fontWeight: '700' }],
        'display-lg-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'headline-lg': ['24px', { lineHeight: '32px', letterSpacing: '-0.3px', fontWeight: '600' }],
        'headline-md': ['18px', { lineHeight: '24px', letterSpacing: '-0.2px', fontWeight: '600' }],
        'title-md': ['15px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '600' }],
        'body-md': ['13px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['12px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['13px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '600' }],
        'label-sm': ['11px', { lineHeight: '14px', letterSpacing: '0.2px', fontWeight: '600' }],
      },
      transitionDuration: {
        'state-change': '120ms',
        'surface-enter': '240ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
};
if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;
</script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=block" rel="stylesheet">
  <style>
    .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, .material-icons { display: inline-block; width: 1em; height: 1em; line-height: 1 !important; box-sizing: content-box; overflow: hidden; white-space: nowrap; direction: ltr; vertical-align: middle; }
    .striped-track {
      background-image: repeating-linear-gradient(-45deg, transparent, transparent 5px, rgba(0,0,0,0.06) 5px, rgba(0,0,0,0.06) 10px);
    }
  </style>
</head>
<body class="min-h-[1024px] bg-light-surface-muted text-light-on-surface font-body antialiased" data-stitch-vh="min-h-[1024px]===min-h-screen">
  <div class="min-h-[1024px] w-full p-gutter-lg grid grid-cols-1 lg:grid-cols-[236px_1fr_316px] gap-gutter-lg" data-stitch-vh="min-h-[1024px]===min-h-screen">

    <!-- Left Sidebar -->
    <aside class="min-h-[1024px] lg:min-h-0 bg-charcoal-sidebar text-on-charcoal-sidebar rounded-2xl p-gutter-lg flex flex-col justify-between gap-gutter-xl" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div class="flex flex-col gap-gutter-xl">
        <!-- Brand Header -->
        <div class="flex items-center justify-between px-gutter-xs pt-gutter-xs">
          <div class="flex items-center gap-gutter-sm">
            <span class="w-8 h-8 rounded-full bg-lime-accent text-on-lime-accent flex items-center justify-center">
              <span class="material-symbols-outlined text-title-md" style="font-variation-settings: &#39;FILL&#39; 1;">layers</span>
            </span>
            <span data-design-text-token="headline-md" class="font-headline text-headline-md text-on-charcoal-sidebar">TaskHub</span>
          </div>
          <button type="button" aria-label="Toggle sidebar" class="w-7 h-7 rounded-full border border-on-charcoal-sidebar/20 flex items-center justify-center text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-body-md">dock_to_right</span>
          </button>
        </div>

        <!-- Primary Navigation -->
        <nav aria-label="Main navigation" class="flex flex-col gap-gutter-xs">
          <a href="#dashboard" class="flex items-center justify-between px-gutter-md py-gutter-sm rounded-full bg-charcoal-elevated text-on-charcoal-elevated">
            <span class="flex items-center gap-gutter-md">
              <span class="material-symbols-outlined text-title-md text-lime-accent" style="font-variation-settings: &#39;FILL&#39; 1;">grid_view</span>
              <span data-design-text-token="label-lg" class="font-label text-label-lg">Dashboard</span>
            </span>
            <span class="material-symbols-outlined text-body-md text-on-charcoal-elevated/70">arrow_forward</span>
          </a>
          <a href="#task" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-title-md">task</span>
            <span data-design-text-token="body-md" class="font-body text-body-md">Task</span>
          </a>
          <a href="#calender" class="flex items-center justify-between px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="flex items-center gap-gutter-md">
              <span class="material-symbols-outlined text-title-md">calendar_month</span>
              <span data-design-text-token="body-md" class="font-body text-body-md">Calender</span>
            </span>
            <span data-design-text-token="label-sm" class="px-gutter-sm py-gutter-xs rounded-full bg-lavender-accent text-on-lavender-accent font-label text-label-sm">6 New</span>
          </a>
          <a href="#analytics" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-title-md">bar_chart</span>
            <span data-design-text-token="body-md" class="font-body text-body-md">Analytics</span>
          </a>
          <a href="#team" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-title-md">group</span>
            <span data-design-text-token="body-md" class="font-body text-body-md">Team</span>
          </a>
        </nav>
      </div>

      <!-- Go Premium Promo Card -->
      <div class="relative rounded-xl overflow-hidden bg-forest-card text-on-forest-card p-gutter-lg text-center flex flex-col items-center gap-gutter-md">
        <img src="https://lh3.googleusercontent.com/aida/ALJJyrB1KBfCP5TmGjCsQFTNi5qtzpcc2a0QPO3qOU-mYVa8rBdwVPmbcQl-jmDtPRXGFzEoVc-mNcJlC6aKsHxUO0Lx4DXJjwrRbVmPHL0MfliTXbFeKOLr4YsrIOAWvfRdS001GicFuSjJuGUgQ8e2uQxqperDGv6I7z2B9dbrfNnPkDoBicpKXHh8iTUSSsa78VVBoCP_i-51l4z5ibsZDtejj5-RhV_1XKp-e8MgMLBH3kG5F0xk8-YfJiud" alt class="absolute inset-0 w-full h-full object-cover opacity-80" data-stitch-original-src="dfd868d3db9fe4ad===../../images/bg_green_organic.jpg">
        <div class="absolute inset-0 bg-charcoal-sidebar/60"></div>
        <div class="relative z-10 flex flex-col items-center gap-gutter-sm">
          <div class="w-12 h-12 rounded-full bg-light-surface/20 backdrop-blur-md flex items-center justify-center mb-gutter-xs">
            <span class="material-symbols-outlined text-headline-lg text-light-surface" style="font-variation-settings: &#39;FILL&#39; 1;">workspace_premium</span>
          </div>
          <h2 data-design-text-token="headline-md" class="font-headline text-headline-md text-light-surface">Go Premium</h2>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-surface/80 text-pretty">Unlock the full potential of Taskhub by trying the paid version today!</p>
          <button data-component-id="button-primary-lime" data-component-type="button" data-component-variant="primary" type="button" class="mt-gutter-xs w-full inline-flex items-center justify-center px-gutter-xl py-gutter-sm rounded-full bg-lime-accent text-on-lime-accent font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90">
            <span data-design-text-token="label-lg">Get Started</span>
          </button>
        </div>
      </div>

      <!-- Footer Navigation -->
      <div class="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-on-charcoal-sidebar/10">
        <a href="#information" class="flex items-center gap-gutter-md px-gutter-md py-gutter-xs text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
          <span class="material-symbols-outlined text-title-md">info</span>
          <span data-design-text-token="body-md" class="font-body text-body-md">Information</span>
        </a>
        <a href="#settings" class="flex items-center gap-gutter-md px-gutter-md py-gutter-xs text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
          <span class="material-symbols-outlined text-title-md">settings</span>
          <span data-design-text-token="body-md" class="font-body text-body-md">Settings</span>
        </a>
        <a href="#logout" class="flex items-center gap-gutter-md px-gutter-md py-gutter-xs text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
          <span class="material-symbols-outlined text-title-md">logout</span>
          <span data-design-text-token="body-md" class="font-body text-body-md">Log out</span>
        </a>
      </div>
    </aside>

    <!-- Center Main Content -->
    <main class="flex flex-col gap-gutter-lg min-w-0">
      <!-- Top Search & Collaborators Bar -->
      <header class="bg-light-surface rounded-full px-gutter-lg py-gutter-sm flex items-center justify-between gap-gutter-md border border-light-outline/60">
        <div class="flex items-center gap-gutter-md flex-1 min-w-0">
          <span class="material-symbols-outlined text-title-md text-light-on-surface-muted">search</span>
          <span data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-muted truncate">Search task projects ...</span>
          <span data-design-text-token="label-sm" class="ml-auto px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-muted text-light-on-surface-muted font-label text-label-sm">⌘ F</span>
        </div>
        <div class="flex items-center gap-gutter-sm">
          <button type="button" aria-label="Voice search" class="w-9 h-9 rounded-full bg-light-surface-muted text-light-on-surface flex items-center justify-center hover:bg-light-outline/50">
            <span class="material-symbols-outlined text-title-md">mic</span>
          </button>
          <div class="flex items-center -space-x-2">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrAz0vNlpdo92qMegK4K6EvwbZ_E9p-iSvkxSYDKNgserNltyHcUu4RTGPUMYWWf-_W90dHWdglVBJYtZ4oe6zVlztuh07HIJA7p6jolUES1K71Wpkpric1PT0E2VxGLfvU2pC8QRGKKsHBC51hmll5FXpRsDKwWFbwKlae6utdd6qnc4KxQ6zgZyZH0kAlezKItIj13aWsxmuIb9zOrFlm8PSwCl2zqYw9y2G5sI4M_BX9q" alt="Team member" class="w-8 h-8 rounded-full object-cover border-2 border-light-surface" data-stitch-original-src="5cc4583eebb8c94b===../../images/avatar_1.jpg">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrDfhzEDtYgDA_sy-s9tSvFzZXT_211-qGoOi4KYhakNQ6COC7H375frQtEOdLSXTHI2iZ1J35MbljdgAKtF8ik2SO2VvWrwbhxuvqV66CXUSI8UW7RaI9XuLYdMPXkd9OiAZWRq3vnfnOKnmWf1Rm4bEWQ9hK2tzYm98CLn0ZA-Ik8BZb7g0dgj389KR0US5-7RHukgPMSS85d1sxF2NaB01O-doETvkGAStJsbicxtRIc" alt="Team member" class="w-8 h-8 rounded-full object-cover border-2 border-light-surface" data-stitch-original-src="434637b304d8bdd1===../../images/avatar_2.jpg">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrC__-9YJfsbHHUAh33rnk8sIqc0CxxLIFsKsAAzdMR8iKjgw-zfX2pHb1xC66Tj4u14aP08gXe4DsANRy3XRbL-O0L153WB3Hxd8o4u005KNJxhfhoPuUesynO5CaWxkkk9xZlC5Hpph3v7zkcbZezXEQ0O9rAh5hK6oZhl6HFCErLH7Zcmt0Rm1yjM-QobDyqJRpGCWjKqT4v6GepH4pgJ9EnAGZEQuonig0d21XZXnnY" alt="Team member" class="w-8 h-8 rounded-full object-cover border-2 border-light-surface" data-stitch-original-src="497d6f061d238c84===../../images/avatar_3.jpg">
          </div>
          <button type="button" aria-label="Invite member" class="w-8 h-8 rounded-full border border-dashed border-light-on-surface-muted/50 text-light-on-surface-muted flex items-center justify-center hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-title-md">add</span>
          </button>
        </div>
      </header>

      <!-- Page Title & Actions -->
      <section class="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-xs">
        <div>
          <h1 data-design-text-token="headline-lg" class="font-headline text-headline-lg text-light-on-surface">Dashboard</h1>
          <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-muted">Hello Lingkan, welcome to task management!</p>
        </div>
        <div class="flex items-center gap-gutter-sm">
          <button data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-surface border border-light-outline text-light-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">download</span>
            <span data-design-text-token="label-lg">Import Data</span>
          </button>
          <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
            <span data-design-text-token="label-lg">Add Project</span>
          </button>
        </div>
      </section>

      <!-- 4 KPI Cards -->
      <section class="grid grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
        <a href="#all-projects" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" class="h-full bg-charcoal-sidebar text-on-charcoal-sidebar rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">24 Projects</span>
            <span class="w-3 h-3 rounded-full bg-lime-accent shrink-0"></span>
          </div>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-charcoal-sidebar/70">Total task projects</p>
        </a>

        <div role="button" tabindex="0" data-component-id="card-interactive-2" data-component-type="card" data-component-variant="interactive" class="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">13 Projects</span>
            <span class="w-3 h-3 rounded-full border border-light-outline shrink-0"></span>
          </div>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Total ended task</p>
        </div>

        <div role="button" tabindex="0" data-component-id="card-interactive-2" data-component-type="card" data-component-variant="interactive" class="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">12 Projects</span>
            <span class="w-3 h-3 rounded-full border border-light-outline shrink-0"></span>
          </div>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Total running task</p>
        </div>

        <div role="button" tabindex="0" data-component-id="card-interactive-2" data-component-type="card" data-component-variant="interactive" class="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">8 Projects</span>
            <span class="w-3 h-3 rounded-full border border-light-outline shrink-0"></span>
          </div>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Total pending task</p>
        </div>
      </section>

      <!-- Middle Row: Project Analytics & Task Progress -->
      <section class="grid grid-cols-1 xl:grid-cols-[1.45fr_1fr] gap-gutter-lg items-stretch">
        <!-- Project Analytics Card -->
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="h-full bg-light-surface text-light-on-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col justify-between gap-gutter-lg">
          <header class="flex items-start justify-between gap-gutter-md">
            <div>
              <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">Project Analytics</h2>
              <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Updated 1 days ago</p>
            </div>
            <div class="flex items-center gap-gutter-sm">
              <button type="button" class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-light-outline text-light-on-surface font-label text-label-sm hover:bg-light-surface-muted">
                <span class="material-symbols-outlined text-body-md">add</span>
                <span data-design-text-token="label-sm">Add Task</span>
              </button>
              <button type="button" aria-label="Analytics info" class="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted">
                <span class="material-symbols-outlined text-body-md">info</span>
              </button>
            </div>
          </header>

          <!-- Gantt Timeline -->
          <div class="relative flex flex-col gap-gutter-md py-gutter-sm">
            <!-- Vertical Thu 16 indicator -->
            <div class="absolute top-0 bottom-6 left-[72%] w-px bg-light-on-surface/50 z-10 pointer-events-none">
              <span class="absolute -top-1 -left-1.5 w-3 h-3 rounded-full border-2 border-light-on-surface bg-light-surface flex items-center justify-center">
                <span class="w-1 h-1 rounded-full bg-light-on-surface"></span>
              </span>
            </div>

            <!-- Row 1: Intro -->
            <div class="flex items-center">
              <div class="w-[52%] bg-lavender-accent text-on-lavender-accent rounded-full px-gutter-md py-gutter-xs flex items-center justify-between gap-gutter-sm">
                <span data-design-text-token="label-sm" class="font-label text-label-sm">Intro</span>
                <div class="flex items-center gap-gutter-sm">
                  <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">100%</span>
                  <div class="flex -space-x-1.5">
                    <img src="https://lh3.googleusercontent.com/aida/ALJJyrAz0vNlpdo92qMegK4K6EvwbZ_E9p-iSvkxSYDKNgserNltyHcUu4RTGPUMYWWf-_W90dHWdglVBJYtZ4oe6zVlztuh07HIJA7p6jolUES1K71Wpkpric1PT0E2VxGLfvU2pC8QRGKKsHBC51hmll5FXpRsDKwWFbwKlae6utdd6qnc4KxQ6zgZyZH0kAlezKItIj13aWsxmuIb9zOrFlm8PSwCl2zqYw9y2G5sI4M_BX9q" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="5cc4583eebb8c94b===../../images/avatar_1.jpg">
                    <img src="https://lh3.googleusercontent.com/aida/ALJJyrDfhzEDtYgDA_sy-s9tSvFzZXT_211-qGoOi4KYhakNQ6COC7H375frQtEOdLSXTHI2iZ1J35MbljdgAKtF8ik2SO2VvWrwbhxuvqV66CXUSI8UW7RaI9XuLYdMPXkd9OiAZWRq3vnfnOKnmWf1Rm4bEWQ9hK2tzYm98CLn0ZA-Ik8BZb7g0dgj389KR0US5-7RHukgPMSS85d1sxF2NaB01O-doETvkGAStJsbicxtRIc" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="434637b304d8bdd1===../../images/avatar_2.jpg">
                  </div>
                </div>
              </div>
            </div>

            <!-- Row 2: Audit -->
            <div class="flex items-center pl-[32%]">
              <div class="w-full bg-light-surface-muted striped-track rounded-full p-gutter-xs flex items-center justify-between">
                <div class="w-[62%] bg-coral-accent text-on-coral-accent rounded-full px-gutter-md py-gutter-xs flex items-center justify-between">
                  <span data-design-text-token="label-sm" class="font-label text-label-sm">Audit</span>
                  <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">46%</span>
                </div>
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrAmmgojAbZCMmi1osAq02rYDjsigBuILv0mqO-JQJohpGHqGoYe9v_uen86K13q-X4zwBaqpXs7qRBDeT804jQboDI3hXvSXNZ7Ppk_jNUtizzbXJtUck57Pvn9-vIsO10z5_Nsm7_yn-0g3jDoInFrmNwSuobrbycvmg8I0KR6TbTcdYLCacmbVsSG90GUh9lgYPK_pQ9KnyBW39fFHcFkVMZmh_y7ba77MhEB2Lk7i2y6" alt class="w-6 h-6 rounded-full object-cover border border-light-surface mr-gutter-xs" data-stitch-original-src="98ec5bed61ca1068===../../images/avatar_4.jpg">
              </div>
            </div>

            <!-- Row 3: Research -->
            <div class="flex items-center">
              <div class="w-full bg-light-surface-muted striped-track rounded-full p-gutter-xs flex items-center justify-between">
                <div class="w-[74%] bg-lime-accent text-on-lime-accent rounded-full px-gutter-md py-gutter-xs flex items-center justify-between">
                  <span data-design-text-token="label-sm" class="font-label text-label-sm">Research</span>
                  <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">78%</span>
                </div>
                <div class="flex -space-x-1.5 mr-gutter-xs">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrAz0vNlpdo92qMegK4K6EvwbZ_E9p-iSvkxSYDKNgserNltyHcUu4RTGPUMYWWf-_W90dHWdglVBJYtZ4oe6zVlztuh07HIJA7p6jolUES1K71Wpkpric1PT0E2VxGLfvU2pC8QRGKKsHBC51hmll5FXpRsDKwWFbwKlae6utdd6qnc4KxQ6zgZyZH0kAlezKItIj13aWsxmuIb9zOrFlm8PSwCl2zqYw9y2G5sI4M_BX9q" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="5cc4583eebb8c94b===../../images/avatar_1.jpg">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrC__-9YJfsbHHUAh33rnk8sIqc0CxxLIFsKsAAzdMR8iKjgw-zfX2pHb1xC66Tj4u14aP08gXe4DsANRy3XRbL-O0L153WB3Hxd8o4u005KNJxhfhoPuUesynO5CaWxkkk9xZlC5Hpph3v7zkcbZezXEQ0O9rAh5hK6oZhl6HFCErLH7Zcmt0Rm1yjM-QobDyqJRpGCWjKqT4v6GepH4pgJ9EnAGZEQuonig0d21XZXnnY" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="497d6f061d238c84===../../images/avatar_3.jpg">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDfhzEDtYgDA_sy-s9tSvFzZXT_211-qGoOi4KYhakNQ6COC7H375frQtEOdLSXTHI2iZ1J35MbljdgAKtF8ik2SO2VvWrwbhxuvqV66CXUSI8UW7RaI9XuLYdMPXkd9OiAZWRq3vnfnOKnmWf1Rm4bEWQ9hK2tzYm98CLn0ZA-Ik8BZb7g0dgj389KR0US5-7RHukgPMSS85d1sxF2NaB01O-doETvkGAStJsbicxtRIc" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="434637b304d8bdd1===../../images/avatar_2.jpg">
                </div>
              </div>
            </div>

            <!-- Days Axis -->
            <div class="grid grid-cols-5 text-center pt-gutter-xs">
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Mon 12</span>
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Tue 13</span>
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Wed 15</span>
              <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface">Thu 16</span>
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Fri 17</span>
            </div>
          </div>
        </article>

        <!-- Task Progress Card -->
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="h-full bg-light-surface text-light-on-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col justify-between gap-gutter-md">
          <header class="flex items-start justify-between gap-gutter-md">
            <div>
              <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">Task Progress</h2>
              <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Updated 2 days ago</p>
            </div>
            <button type="button" aria-label="Select month" class="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted">
              <span class="material-symbols-outlined text-body-md">calendar_today</span>
            </button>
          </header>

          <div class="grid grid-cols-[96px_1fr] gap-gutter-md items-end">
            <div class="flex flex-col justify-between gap-gutter-xl pb-gutter-xs">
              <div>
                <p data-design-text-token="title-md" class="font-title text-title-md tabular-nums">-10%</p>
                <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Since Before</p>
              </div>
              <div>
                <p data-design-text-token="headline-lg" class="font-headline text-headline-lg tabular-nums">48%</p>
                <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Total ended</p>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-gutter-sm items-end">
              <!-- September Column -->
              <div class="bg-light-surface-muted rounded-xl p-gutter-sm flex flex-col items-center justify-between h-44">
                <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted pt-gutter-xs">September</span>
                <div class="w-full flex flex-col items-center gap-gutter-xs">
                  <div class="w-full h-10 rounded-lg bg-lavender-accent"></div>
                  <div class="w-full h-14 rounded-lg bg-lime-accent"></div>
                </div>
              </div>
              <!-- October Column -->
              <div class="bg-light-surface-muted rounded-xl p-gutter-sm flex flex-col items-center justify-between h-44">
                <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted pt-gutter-xs">October</span>
                <div class="w-full flex flex-col items-center gap-gutter-xs">
                  <div class="w-full h-20 rounded-lg bg-lavender-accent"></div>
                  <div class="w-full h-8 rounded-lg bg-lime-accent"></div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>

      <!-- Bottom Row: Project Collaboration Table -->
      <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="bg-light-surface text-light-on-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col gap-gutter-md">
        <header class="flex flex-wrap items-center justify-between gap-gutter-md">
          <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">Project Collaboration</h2>
          <div class="flex items-center gap-gutter-sm">
            <button type="button" class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-light-outline text-light-on-surface font-label text-label-sm hover:bg-light-surface-muted">
              <span class="material-symbols-outlined text-body-md">group</span>
              <span data-design-text-token="label-sm">All Member</span>
            </button>
            <button type="button" class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-light-outline text-light-on-surface font-label text-label-sm hover:bg-light-surface-muted">
              <span data-design-text-token="label-sm">Today</span>
              <span class="material-symbols-outlined text-body-md">expand_more</span>
            </button>
          </div>
        </header>

        <div data-component-id="table-standard" data-component-type="table" data-component-variant="standard" class="w-full overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="text-light-on-surface-muted">
                <th scope="col" class="py-gutter-sm pr-gutter-md font-body text-body-sm">
                  <span data-design-text-token="body-sm">Author</span>
                </th>
                <th scope="col" class="py-gutter-sm px-gutter-md font-body text-body-sm">
                  <span data-design-text-token="body-sm">Project</span>
                </th>
                <th scope="col" class="py-gutter-sm px-gutter-md font-body text-body-sm">
                  <span data-design-text-token="body-sm">Date</span>
                </th>
                <th scope="col" class="py-gutter-sm px-gutter-md font-body text-body-sm">
                  <span data-design-text-token="body-sm">Time Spend</span>
                </th>
                <th scope="col" class="py-gutter-sm pl-gutter-md font-body text-body-sm">
                  <span data-design-text-token="body-sm">Status</span>
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-light-outline/40">
              <tr>
                <td class="py-gutter-md pr-gutter-md">
                  <div class="flex items-center gap-gutter-sm">
                    <span data-design-text-token="label-sm" class="w-5 h-5 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center font-label text-label-sm tabular-nums">1</span>
                    <span data-design-text-token="label-lg" class="font-label text-label-lg">Chasity Lester</span>
                  </div>
                </td>
                <td class="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted">
                  <span data-design-text-token="body-md">Property Management</span>
                </td>
                <td class="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted tabular-nums">
                  <span data-design-text-token="body-md">23 Sep, 2025</span>
                </td>
                <td class="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted tabular-nums">
                  <span data-design-text-token="body-md">35 minute</span>
                </td>
                <td class="py-gutter-md pl-gutter-md">
                  <span data-design-text-token="label-sm" class="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg font-label text-label-sm">Completed</span>
                </td>
              </tr>
              <tr>
                <td class="py-gutter-md pr-gutter-md">
                  <div class="flex items-center gap-gutter-sm">
                    <span data-design-text-token="label-sm" class="w-5 h-5 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center font-label text-label-sm tabular-nums">2</span>
                    <span data-design-text-token="label-lg" class="font-label text-label-lg">Virgie Miller</span>
                  </div>
                </td>
                <td class="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted">
                  <span data-design-text-token="body-md">NextGen Education</span>
                </td>
                <td class="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted tabular-nums">
                  <span data-design-text-token="body-md">16 Sep, 2025</span>
                </td>
                <td class="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted tabular-nums">
                  <span data-design-text-token="body-md">20 minute</span>
                </td>
                <td class="py-gutter-md pl-gutter-md">
                  <span data-design-text-token="label-sm" class="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-status-pending-bg text-on-status-pending-bg font-label text-label-sm">Pending</span>
                </td>
              </tr>
              <tr>
                <td class="py-gutter-md pr-gutter-md">
                  <div class="flex items-center gap-gutter-sm">
                    <span data-design-text-token="label-sm" class="w-5 h-5 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center font-label text-label-sm tabular-nums">3</span>
                    <span data-design-text-token="label-lg" class="font-label text-label-lg">Ruben Williams</span>
                  </div>
                </td>
                <td class="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted">
                  <span data-design-text-token="body-md">Intelligent Retail</span>
                </td>
                <td class="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted tabular-nums">
                  <span data-design-text-token="body-md">01 Oct, 2025</span>
                </td>
                <td class="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted tabular-nums">
                  <span data-design-text-token="body-md">22 minute</span>
                </td>
                <td class="py-gutter-md pl-gutter-md">
                  <span data-design-text-token="label-sm" class="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg font-label text-label-sm">In Progress</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>
    </main>

    <!-- Right Sidebar -->
    <aside class="flex flex-col gap-gutter-lg">
      <!-- Profile Header -->
      <div class="bg-light-surface rounded-full p-gutter-sm pl-gutter-md flex items-center justify-between gap-gutter-sm border border-light-outline/60">
        <div class="flex items-center gap-gutter-md min-w-0">
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrAz0vNlpdo92qMegK4K6EvwbZ_E9p-iSvkxSYDKNgserNltyHcUu4RTGPUMYWWf-_W90dHWdglVBJYtZ4oe6zVlztuh07HIJA7p6jolUES1K71Wpkpric1PT0E2VxGLfvU2pC8QRGKKsHBC51hmll5FXpRsDKwWFbwKlae6utdd6qnc4KxQ6zgZyZH0kAlezKItIj13aWsxmuIb9zOrFlm8PSwCl2zqYw9y2G5sI4M_BX9q" alt="Lingkan M." class="w-10 h-10 rounded-full object-cover shrink-0" data-stitch-original-src="5cc4583eebb8c94b===../../images/avatar_1.jpg">
          <div class="min-w-0">
            <p data-design-text-token="label-lg" class="font-label text-label-lg truncate">Lingkan M.</p>
            <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted truncate">UI / UX designer</p>
          </div>
        </div>
        <div class="flex items-center gap-gutter-xs shrink-0">
          <button type="button" aria-label="Messages" class="w-9 h-9 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-title-md">mail</span>
          </button>
          <button type="button" aria-label="Notifications" class="relative w-9 h-9 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-title-md">notifications</span>
            <span class="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-lime-accent"></span>
          </button>
        </div>
      </div>

      <!-- Recent Meeting -->
      <article class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col gap-gutter-md">
        <header class="flex items-center justify-between">
          <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">Recent Meeting</h2>
          <button type="button" aria-label="Edit recent meeting" class="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-body-md">edit</span>
          </button>
        </header>

        <div class="relative rounded-xl overflow-hidden bg-forest-card text-on-forest-card p-gutter-lg flex flex-col gap-gutter-md">
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrB1KBfCP5TmGjCsQFTNi5qtzpcc2a0QPO3qOU-mYVa8rBdwVPmbcQl-jmDtPRXGFzEoVc-mNcJlC6aKsHxUO0Lx4DXJjwrRbVmPHL0MfliTXbFeKOLr4YsrIOAWvfRdS001GicFuSjJuGUgQ8e2uQxqperDGv6I7z2B9dbrfNnPkDoBicpKXHh8iTUSSsa78VVBoCP_i-51l4z5ibsZDtejj5-RhV_1XKp-e8MgMLBH3kG5F0xk8-YfJiud" alt class="absolute inset-0 w-full h-full object-cover opacity-85" data-stitch-original-src="dfd868d3db9fe4ad===../../images/bg_green_organic.jpg">
          <div class="relative z-10 flex items-start justify-between gap-gutter-sm">
            <div>
              <h3 data-design-text-token="title-md" class="font-title text-title-md text-light-surface">Design Team</h3>
              <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-surface/80 mt-gutter-xs text-pretty">Discuss of design task for the month!</p>
            </div>
            <div class="flex items-center -space-x-2 shrink-0">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrAz0vNlpdo92qMegK4K6EvwbZ_E9p-iSvkxSYDKNgserNltyHcUu4RTGPUMYWWf-_W90dHWdglVBJYtZ4oe6zVlztuh07HIJA7p6jolUES1K71Wpkpric1PT0E2VxGLfvU2pC8QRGKKsHBC51hmll5FXpRsDKwWFbwKlae6utdd6qnc4KxQ6zgZyZH0kAlezKItIj13aWsxmuIb9zOrFlm8PSwCl2zqYw9y2G5sI4M_BX9q" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="5cc4583eebb8c94b===../../images/avatar_1.jpg">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDfhzEDtYgDA_sy-s9tSvFzZXT_211-qGoOi4KYhakNQ6COC7H375frQtEOdLSXTHI2iZ1J35MbljdgAKtF8ik2SO2VvWrwbhxuvqV66CXUSI8UW7RaI9XuLYdMPXkd9OiAZWRq3vnfnOKnmWf1Rm4bEWQ9hK2tzYm98CLn0ZA-Ik8BZb7g0dgj389KR0US5-7RHukgPMSS85d1sxF2NaB01O-doETvkGAStJsbicxtRIc" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="434637b304d8bdd1===../../images/avatar_2.jpg">
              <span data-design-text-token="label-sm" class="w-6 h-6 rounded-full bg-coral-accent text-on-coral-accent flex items-center justify-center font-label text-label-sm border border-light-surface">8+</span>
            </div>
          </div>
          <div class="relative z-10 flex items-center justify-between gap-gutter-sm pt-gutter-xs">
            <div class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-light-surface/30 bg-charcoal-sidebar/40 text-light-surface">
              <span class="material-symbols-outlined text-body-md">schedule</span>
              <span data-design-text-token="body-sm" class="font-body text-body-sm tabular-nums">01:00 PM - 02:30 PM</span>
            </div>
            <button type="button" aria-label="Join video call" class="w-9 h-9 rounded-md bg-lime-accent text-on-lime-accent flex items-center justify-center hover:opacity-90">
              <span class="material-symbols-outlined text-title-md" style="font-variation-settings: &#39;FILL&#39; 1;">videocam</span>
            </button>
          </div>
        </div>
      </article>

      <!-- Schedule Meeting -->
      <article class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex-1 flex flex-col gap-gutter-md">
        <header class="flex items-center justify-between">
          <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">Schedule Meeting</h2>
          <button type="button" aria-label="Add scheduled meeting" class="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-body-md">event_available</span>
          </button>
        </header>

        <div class="flex flex-col gap-gutter-md">
          <!-- Meeting 1 (Active Dark) -->
          <div class="bg-charcoal-sidebar text-on-charcoal-sidebar rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <div class="flex items-center justify-between">
              <span class="inline-flex items-center gap-gutter-xs text-on-charcoal-sidebar/80">
                <span class="w-2 h-2 rounded-full bg-lime-accent"></span>
                <span data-design-text-token="body-sm" class="font-body text-body-sm tabular-nums">03:00 - 04:30 PM</span>
              </span>
              <span class="material-symbols-outlined text-title-md text-on-charcoal-sidebar/60">more_horiz</span>
            </div>
            <h3 data-design-text-token="title-md" class="font-title text-title-md">Residential Onboarding</h3>
            <div class="flex items-center justify-between pt-gutter-xs">
              <div class="flex items-center gap-gutter-sm">
                <div class="flex -space-x-1.5">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrAz0vNlpdo92qMegK4K6EvwbZ_E9p-iSvkxSYDKNgserNltyHcUu4RTGPUMYWWf-_W90dHWdglVBJYtZ4oe6zVlztuh07HIJA7p6jolUES1K71Wpkpric1PT0E2VxGLfvU2pC8QRGKKsHBC51hmll5FXpRsDKwWFbwKlae6utdd6qnc4KxQ6zgZyZH0kAlezKItIj13aWsxmuIb9zOrFlm8PSwCl2zqYw9y2G5sI4M_BX9q" alt class="w-6 h-6 rounded-full object-cover border border-charcoal-sidebar" data-stitch-original-src="5cc4583eebb8c94b===../../images/avatar_1.jpg">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDfhzEDtYgDA_sy-s9tSvFzZXT_211-qGoOi4KYhakNQ6COC7H375frQtEOdLSXTHI2iZ1J35MbljdgAKtF8ik2SO2VvWrwbhxuvqV66CXUSI8UW7RaI9XuLYdMPXkd9OiAZWRq3vnfnOKnmWf1Rm4bEWQ9hK2tzYm98CLn0ZA-Ik8BZb7g0dgj389KR0US5-7RHukgPMSS85d1sxF2NaB01O-doETvkGAStJsbicxtRIc" alt class="w-6 h-6 rounded-full object-cover border border-charcoal-sidebar" data-stitch-original-src="434637b304d8bdd1===../../images/avatar_2.jpg">
                </div>
                <span data-design-text-token="body-sm" class="font-body text-body-sm text-on-charcoal-sidebar/70 tabular-nums">12+ members</span>
              </div>
              <div class="flex items-center gap-gutter-xs">
                <button type="button" aria-label="Confirm" class="w-6 h-6 rounded-full bg-lavender-accent text-on-lavender-accent flex items-center justify-center">
                  <span class="material-symbols-outlined text-body-sm">check</span>
                </button>
                <button type="button" aria-label="Decline" class="w-6 h-6 rounded-full bg-coral-accent text-on-coral-accent flex items-center justify-center">
                  <span class="material-symbols-outlined text-body-sm">close</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Meeting 2 -->
          <div class="bg-light-surface-muted text-light-on-surface rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <div class="flex items-center justify-between">
              <span class="inline-flex items-center gap-gutter-xs text-light-on-surface-muted">
                <span class="material-symbols-outlined text-body-sm">schedule</span>
                <span data-design-text-token="body-sm" class="font-body text-body-sm tabular-nums">05:00 - 06:00 PM</span>
              </span>
              <span class="material-symbols-outlined text-title-md text-light-on-surface-muted">more_horiz</span>
            </div>
            <h3 data-design-text-token="title-md" class="font-title text-title-md">Build Dashboard</h3>
            <div class="flex items-center justify-between pt-gutter-xs">
              <div class="flex items-center gap-gutter-sm">
                <div class="flex -space-x-1.5">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrC__-9YJfsbHHUAh33rnk8sIqc0CxxLIFsKsAAzdMR8iKjgw-zfX2pHb1xC66Tj4u14aP08gXe4DsANRy3XRbL-O0L153WB3Hxd8o4u005KNJxhfhoPuUesynO5CaWxkkk9xZlC5Hpph3v7zkcbZezXEQ0O9rAh5hK6oZhl6HFCErLH7Zcmt0Rm1yjM-QobDyqJRpGCWjKqT4v6GepH4pgJ9EnAGZEQuonig0d21XZXnnY" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="497d6f061d238c84===../../images/avatar_3.jpg">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrAmmgojAbZCMmi1osAq02rYDjsigBuILv0mqO-JQJohpGHqGoYe9v_uen86K13q-X4zwBaqpXs7qRBDeT804jQboDI3hXvSXNZ7Ppk_jNUtizzbXJtUck57Pvn9-vIsO10z5_Nsm7_yn-0g3jDoInFrmNwSuobrbycvmg8I0KR6TbTcdYLCacmbVsSG90GUh9lgYPK_pQ9KnyBW39fFHcFkVMZmh_y7ba77MhEB2Lk7i2y6" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="98ec5bed61ca1068===../../images/avatar_4.jpg">
                </div>
                <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted tabular-nums">8+ members</span>
              </div>
              <div class="flex items-center gap-gutter-xs">
                <button type="button" aria-label="Confirm" class="w-6 h-6 rounded-full bg-lavender-accent text-on-lavender-accent flex items-center justify-center">
                  <span class="material-symbols-outlined text-body-sm">check</span>
                </button>
                <button type="button" aria-label="Decline" class="w-6 h-6 rounded-full bg-light-on-surface-muted text-light-surface flex items-center justify-center">
                  <span class="material-symbols-outlined text-body-sm">close</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Meeting 3 -->
          <div class="bg-light-surface-muted text-light-on-surface rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <div class="flex items-center justify-between">
              <span class="inline-flex items-center gap-gutter-xs text-light-on-surface-muted">
                <span class="material-symbols-outlined text-body-sm">schedule</span>
                <span data-design-text-token="body-sm" class="font-body text-body-sm tabular-nums">07:00 - 08:00 PM</span>
              </span>
              <span class="material-symbols-outlined text-title-md text-light-on-surface-muted">more_horiz</span>
            </div>
            <h3 data-design-text-token="title-md" class="font-title text-title-md">Optimize Page Load</h3>
            <div class="flex items-center justify-between pt-gutter-xs">
              <div class="flex items-center gap-gutter-sm">
                <div class="flex -space-x-1.5">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDfhzEDtYgDA_sy-s9tSvFzZXT_211-qGoOi4KYhakNQ6COC7H375frQtEOdLSXTHI2iZ1J35MbljdgAKtF8ik2SO2VvWrwbhxuvqV66CXUSI8UW7RaI9XuLYdMPXkd9OiAZWRq3vnfnOKnmWf1Rm4bEWQ9hK2tzYm98CLn0ZA-Ik8BZb7g0dgj389KR0US5-7RHukgPMSS85d1sxF2NaB01O-doETvkGAStJsbicxtRIc" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="434637b304d8bdd1===../../images/avatar_2.jpg">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrAz0vNlpdo92qMegK4K6EvwbZ_E9p-iSvkxSYDKNgserNltyHcUu4RTGPUMYWWf-_W90dHWdglVBJYtZ4oe6zVlztuh07HIJA7p6jolUES1K71Wpkpric1PT0E2VxGLfvU2pC8QRGKKsHBC51hmll5FXpRsDKwWFbwKlae6utdd6qnc4KxQ6zgZyZH0kAlezKItIj13aWsxmuIb9zOrFlm8PSwCl2zqYw9y2G5sI4M_BX9q" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="5cc4583eebb8c94b===../../images/avatar_1.jpg">
                </div>
                <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted tabular-nums">14+ members</span>
              </div>
              <div class="flex items-center gap-gutter-xs">
                <button type="button" aria-label="Confirm" class="w-6 h-6 rounded-full bg-lavender-accent text-on-lavender-accent flex items-center justify-center">
                  <span class="material-symbols-outlined text-body-sm">check</span>
                </button>
                <button type="button" aria-label="Decline" class="w-6 h-6 rounded-full bg-light-on-surface-muted text-light-surface flex items-center justify-center">
                  <span class="material-symbols-outlined text-body-sm">close</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </aside>

  </div>


</body></html> implemnt this as it is
