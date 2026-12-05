I have already integrated the initial TaskFlow dashboard into `apps/web`. Now I want to integrate all the remaining frontend demo pages whose source code I am providing.

These pages are already designed and implemented as frontend demos. I want to bring all of them into my existing TaskFlow frontend.

Important: At this stage, my priority is completing the entire frontend UI and navigation. We will modify the internal functionality and connect everything to the real backend later.

## 1. Inspect all provided frontend pages

First inspect every source file I provide.

Understand:
- What page it represents.
- Its components and dependencies.
- Its layout and styling.
- Its navigation requirements.
- Its existing interactions.
- Its assets, icons and fonts.
- Whether it uses mock data or hardcoded values.

Do not start copying files before understanding their structure.

## 2. Integrate pages into the existing frontend

The existing dashboard is already integrated inside:

`apps/web`

Add all the remaining pages to this application.

Preserve their existing:
- UI design.
- Colors and typography.
- Layouts.
- Spacing.
- Cards and tables.
- Animations.
- Icons and images.
- Responsive behavior.
- Forms and modals.
- Existing visual interactions.

Do not redesign the pages just to make them look different.

## 3. Routing and navigation

Integrate all pages using the existing routing approach or React Router if that is already configured.

Make sure:
- Every page has a proper route.
- Sidebar navigation works.
- Navigation between pages works.
- Active navigation items are highlighted.
- Page refresh does not break routing.
- There are no duplicate or conflicting routes.

Use a consistent shared dashboard layout wherever appropriate.

Do not force every page into the same layout if its original design requires a different layout, such as authentication pages.

## 4. Keep the frontend demo functionality

For now, use mock data and local frontend state wherever necessary.

I want to see the complete application visually, even before backend integration.

You can implement basic frontend-only interactions such as:
- Opening and closing modals.
- Switching tabs.
- Searching mock data.
- Changing filters.
- Navigating between pages.
- Updating temporary UI state.
- Opening dropdowns.
- Switching task views.

However, do not pretend that these actions are persisted in the database.

Do not connect any page to the backend APIs yet.

Do not modify the existing authentication or task API implementation.

## 5. Maintain a consistent application

Although the pages come from separate demos, the final application should feel like one product.

Pay attention to:
- Consistent navigation.
- Shared layout components.
- Consistent typography and color usage.
- Consistent button and input styles.
- Proper page titles.
- Consistent spacing.
- Responsive behavior.

Preserve each page's distinctive design while avoiding obvious visual inconsistencies.

Do not unnecessarily rewrite existing components. Reuse components where it makes sense.

## 6. Assignment requirements

Make sure the frontend has appropriate pages or views for:

- Dashboard.
- Authentication (signup and login).
- Task management.
- Task details or task editing.
- Timer and time tracking.
- Daily productivity summary and analytics.
- Any additional pages supplied in my source code.

If any of these pages are not included in the supplied code, tell me rather than inventing a replacement without approval.

## 7. Create a frontend page inventory

Create:

`docs/frontend-pages.md`

Document:
- All integrated pages.
- Their routes.
- Their main components.
- Which components are shared.
- Which pages use mock data.
- Which interactions are frontend-only.
- Which pages still need backend integration.
- Which assignment requirements are not covered by the provided pages.

## 8. Important restrictions

- Do not modify Prisma schema.
- Do not modify database migrations.
- Do not modify backend authentication or task APIs.
- Do not connect frontend pages to backend endpoints.
- Do not remove existing frontend functionality.
- Do not redesign the entire application.
- Do not replace my supplied source code with newly generated pages.

## 9. Verify the application

After integration:

- Run the frontend using Bun.
- Build the frontend.
- Check every route.
- Check for missing imports and dependencies.
- Check image and font loading.
- Check responsive layouts.
- Fix broken navigation.
- Fix integration-related styling issues.

## 10. Final report

Tell me:
1. All pages integrated.
2. Routes created.
3. Components reused.
4. Dependencies added.
5. Which pages still use mock data.
6. Which interactions are frontend-only.
7. Which assignment requirements are still missing.
8. Whether the frontend builds successfully.

Do not start backend integration yet. Finish the complete frontend demo   first.  here is the codes <!DOCTYPE html><html lang="en"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TaskHub - Task</title>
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
  </style>
</head>
<body class="min-h-[1024px] bg-light-surface-muted text-light-on-surface font-body antialiased" data-stitch-vh="min-h-[1024px]===min-h-screen">
  <div class="min-h-[1024px] w-full p-gutter-lg grid grid-cols-1 lg:grid-cols-[236px_1fr_316px] gap-gutter-lg" data-stitch-vh="min-h-[1024px]===min-h-screen">

    <!-- Left Sidebar (Verbatim Shell, Task Active) -->
    <aside class="min-h-[1024px] lg:min-h-0 bg-charcoal-sidebar text-on-charcoal-sidebar rounded-2xl p-gutter-lg flex flex-col justify-between gap-gutter-xl" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div class="flex flex-col gap-gutter-xl">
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

        <nav aria-label="Main navigation" class="flex flex-col gap-gutter-xs">
          <a href="../taskhub-dashboard/TaskHubDashboard.html" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-title-md">grid_view</span>
            <span data-design-text-token="body-md" class="font-body text-body-md">Dashboard</span>
          </a>
          <a href="#task" class="flex items-center justify-between px-gutter-md py-gutter-sm rounded-full bg-charcoal-elevated text-on-charcoal-elevated">
            <span class="flex items-center gap-gutter-md">
              <span class="material-symbols-outlined text-title-md text-lime-accent" style="font-variation-settings: &#39;FILL&#39; 1;">task</span>
              <span data-design-text-token="label-lg" class="font-label text-label-lg">Task</span>
            </span>
            <span class="material-symbols-outlined text-body-md text-on-charcoal-elevated/70">arrow_forward</span>
          </a>
          <a href="../taskhub-calender/TaskHubCalender.html" class="flex items-center justify-between px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="flex items-center gap-gutter-md">
              <span class="material-symbols-outlined text-title-md">calendar_month</span>
              <span data-design-text-token="body-md" class="font-body text-body-md">Calender</span>
            </span>
            <span data-design-text-token="label-sm" class="px-gutter-sm py-gutter-xs rounded-full bg-lavender-accent text-on-lavender-accent font-label text-label-sm">6 New</span>
          </a>
          <a href="../taskhub-analytics/TaskHubAnalytics.html" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-title-md">bar_chart</span>
            <span data-design-text-token="body-md" class="font-body text-body-md">Analytics</span>
          </a>
          <a href="../taskhub-team/TaskHubTeam.html" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-title-md">group</span>
            <span data-design-text-token="body-md" class="font-body text-body-md">Team</span>
          </a>
        </nav>
      </div>

      <div class="relative rounded-xl overflow-hidden bg-forest-card text-on-forest-card p-gutter-lg text-center flex flex-col items-center gap-gutter-md">
        <img src="https://lh3.googleusercontent.com/aida/ALJJyrBTS2g5iLXpw4FkthoAjMCghkGbEiwugmWwqCkfyEe1OukVT2lcGjRJkvU83pSY1qoNtCiUar5CrGrN62cqBGlfYmEuxw2h4QTsh3Kh0T56dk_gJnuDFiuLTssM62AmI9h3foipXONIa2JntccvzpFBsgQPzkg3C3TOoDgSsB3PO2e--c3c1Tb2UuR3wbxvGY2FoslnO4SVj9_BTId8kUDwZncOMiAE5LET_w9UY_pmK1-2di2gQFtiCGpR" alt class="absolute inset-0 w-full h-full object-cover opacity-80" data-stitch-original-src="7cc9ffdc760163e3===../../images/bg_green_organic.jpg">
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
      <!-- Top Search & Collaborators Bar (Verbatim Shell) -->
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
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt="Team member" class="w-8 h-8 rounded-full object-cover border-2 border-light-surface" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrC2QFB_JUZy3xyet0fZQWD40k_h6DcUOC_qjGAIzlNw0b4md4D9zCQmWLrFZcbAd3GvUyqryndCow9kMZiC0K0-x8HQERPnH55lsnN5z2kMVB_LvDA1s2caa70XbmnPihfvaBA8bWzFYzH7lTKFnleAJCf30mIPa3Jv4N3rM4HA1RAaGfNQT-26Qe9-IoxKy4f0A_g2eFEMpM9Zn6mwXOF2K25GRpVfgu-zRWFBgbdWno8" alt="Team member" class="w-8 h-8 rounded-full object-cover border-2 border-light-surface" data-stitch-original-src="007d9dcf4c03d7da===../../images/avatar_2.jpg">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrDCIG2yUxFc_1Cb2NxEOWZELmXkGJQLP55xgZzA6TDRgTUx1twje_t2Xh8uHqoSfU33s8RixLA_FzOr0B32vtW4fCA_Eusy7-X9u21VNpxw9ocLV96XaQiIgNNvCnEtJkQrm0FF9h8wTFlwdw-Z8PodamA9gieAfcq_JF0hEfeSyv1APA6RdHCAH2nyP_nvHCQYOM8owce6VjYspx6HOYYIRsKOg_Zw2G8YH_YVD1UaK9U" alt="Team member" class="w-8 h-8 rounded-full object-cover border-2 border-light-surface" data-stitch-original-src="227301a759bb553a===../../images/avatar_3.jpg">
          </div>
          <button type="button" aria-label="Invite member" class="w-8 h-8 rounded-full border border-dashed border-light-on-surface-muted/50 text-light-on-surface-muted flex items-center justify-center hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-title-md">add</span>
          </button>
        </div>
      </header>

      <!-- Page Title & Actions -->
      <section class="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-xs">
        <div>
          <h1 data-design-text-token="headline-lg" class="font-headline text-headline-lg text-light-on-surface">Task</h1>
          <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-muted">Track deliverables, priorities, and sprint progress across teams.</p>
        </div>
        <div class="flex items-center gap-gutter-sm">
          <button data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-surface border border-light-outline text-light-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">tune</span>
            <span data-design-text-token="label-lg">Filter Tasks</span>
          </button>
          <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
            <span data-design-text-token="label-lg">New Task</span>
          </button>
        </div>
      </section>

      <!-- 4 Task Summary Cards -->
      <section class="grid grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
        <div class="h-full bg-charcoal-sidebar text-on-charcoal-sidebar rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">34 Tasks</span>
            <span class="w-3 h-3 rounded-full bg-lime-accent shrink-0"></span>
          </div>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-charcoal-sidebar/70">All active sprint items</p>
        </div>
        <div class="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">12 Tasks</span>
            <span class="w-3 h-3 rounded-full bg-lavender-accent shrink-0"></span>
          </div>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Currently in progress</p>
        </div>
        <div class="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">8 Tasks</span>
            <span class="w-3 h-3 rounded-full bg-coral-accent shrink-0"></span>
          </div>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Pending review</p>
        </div>
        <div class="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">14 Tasks</span>
            <span class="w-3 h-3 rounded-full border border-light-outline shrink-0"></span>
          </div>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Completed this week</p>
        </div>
      </section>

      <!-- 3-Column Kanban Task Board -->
      <section class="grid grid-cols-1 xl:grid-cols-3 gap-gutter-lg items-start">
        <!-- Column 1: To Do / Pending -->
        <div class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col gap-gutter-md">
          <header class="flex items-center justify-between">
            <div class="flex items-center gap-gutter-sm">
              <span class="w-2.5 h-2.5 rounded-full bg-coral-accent"></span>
              <h2 data-design-text-token="title-md" class="font-title text-title-md">Pending</h2>
              <span data-design-text-token="label-sm" class="px-gutter-sm py-0.5 rounded-full bg-light-surface-muted text-light-on-surface-muted font-label text-label-sm tabular-nums">3</span>
            </div>
            <button type="button" aria-label="Add pending task" class="text-light-on-surface-muted hover:text-light-on-surface">
              <span class="material-symbols-outlined text-title-md">add</span>
            </button>
          </header>

          <article class="bg-light-surface-muted rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <div class="flex items-center justify-between">
              <span data-design-text-token="label-sm" class="px-gutter-sm py-0.5 rounded-full bg-status-pending-bg text-on-status-pending-bg font-label text-label-sm">Pending</span>
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted tabular-nums">Oct 18</span>
            </div>
            <h3 data-design-text-token="label-lg" class="font-label text-label-lg">Audit Navigation Flow</h3>
            <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">NextGen Education — Review mobile drawer transitions.</p>
            <div class="flex items-center justify-between pt-gutter-xs">
              <div class="flex -space-x-1.5">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrC2QFB_JUZy3xyet0fZQWD40k_h6DcUOC_qjGAIzlNw0b4md4D9zCQmWLrFZcbAd3GvUyqryndCow9kMZiC0K0-x8HQERPnH55lsnN5z2kMVB_LvDA1s2caa70XbmnPihfvaBA8bWzFYzH7lTKFnleAJCf30mIPa3Jv4N3rM4HA1RAaGfNQT-26Qe9-IoxKy4f0A_g2eFEMpM9Zn6mwXOF2K25GRpVfgu-zRWFBgbdWno8" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="007d9dcf4c03d7da===../../images/avatar_2.jpg">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDCIG2yUxFc_1Cb2NxEOWZELmXkGJQLP55xgZzA6TDRgTUx1twje_t2Xh8uHqoSfU33s8RixLA_FzOr0B32vtW4fCA_Eusy7-X9u21VNpxw9ocLV96XaQiIgNNvCnEtJkQrm0FF9h8wTFlwdw-Z8PodamA9gieAfcq_JF0hEfeSyv1APA6RdHCAH2nyP_nvHCQYOM8owce6VjYspx6HOYYIRsKOg_Zw2G8YH_YVD1UaK9U" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="227301a759bb553a===../../images/avatar_3.jpg">
              </div>
              <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted tabular-nums">46%</span>
            </div>
          </article>

          <article class="bg-light-surface-muted rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <div class="flex items-center justify-between">
              <span data-design-text-token="label-sm" class="px-gutter-sm py-0.5 rounded-full bg-status-pending-bg text-on-status-pending-bg font-label text-label-sm">Pending</span>
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted tabular-nums">Oct 20</span>
            </div>
            <h3 data-design-text-token="label-lg" class="font-label text-label-lg">User Interview Guide</h3>
            <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Property Management — Draft 12 usability prompts.</p>
            <div class="flex items-center justify-between pt-gutter-xs">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
              <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted tabular-nums">20 min</span>
            </div>
          </article>
        </div>

        <!-- Column 2: In Progress -->
        <div class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col gap-gutter-md">
          <header class="flex items-center justify-between">
            <div class="flex items-center gap-gutter-sm">
              <span class="w-2.5 h-2.5 rounded-full bg-lavender-accent"></span>
              <h2 data-design-text-token="title-md" class="font-title text-title-md">In Progress</h2>
              <span data-design-text-token="label-sm" class="px-gutter-sm py-0.5 rounded-full bg-light-surface-muted text-light-on-surface-muted font-label text-label-sm tabular-nums">2</span>
            </div>
            <button type="button" aria-label="Add in-progress task" class="text-light-on-surface-muted hover:text-light-on-surface">
              <span class="material-symbols-outlined text-title-md">add</span>
            </button>
          </header>

          <article class="bg-charcoal-sidebar text-on-charcoal-sidebar rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <div class="flex items-center justify-between">
              <span data-design-text-token="label-sm" class="px-gutter-sm py-0.5 rounded-full bg-lavender-accent text-on-lavender-accent font-label text-label-sm">In Progress</span>
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-on-charcoal-sidebar/70 tabular-nums">Thu 16</span>
            </div>
            <h3 data-design-text-token="label-lg" class="font-label text-label-lg">Checkout Research</h3>
            <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-charcoal-sidebar/70">Intelligent Retail — Synthesize 14 user session recordings.</p>
            <div class="w-full h-2 rounded-full bg-charcoal-elevated overflow-hidden mt-gutter-xs">
              <div class="w-[78%] h-full rounded-full bg-lime-accent"></div>
            </div>
            <div class="flex items-center justify-between pt-gutter-xs">
              <div class="flex -space-x-1.5">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt class="w-6 h-6 rounded-full object-cover border border-charcoal-sidebar" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDCIG2yUxFc_1Cb2NxEOWZELmXkGJQLP55xgZzA6TDRgTUx1twje_t2Xh8uHqoSfU33s8RixLA_FzOr0B32vtW4fCA_Eusy7-X9u21VNpxw9ocLV96XaQiIgNNvCnEtJkQrm0FF9h8wTFlwdw-Z8PodamA9gieAfcq_JF0hEfeSyv1APA6RdHCAH2nyP_nvHCQYOM8owce6VjYspx6HOYYIRsKOg_Zw2G8YH_YVD1UaK9U" alt class="w-6 h-6 rounded-full object-cover border border-charcoal-sidebar" data-stitch-original-src="227301a759bb553a===../../images/avatar_3.jpg">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrCYWOUIKCqezW_z_Z0Q4GrS82Jc8UTfA31Va6k05dErwKMYuzi8CgKlyS82V_VWOpy9mXkkbFLo7GSbpiF_T8KqZlCOlwKgWY2V78gqd4lI4EpknqP5hXXn1U4N2S-HWq1O2YWnh25ZnTdKlDXt3SttgKJN7qV8XxJlNjZnAFNfRXizLHoU2a8o-ZlYZa1J_q1g4ncT4u49graKTZtQrDetm9OEQmFWfdScapBaNAvFMFRd" alt class="w-6 h-6 rounded-full object-cover border border-charcoal-sidebar" data-stitch-original-src="fc92e435ce7b1e49===../../images/avatar_4.jpg">
              </div>
              <span data-design-text-token="label-sm" class="font-label text-label-sm text-lime-accent tabular-nums">78%</span>
            </div>
          </article>

          <article class="bg-light-surface-muted rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <div class="flex items-center justify-between">
              <span data-design-text-token="label-sm" class="px-gutter-sm py-0.5 rounded-full bg-status-progress-bg text-on-status-progress-bg font-label text-label-sm">In Progress</span>
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted tabular-nums">Oct 17</span>
            </div>
            <h3 data-design-text-token="label-lg" class="font-label text-label-lg">Optimize Page Load</h3>
            <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Intelligent Retail — Defer non-critical chart scripts.</p>
            <div class="flex items-center justify-between pt-gutter-xs">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrCYWOUIKCqezW_z_Z0Q4GrS82Jc8UTfA31Va6k05dErwKMYuzi8CgKlyS82V_VWOpy9mXkkbFLo7GSbpiF_T8KqZlCOlwKgWY2V78gqd4lI4EpknqP5hXXn1U4N2S-HWq1O2YWnh25ZnTdKlDXt3SttgKJN7qV8XxJlNjZnAFNfRXizLHoU2a8o-ZlYZa1J_q1g4ncT4u49graKTZtQrDetm9OEQmFWfdScapBaNAvFMFRd" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="fc92e435ce7b1e49===../../images/avatar_4.jpg">
              <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted tabular-nums">22 min</span>
            </div>
          </article>
        </div>

        <!-- Column 3: Completed -->
        <div class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col gap-gutter-md">
          <header class="flex items-center justify-between">
            <div class="flex items-center gap-gutter-sm">
              <span class="w-2.5 h-2.5 rounded-full bg-lime-accent"></span>
              <h2 data-design-text-token="title-md" class="font-title text-title-md">Completed</h2>
              <span data-design-text-token="label-sm" class="px-gutter-sm py-0.5 rounded-full bg-light-surface-muted text-light-on-surface-muted font-label text-label-sm tabular-nums">2</span>
            </div>
            <button type="button" aria-label="Add completed task" class="text-light-on-surface-muted hover:text-light-on-surface">
              <span class="material-symbols-outlined text-title-md">add</span>
            </button>
          </header>

          <article class="bg-light-surface-muted rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <div class="flex items-center justify-between">
              <span data-design-text-token="label-sm" class="px-gutter-sm py-0.5 rounded-full bg-status-completed-bg text-on-status-completed-bg font-label text-label-sm">Completed</span>
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted tabular-nums">Sep 23</span>
            </div>
            <h3 data-design-text-token="label-lg" class="font-label text-label-lg">Intro Wireframes</h3>
            <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Property Management — Signed off by stakeholder team.</p>
            <div class="flex items-center justify-between pt-gutter-xs">
              <div class="flex -space-x-1.5">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrC2QFB_JUZy3xyet0fZQWD40k_h6DcUOC_qjGAIzlNw0b4md4D9zCQmWLrFZcbAd3GvUyqryndCow9kMZiC0K0-x8HQERPnH55lsnN5z2kMVB_LvDA1s2caa70XbmnPihfvaBA8bWzFYzH7lTKFnleAJCf30mIPa3Jv4N3rM4HA1RAaGfNQT-26Qe9-IoxKy4f0A_g2eFEMpM9Zn6mwXOF2K25GRpVfgu-zRWFBgbdWno8" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="007d9dcf4c03d7da===../../images/avatar_2.jpg">
              </div>
              <span data-design-text-token="label-sm" class="font-label text-label-sm text-on-status-completed-bg tabular-nums">100%</span>
            </div>
          </article>

          <article class="bg-light-surface-muted rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <div class="flex items-center justify-between">
              <span data-design-text-token="label-sm" class="px-gutter-sm py-0.5 rounded-full bg-status-completed-bg text-on-status-completed-bg font-label text-label-sm">Completed</span>
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted tabular-nums">Oct 12</span>
            </div>
            <h3 data-design-text-token="label-lg" class="font-label text-label-lg">Build Dashboard Tokens</h3>
            <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">TaskHub Core — Finalized color and spacing scale.</p>
            <div class="flex items-center justify-between pt-gutter-xs">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDCIG2yUxFc_1Cb2NxEOWZELmXkGJQLP55xgZzA6TDRgTUx1twje_t2Xh8uHqoSfU33s8RixLA_FzOr0B32vtW4fCA_Eusy7-X9u21VNpxw9ocLV96XaQiIgNNvCnEtJkQrm0FF9h8wTFlwdw-Z8PodamA9gieAfcq_JF0hEfeSyv1APA6RdHCAH2nyP_nvHCQYOM8owce6VjYspx6HOYYIRsKOg_Zw2G8YH_YVD1UaK9U" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="227301a759bb553a===../../images/avatar_3.jpg">
              <span data-design-text-token="label-sm" class="font-label text-label-sm text-on-status-completed-bg tabular-nums">100%</span>
            </div>
          </article>
        </div>
      </section>
    </main>

    <!-- Right Sidebar (Verbatim Shell) -->
    <aside class="flex flex-col gap-gutter-lg">
      <div class="bg-light-surface rounded-full p-gutter-sm pl-gutter-md flex items-center justify-between gap-gutter-sm border border-light-outline/60">
        <div class="flex items-center gap-gutter-md min-w-0">
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt="Lingkan M." class="w-10 h-10 rounded-full object-cover shrink-0" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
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

      <article class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col gap-gutter-md">
        <header class="flex items-center justify-between">
          <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">Recent Meeting</h2>
          <button type="button" aria-label="Edit recent meeting" class="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-body-md">edit</span>
          </button>
        </header>
        <div class="relative rounded-xl overflow-hidden bg-forest-card text-on-forest-card p-gutter-lg flex flex-col gap-gutter-md">
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrBTS2g5iLXpw4FkthoAjMCghkGbEiwugmWwqCkfyEe1OukVT2lcGjRJkvU83pSY1qoNtCiUar5CrGrN62cqBGlfYmEuxw2h4QTsh3Kh0T56dk_gJnuDFiuLTssM62AmI9h3foipXONIa2JntccvzpFBsgQPzkg3C3TOoDgSsB3PO2e--c3c1Tb2UuR3wbxvGY2FoslnO4SVj9_BTId8kUDwZncOMiAE5LET_w9UY_pmK1-2di2gQFtiCGpR" alt class="absolute inset-0 w-full h-full object-cover opacity-85" data-stitch-original-src="7cc9ffdc760163e3===../../images/bg_green_organic.jpg">
          <div class="relative z-10 flex items-start justify-between gap-gutter-sm">
            <div>
              <h3 data-design-text-token="title-md" class="font-title text-title-md text-light-surface">Design Team</h3>
              <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-surface/80 mt-gutter-xs text-pretty">Discuss of design task for the month!</p>
            </div>
            <div class="flex items-center -space-x-2 shrink-0">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrC2QFB_JUZy3xyet0fZQWD40k_h6DcUOC_qjGAIzlNw0b4md4D9zCQmWLrFZcbAd3GvUyqryndCow9kMZiC0K0-x8HQERPnH55lsnN5z2kMVB_LvDA1s2caa70XbmnPihfvaBA8bWzFYzH7lTKFnleAJCf30mIPa3Jv4N3rM4HA1RAaGfNQT-26Qe9-IoxKy4f0A_g2eFEMpM9Zn6mwXOF2K25GRpVfgu-zRWFBgbdWno8" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="007d9dcf4c03d7da===../../images/avatar_2.jpg">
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

      <article class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex-1 flex flex-col gap-gutter-md">
        <header class="flex items-center justify-between">
          <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">Schedule Meeting</h2>
          <button type="button" aria-label="Add scheduled meeting" class="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-body-md">event_available</span>
          </button>
        </header>
        <div class="flex flex-col gap-gutter-md">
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
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt class="w-6 h-6 rounded-full object-cover border border-charcoal-sidebar" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrC2QFB_JUZy3xyet0fZQWD40k_h6DcUOC_qjGAIzlNw0b4md4D9zCQmWLrFZcbAd3GvUyqryndCow9kMZiC0K0-x8HQERPnH55lsnN5z2kMVB_LvDA1s2caa70XbmnPihfvaBA8bWzFYzH7lTKFnleAJCf30mIPa3Jv4N3rM4HA1RAaGfNQT-26Qe9-IoxKy4f0A_g2eFEMpM9Zn6mwXOF2K25GRpVfgu-zRWFBgbdWno8" alt class="w-6 h-6 rounded-full object-cover border border-charcoal-sidebar" data-stitch-original-src="007d9dcf4c03d7da===../../images/avatar_2.jpg">
                </div>
                <span data-design-text-token="body-sm" class="font-body text-body-sm text-on-charcoal-sidebar/70 tabular-nums">12+ members</span>
              </div>
              <div class="flex items-center gap-gutter-xs">
                <button type="button" aria-label="Confirm" class="w-6 h-6 rounded-full bg-lavender-accent text-on-lavender-accent flex items-center justify-center"><span class="material-symbols-outlined text-body-sm">check</span></button>
                <button type="button" aria-label="Decline" class="w-6 h-6 rounded-full bg-coral-accent text-on-coral-accent flex items-center justify-center"><span class="material-symbols-outlined text-body-sm">close</span></button>
              </div>
            </div>
          </div>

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
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDCIG2yUxFc_1Cb2NxEOWZELmXkGJQLP55xgZzA6TDRgTUx1twje_t2Xh8uHqoSfU33s8RixLA_FzOr0B32vtW4fCA_Eusy7-X9u21VNpxw9ocLV96XaQiIgNNvCnEtJkQrm0FF9h8wTFlwdw-Z8PodamA9gieAfcq_JF0hEfeSyv1APA6RdHCAH2nyP_nvHCQYOM8owce6VjYspx6HOYYIRsKOg_Zw2G8YH_YVD1UaK9U" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="227301a759bb553a===../../images/avatar_3.jpg">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrCYWOUIKCqezW_z_Z0Q4GrS82Jc8UTfA31Va6k05dErwKMYuzi8CgKlyS82V_VWOpy9mXkkbFLo7GSbpiF_T8KqZlCOlwKgWY2V78gqd4lI4EpknqP5hXXn1U4N2S-HWq1O2YWnh25ZnTdKlDXt3SttgKJN7qV8XxJlNjZnAFNfRXizLHoU2a8o-ZlYZa1J_q1g4ncT4u49graKTZtQrDetm9OEQmFWfdScapBaNAvFMFRd" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="fc92e435ce7b1e49===../../images/avatar_4.jpg">
                </div>
                <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted tabular-nums">8+ members</span>
              </div>
              <div class="flex items-center gap-gutter-xs">
                <button type="button" aria-label="Confirm" class="w-6 h-6 rounded-full bg-lavender-accent text-on-lavender-accent flex items-center justify-center"><span class="material-symbols-outlined text-body-sm">check</span></button>
                <button type="button" aria-label="Decline" class="w-6 h-6 rounded-full bg-light-on-surface-muted text-light-surface flex items-center justify-center"><span class="material-symbols-outlined text-body-sm">close</span></button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </aside>

  </div>


</body></html>, <!DOCTYPE html><html lang="en"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TaskHub - Calender</title>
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
  </style>
</head>
<body class="min-h-[1024px] bg-light-surface-muted text-light-on-surface font-body antialiased" data-stitch-vh="min-h-[1024px]===min-h-screen">
  <div class="min-h-[1024px] w-full p-gutter-lg grid grid-cols-1 lg:grid-cols-[236px_1fr_316px] gap-gutter-lg" data-stitch-vh="min-h-[1024px]===min-h-screen">

    <!-- Left Sidebar (Verbatim Shell, Calender Active) -->
    <aside class="min-h-[1024px] lg:min-h-0 bg-charcoal-sidebar text-on-charcoal-sidebar rounded-2xl p-gutter-lg flex flex-col justify-between gap-gutter-xl" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div class="flex flex-col gap-gutter-xl">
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

        <nav aria-label="Main navigation" class="flex flex-col gap-gutter-xs">
          <a href="../taskhub-dashboard/TaskHubDashboard.html" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-title-md">grid_view</span>
            <span data-design-text-token="body-md" class="font-body text-body-md">Dashboard</span>
          </a>
          <a href="../taskhub-tasks/TaskHubTasks.html" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-title-md">task</span>
            <span data-design-text-token="body-md" class="font-body text-body-md">Task</span>
          </a>
          <a href="#calender" class="flex items-center justify-between px-gutter-md py-gutter-sm rounded-full bg-charcoal-elevated text-on-charcoal-elevated">
            <span class="flex items-center gap-gutter-md">
              <span class="material-symbols-outlined text-title-md text-lime-accent" style="font-variation-settings: &#39;FILL&#39; 1;">calendar_month</span>
              <span data-design-text-token="label-lg" class="font-label text-label-lg">Calender</span>
            </span>
            <span data-design-text-token="label-sm" class="px-gutter-sm py-gutter-xs rounded-full bg-lavender-accent text-on-lavender-accent font-label text-label-sm">6 New</span>
          </a>
          <a href="../taskhub-analytics/TaskHubAnalytics.html" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-title-md">bar_chart</span>
            <span data-design-text-token="body-md" class="font-body text-body-md">Analytics</span>
          </a>
          <a href="../taskhub-team/TaskHubTeam.html" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-title-md">group</span>
            <span data-design-text-token="body-md" class="font-body text-body-md">Team</span>
          </a>
        </nav>
      </div>

      <div class="relative rounded-xl overflow-hidden bg-forest-card text-on-forest-card p-gutter-lg text-center flex flex-col items-center gap-gutter-md">
        <img src="https://lh3.googleusercontent.com/aida/ALJJyrBTS2g5iLXpw4FkthoAjMCghkGbEiwugmWwqCkfyEe1OukVT2lcGjRJkvU83pSY1qoNtCiUar5CrGrN62cqBGlfYmEuxw2h4QTsh3Kh0T56dk_gJnuDFiuLTssM62AmI9h3foipXONIa2JntccvzpFBsgQPzkg3C3TOoDgSsB3PO2e--c3c1Tb2UuR3wbxvGY2FoslnO4SVj9_BTId8kUDwZncOMiAE5LET_w9UY_pmK1-2di2gQFtiCGpR" alt class="absolute inset-0 w-full h-full object-cover opacity-80" data-stitch-original-src="7cc9ffdc760163e3===../../images/bg_green_organic.jpg">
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
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt="Team member" class="w-8 h-8 rounded-full object-cover border-2 border-light-surface" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrC2QFB_JUZy3xyet0fZQWD40k_h6DcUOC_qjGAIzlNw0b4md4D9zCQmWLrFZcbAd3GvUyqryndCow9kMZiC0K0-x8HQERPnH55lsnN5z2kMVB_LvDA1s2caa70XbmnPihfvaBA8bWzFYzH7lTKFnleAJCf30mIPa3Jv4N3rM4HA1RAaGfNQT-26Qe9-IoxKy4f0A_g2eFEMpM9Zn6mwXOF2K25GRpVfgu-zRWFBgbdWno8" alt="Team member" class="w-8 h-8 rounded-full object-cover border-2 border-light-surface" data-stitch-original-src="007d9dcf4c03d7da===../../images/avatar_2.jpg">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrDCIG2yUxFc_1Cb2NxEOWZELmXkGJQLP55xgZzA6TDRgTUx1twje_t2Xh8uHqoSfU33s8RixLA_FzOr0B32vtW4fCA_Eusy7-X9u21VNpxw9ocLV96XaQiIgNNvCnEtJkQrm0FF9h8wTFlwdw-Z8PodamA9gieAfcq_JF0hEfeSyv1APA6RdHCAH2nyP_nvHCQYOM8owce6VjYspx6HOYYIRsKOg_Zw2G8YH_YVD1UaK9U" alt="Team member" class="w-8 h-8 rounded-full object-cover border-2 border-light-surface" data-stitch-original-src="227301a759bb553a===../../images/avatar_3.jpg">
          </div>
          <button type="button" aria-label="Invite member" class="w-8 h-8 rounded-full border border-dashed border-light-on-surface-muted/50 text-light-on-surface-muted flex items-center justify-center hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-title-md">add</span>
          </button>
        </div>
      </header>

      <section class="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-xs">
        <div>
          <h1 data-design-text-token="headline-lg" class="font-headline text-headline-lg text-light-on-surface">Calender</h1>
          <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-muted">October 2025 — 6 new meeting invites and milestone deadlines.</p>
        </div>
        <div class="flex items-center gap-gutter-sm">
          <button type="button" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-surface border border-light-outline text-light-on-surface font-label text-label-lg hover:bg-light-surface-muted">
            <span data-design-text-token="label-lg">Today</span>
          </button>
          <button type="button" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
            <span data-design-text-token="label-lg">Schedule</span>
          </button>
        </div>
      </section>

      <!-- Calendar Card -->
      <article class="bg-light-surface rounded-xl p-gutter-xl border border-light-outline/60 flex-1 flex flex-col gap-gutter-lg">
        <header class="flex flex-wrap items-center justify-between gap-gutter-md">
          <div class="flex items-center gap-gutter-sm">
            <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">October 2025</h2>
            <button type="button" aria-label="Previous month" class="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted">
              <span class="material-symbols-outlined text-title-md">chevron_left</span>
            </button>
            <button type="button" aria-label="Next month" class="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted">
              <span class="material-symbols-outlined text-title-md">chevron_right</span>
            </button>
          </div>
          <div class="bg-light-surface-muted rounded-full p-gutter-xs flex items-center gap-gutter-xs">
            <button type="button" class="px-gutter-md py-gutter-xs rounded-full bg-charcoal-sidebar text-on-charcoal-sidebar font-label text-label-sm">Month</button>
            <button type="button" class="px-gutter-md py-gutter-xs rounded-full text-light-on-surface-muted font-label text-label-sm">Week</button>
            <button type="button" class="px-gutter-md py-gutter-xs rounded-full text-light-on-surface-muted font-label text-label-sm">Day</button>
          </div>
        </header>

        <!-- Weekday Headers -->
        <div class="grid grid-cols-7 gap-gutter-sm text-center">
          <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted">Mon</span>
          <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted">Tue</span>
          <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted">Wed</span>
          <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted">Thu</span>
          <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted">Fri</span>
          <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted">Sat</span>
          <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted">Sun</span>
        </div>

        <!-- 3-Week Focused Grid -->
        <div class="grid grid-cols-7 gap-gutter-sm flex-1">
          <!-- Row 1 -->
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted tabular-nums">6</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">7</span>
            <span data-design-text-token="label-sm" class="px-gutter-xs py-0.5 rounded-sm bg-status-completed-bg text-on-status-completed-bg font-label text-label-sm truncate">Intro Sync</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">8</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">9</span>
            <span data-design-text-token="label-sm" class="px-gutter-xs py-0.5 rounded-sm bg-status-progress-bg text-on-status-progress-bg font-label text-label-sm truncate">UI Review</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">10</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted tabular-nums">11</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted tabular-nums">12</span>
          </div>

          <!-- Row 2 (Active Sprint Week) -->
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">13</span>
            <span data-design-text-token="label-sm" class="px-gutter-xs py-0.5 rounded-sm bg-lavender-accent text-on-lavender-accent font-label text-label-sm truncate">Intro 100%</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">14</span>
            <span data-design-text-token="label-sm" class="px-gutter-xs py-0.5 rounded-sm bg-coral-accent text-on-coral-accent font-label text-label-sm truncate">Audit Prep</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">15</span>
            <span data-design-text-token="label-sm" class="px-gutter-xs py-0.5 rounded-sm bg-lime-accent text-on-lime-accent font-label text-label-sm truncate">Research</span>
          </div>
          <!-- Active Day: Thu 16 -->
          <div class="min-h-24 rounded-lg bg-charcoal-sidebar text-on-charcoal-sidebar p-gutter-sm flex flex-col gap-gutter-xs">
            <div class="flex items-center justify-between">
              <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">16</span>
              <span class="w-2 h-2 rounded-full bg-lime-accent"></span>
            </div>
            <span data-design-text-token="label-sm" class="px-gutter-xs py-0.5 rounded-sm bg-lime-accent text-on-lime-accent font-label text-label-sm truncate">Design Team</span>
            <span data-design-text-token="label-sm" class="px-gutter-xs py-0.5 rounded-sm bg-lavender-accent text-on-lavender-accent font-label text-label-sm truncate">Onboarding</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">17</span>
            <span data-design-text-token="label-sm" class="px-gutter-xs py-0.5 rounded-sm bg-status-progress-bg text-on-status-progress-bg font-label text-label-sm truncate">Page Load</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted tabular-nums">18</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted tabular-nums">19</span>
          </div>

          <!-- Row 3 -->
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">20</span>
            <span data-design-text-token="label-sm" class="px-gutter-xs py-0.5 rounded-sm bg-status-completed-bg text-on-status-completed-bg font-label text-label-sm truncate">Sprint Demo</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">21</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">22</span>
            <span data-design-text-token="label-sm" class="px-gutter-xs py-0.5 rounded-sm bg-status-pending-bg text-on-status-pending-bg font-label text-label-sm truncate">QA Signoff</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">23</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">24</span>
            <span data-design-text-token="label-sm" class="px-gutter-xs py-0.5 rounded-sm bg-status-progress-bg text-on-status-progress-bg font-label text-label-sm truncate">Release v2</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted tabular-nums">25</span>
          </div>
          <div class="min-h-24 rounded-lg bg-light-surface-muted/50 p-gutter-sm flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface-muted tabular-nums">26</span>
          </div>
        </div>
      </article>
    </main>

    <!-- Right Sidebar (Verbatim Shell) -->
    <aside class="flex flex-col gap-gutter-lg">
      <div class="bg-light-surface rounded-full p-gutter-sm pl-gutter-md flex items-center justify-between gap-gutter-sm border border-light-outline/60">
        <div class="flex items-center gap-gutter-md min-w-0">
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt="Lingkan M." class="w-10 h-10 rounded-full object-cover shrink-0" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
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

      <article class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col gap-gutter-md">
        <header class="flex items-center justify-between">
          <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">Recent Meeting</h2>
          <button type="button" aria-label="Edit recent meeting" class="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-body-md">edit</span>
          </button>
        </header>
        <div class="relative rounded-xl overflow-hidden bg-forest-card text-on-forest-card p-gutter-lg flex flex-col gap-gutter-md">
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrBTS2g5iLXpw4FkthoAjMCghkGbEiwugmWwqCkfyEe1OukVT2lcGjRJkvU83pSY1qoNtCiUar5CrGrN62cqBGlfYmEuxw2h4QTsh3Kh0T56dk_gJnuDFiuLTssM62AmI9h3foipXONIa2JntccvzpFBsgQPzkg3C3TOoDgSsB3PO2e--c3c1Tb2UuR3wbxvGY2FoslnO4SVj9_BTId8kUDwZncOMiAE5LET_w9UY_pmK1-2di2gQFtiCGpR" alt class="absolute inset-0 w-full h-full object-cover opacity-85" data-stitch-original-src="7cc9ffdc760163e3===../../images/bg_green_organic.jpg">
          <div class="relative z-10 flex items-start justify-between gap-gutter-sm">
            <div>
              <h3 data-design-text-token="title-md" class="font-title text-title-md text-light-surface">Design Team</h3>
              <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-surface/80 mt-gutter-xs text-pretty">Discuss of design task for the month!</p>
            </div>
            <div class="flex items-center -space-x-2 shrink-0">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrC2QFB_JUZy3xyet0fZQWD40k_h6DcUOC_qjGAIzlNw0b4md4D9zCQmWLrFZcbAd3GvUyqryndCow9kMZiC0K0-x8HQERPnH55lsnN5z2kMVB_LvDA1s2caa70XbmnPihfvaBA8bWzFYzH7lTKFnleAJCf30mIPa3Jv4N3rM4HA1RAaGfNQT-26Qe9-IoxKy4f0A_g2eFEMpM9Zn6mwXOF2K25GRpVfgu-zRWFBgbdWno8" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="007d9dcf4c03d7da===../../images/avatar_2.jpg">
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

      <article class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex-1 flex flex-col gap-gutter-md">
        <header class="flex items-center justify-between">
          <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">Schedule Meeting</h2>
          <button type="button" aria-label="Add scheduled meeting" class="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-body-md">event_available</span>
          </button>
        </header>
        <div class="flex flex-col gap-gutter-md">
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
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt class="w-6 h-6 rounded-full object-cover border border-charcoal-sidebar" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrC2QFB_JUZy3xyet0fZQWD40k_h6DcUOC_qjGAIzlNw0b4md4D9zCQmWLrFZcbAd3GvUyqryndCow9kMZiC0K0-x8HQERPnH55lsnN5z2kMVB_LvDA1s2caa70XbmnPihfvaBA8bWzFYzH7lTKFnleAJCf30mIPa3Jv4N3rM4HA1RAaGfNQT-26Qe9-IoxKy4f0A_g2eFEMpM9Zn6mwXOF2K25GRpVfgu-zRWFBgbdWno8" alt class="w-6 h-6 rounded-full object-cover border border-charcoal-sidebar" data-stitch-original-src="007d9dcf4c03d7da===../../images/avatar_2.jpg">
                </div>
                <span data-design-text-token="body-sm" class="font-body text-body-sm text-on-charcoal-sidebar/70 tabular-nums">12+ members</span>
              </div>
              <div class="flex items-center gap-gutter-xs">
                <button type="button" aria-label="Confirm" class="w-6 h-6 rounded-full bg-lavender-accent text-on-lavender-accent flex items-center justify-center"><span class="material-symbols-outlined text-body-sm">check</span></button>
                <button type="button" aria-label="Decline" class="w-6 h-6 rounded-full bg-coral-accent text-on-coral-accent flex items-center justify-center"><span class="material-symbols-outlined text-body-sm">close</span></button>
              </div>
            </div>
          </div>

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
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDCIG2yUxFc_1Cb2NxEOWZELmXkGJQLP55xgZzA6TDRgTUx1twje_t2Xh8uHqoSfU33s8RixLA_FzOr0B32vtW4fCA_Eusy7-X9u21VNpxw9ocLV96XaQiIgNNvCnEtJkQrm0FF9h8wTFlwdw-Z8PodamA9gieAfcq_JF0hEfeSyv1APA6RdHCAH2nyP_nvHCQYOM8owce6VjYspx6HOYYIRsKOg_Zw2G8YH_YVD1UaK9U" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="227301a759bb553a===../../images/avatar_3.jpg">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrCYWOUIKCqezW_z_Z0Q4GrS82Jc8UTfA31Va6k05dErwKMYuzi8CgKlyS82V_VWOpy9mXkkbFLo7GSbpiF_T8KqZlCOlwKgWY2V78gqd4lI4EpknqP5hXXn1U4N2S-HWq1O2YWnh25ZnTdKlDXt3SttgKJN7qV8XxJlNjZnAFNfRXizLHoU2a8o-ZlYZa1J_q1g4ncT4u49graKTZtQrDetm9OEQmFWfdScapBaNAvFMFRd" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="fc92e435ce7b1e49===../../images/avatar_4.jpg">
                </div>
                <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted tabular-nums">8+ members</span>
              </div>
              <div class="flex items-center gap-gutter-xs">
                <button type="button" aria-label="Confirm" class="w-6 h-6 rounded-full bg-lavender-accent text-on-lavender-accent flex items-center justify-center"><span class="material-symbols-outlined text-body-sm">check</span></button>
                <button type="button" aria-label="Decline" class="w-6 h-6 rounded-full bg-light-on-surface-muted text-light-surface flex items-center justify-center"><span class="material-symbols-outlined text-body-sm">close</span></button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </aside>

  </div>


</body></html>, <!DOCTYPE html><html lang="en"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TaskHub - Analytics</title>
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
  </style>
</head>
<body class="min-h-[1024px] bg-light-surface-muted text-light-on-surface font-body antialiased" data-stitch-vh="min-h-[1024px]===min-h-screen">
  <div class="min-h-[1024px] w-full p-gutter-lg grid grid-cols-1 lg:grid-cols-[236px_1fr_316px] gap-gutter-lg" data-stitch-vh="min-h-[1024px]===min-h-screen">

    <!-- Left Sidebar (Verbatim Shell, Analytics Active) -->
    <aside class="min-h-[1024px] lg:min-h-0 bg-charcoal-sidebar text-on-charcoal-sidebar rounded-2xl p-gutter-lg flex flex-col justify-between gap-gutter-xl" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div class="flex flex-col gap-gutter-xl">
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

        <nav aria-label="Main navigation" class="flex flex-col gap-gutter-xs">
          <a href="../taskhub-dashboard/TaskHubDashboard.html" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-title-md">grid_view</span>
            <span data-design-text-token="body-md" class="font-body text-body-md">Dashboard</span>
          </a>
          <a href="../taskhub-tasks/TaskHubTasks.html" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-title-md">task</span>
            <span data-design-text-token="body-md" class="font-body text-body-md">Task</span>
          </a>
          <a href="../taskhub-calender/TaskHubCalender.html" class="flex items-center justify-between px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="flex items-center gap-gutter-md">
              <span class="material-symbols-outlined text-title-md">calendar_month</span>
              <span data-design-text-token="body-md" class="font-body text-body-md">Calender</span>
            </span>
            <span data-design-text-token="label-sm" class="px-gutter-sm py-gutter-xs rounded-full bg-lavender-accent text-on-lavender-accent font-label text-label-sm">6 New</span>
          </a>
          <a href="#analytics" class="flex items-center justify-between px-gutter-md py-gutter-sm rounded-full bg-charcoal-elevated text-on-charcoal-elevated">
            <span class="flex items-center gap-gutter-md">
              <span class="material-symbols-outlined text-title-md text-lime-accent" style="font-variation-settings: &#39;FILL&#39; 1;">bar_chart</span>
              <span data-design-text-token="label-lg" class="font-label text-label-lg">Analytics</span>
            </span>
            <span class="material-symbols-outlined text-body-md text-on-charcoal-elevated/70">arrow_forward</span>
          </a>
          <a href="../taskhub-team/TaskHubTeam.html" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-title-md">group</span>
            <span data-design-text-token="body-md" class="font-body text-body-md">Team</span>
          </a>
        </nav>
      </div>

      <div class="relative rounded-xl overflow-hidden bg-forest-card text-on-forest-card p-gutter-lg text-center flex flex-col items-center gap-gutter-md">
        <img src="https://lh3.googleusercontent.com/aida/ALJJyrBTS2g5iLXpw4FkthoAjMCghkGbEiwugmWwqCkfyEe1OukVT2lcGjRJkvU83pSY1qoNtCiUar5CrGrN62cqBGlfYmEuxw2h4QTsh3Kh0T56dk_gJnuDFiuLTssM62AmI9h3foipXONIa2JntccvzpFBsgQPzkg3C3TOoDgSsB3PO2e--c3c1Tb2UuR3wbxvGY2FoslnO4SVj9_BTId8kUDwZncOMiAE5LET_w9UY_pmK1-2di2gQFtiCGpR" alt class="absolute inset-0 w-full h-full object-cover opacity-80" data-stitch-original-src="7cc9ffdc760163e3===../../images/bg_green_organic.jpg">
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
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt="Team member" class="w-8 h-8 rounded-full object-cover border-2 border-light-surface" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrC2QFB_JUZy3xyet0fZQWD40k_h6DcUOC_qjGAIzlNw0b4md4D9zCQmWLrFZcbAd3GvUyqryndCow9kMZiC0K0-x8HQERPnH55lsnN5z2kMVB_LvDA1s2caa70XbmnPihfvaBA8bWzFYzH7lTKFnleAJCf30mIPa3Jv4N3rM4HA1RAaGfNQT-26Qe9-IoxKy4f0A_g2eFEMpM9Zn6mwXOF2K25GRpVfgu-zRWFBgbdWno8" alt="Team member" class="w-8 h-8 rounded-full object-cover border-2 border-light-surface" data-stitch-original-src="007d9dcf4c03d7da===../../images/avatar_2.jpg">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrDCIG2yUxFc_1Cb2NxEOWZELmXkGJQLP55xgZzA6TDRgTUx1twje_t2Xh8uHqoSfU33s8RixLA_FzOr0B32vtW4fCA_Eusy7-X9u21VNpxw9ocLV96XaQiIgNNvCnEtJkQrm0FF9h8wTFlwdw-Z8PodamA9gieAfcq_JF0hEfeSyv1APA6RdHCAH2nyP_nvHCQYOM8owce6VjYspx6HOYYIRsKOg_Zw2G8YH_YVD1UaK9U" alt="Team member" class="w-8 h-8 rounded-full object-cover border-2 border-light-surface" data-stitch-original-src="227301a759bb553a===../../images/avatar_3.jpg">
          </div>
          <button type="button" aria-label="Invite member" class="w-8 h-8 rounded-full border border-dashed border-light-on-surface-muted/50 text-light-on-surface-muted flex items-center justify-center hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-title-md">add</span>
          </button>
        </div>
      </header>

      <section class="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-xs">
        <div>
          <h1 data-design-text-token="headline-lg" class="font-headline text-headline-lg text-light-on-surface">Analytics</h1>
          <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-muted">Velocity, completion trends, and contributor time allocation.</p>
        </div>
        <div class="flex items-center gap-gutter-sm">
          <button type="button" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-surface border border-light-outline text-light-on-surface font-label text-label-lg hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">download</span>
            <span data-design-text-token="label-lg">Export Report</span>
          </button>
          <button type="button" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90">
            <span data-design-text-token="label-lg">Last 30 Days</span>
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">expand_more</span>
          </button>
        </div>
      </section>

      <!-- 4 KPI Cards -->
      <section class="grid grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
        <div class="h-full bg-charcoal-sidebar text-on-charcoal-sidebar rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">92% Rate</span>
            <span class="w-3 h-3 rounded-full bg-lime-accent shrink-0"></span>
          </div>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-charcoal-sidebar/70">On-time delivery</p>
        </div>
        <div class="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">148 Hours</span>
            <span class="w-3 h-3 rounded-full border border-light-outline shrink-0"></span>
          </div>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Logged this month</p>
        </div>
        <div class="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">18 Sprints</span>
            <span class="w-3 h-3 rounded-full border border-light-outline shrink-0"></span>
          </div>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Completed milestones</p>
        </div>
        <div class="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">4.2 Hours</span>
            <span class="w-3 h-3 rounded-full border border-light-outline shrink-0"></span>
          </div>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Avg review turnaround</p>
        </div>
      </section>

      <!-- Middle Row: Weekly Velocity + Status Distribution -->
      <section class="grid grid-cols-1 xl:grid-cols-[1.45fr_1fr] gap-gutter-lg items-stretch">
        <article class="bg-light-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col justify-between gap-gutter-lg">
          <header class="flex items-start justify-between">
            <div>
              <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">Weekly Velocity</h2>
              <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Completed vs. planned tasks</p>
            </div>
            <span data-design-text-token="label-sm" class="px-gutter-md py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg font-label text-label-sm tabular-nums">+14% vs last week</span>
          </header>

          <div class="grid grid-cols-7 gap-gutter-sm items-end h-44 pt-gutter-md">
            <div class="flex flex-col items-center gap-gutter-xs h-full justify-end">
              <div class="w-full flex flex-col gap-1 h-28 justify-end">
                <div class="w-full h-10 rounded-md bg-lavender-accent"></div>
                <div class="w-full h-14 rounded-md bg-lime-accent"></div>
              </div>
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Mon</span>
            </div>
            <div class="flex flex-col items-center gap-gutter-xs h-full justify-end">
              <div class="w-full flex flex-col gap-1 h-28 justify-end">
                <div class="w-full h-8 rounded-md bg-lavender-accent"></div>
                <div class="w-full h-10 rounded-md bg-lime-accent"></div>
              </div>
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Tue</span>
            </div>
            <div class="flex flex-col items-center gap-gutter-xs h-full justify-end">
              <div class="w-full flex flex-col gap-1 h-32 justify-end">
                <div class="w-full h-12 rounded-md bg-lavender-accent"></div>
                <div class="w-full h-16 rounded-md bg-lime-accent"></div>
              </div>
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Wed</span>
            </div>
            <div class="flex flex-col items-center gap-gutter-xs h-full justify-end">
              <div class="w-full flex flex-col gap-1 h-36 justify-end">
                <div class="w-full h-14 rounded-md bg-lavender-accent"></div>
                <div class="w-full h-20 rounded-md bg-lime-accent"></div>
              </div>
              <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-on-surface">Thu</span>
            </div>
            <div class="flex flex-col items-center gap-gutter-xs h-full justify-end">
              <div class="w-full flex flex-col gap-1 h-28 justify-end">
                <div class="w-full h-10 rounded-md bg-lavender-accent"></div>
                <div class="w-full h-12 rounded-md bg-lime-accent"></div>
              </div>
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Fri</span>
            </div>
            <div class="flex flex-col items-center gap-gutter-xs h-full justify-end">
              <div class="w-full flex flex-col gap-1 h-16 justify-end">
                <div class="w-full h-6 rounded-md bg-lavender-accent"></div>
                <div class="w-full h-6 rounded-md bg-lime-accent"></div>
              </div>
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Sat</span>
            </div>
            <div class="flex flex-col items-center gap-gutter-xs h-full justify-end">
              <div class="w-full flex flex-col gap-1 h-12 justify-end">
                <div class="w-full h-4 rounded-md bg-lavender-accent"></div>
                <div class="w-full h-6 rounded-md bg-lime-accent"></div>
              </div>
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Sun</span>
            </div>
          </div>
        </article>

        <article class="bg-light-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col justify-between gap-gutter-md">
          <header>
            <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">Task Distribution</h2>
            <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Current sprint breakdown</p>
          </header>

          <div class="flex items-center justify-between gap-gutter-md">
            <svg viewBox="0 0 120 120" class="w-28 h-28 shrink-0" aria-hidden="true">
              <circle cx="60" cy="60" r="46" fill="none" stroke="#E5E7EB" stroke-width="14"></circle>
              <circle cx="60" cy="60" r="46" fill="none" stroke="#B6E843" stroke-width="14" stroke-dasharray="138 289" transform="rotate(-90 60 60)"></circle>
              <circle cx="60" cy="60" r="46" fill="none" stroke="#A7A2F7" stroke-width="14" stroke-dasharray="92 289" stroke-dashoffset="-138" transform="rotate(-90 60 60)"></circle>
              <circle cx="60" cy="60" r="46" fill="none" stroke="#F1998E" stroke-width="14" stroke-dasharray="59 289" stroke-dashoffset="-230" transform="rotate(-90 60 60)"></circle>
            </svg>
            <div class="flex flex-col gap-gutter-sm flex-1">
              <div class="flex items-center justify-between">
                <span class="inline-flex items-center gap-gutter-xs"><span class="w-2.5 h-2.5 rounded-full bg-lime-accent"></span><span data-design-text-token="body-sm" class="font-body text-body-sm">Completed</span></span>
                <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">48%</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="inline-flex items-center gap-gutter-xs"><span class="w-2.5 h-2.5 rounded-full bg-lavender-accent"></span><span data-design-text-token="body-sm" class="font-body text-body-sm">In Progress</span></span>
                <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">32%</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="inline-flex items-center gap-gutter-xs"><span class="w-2.5 h-2.5 rounded-full bg-coral-accent"></span><span data-design-text-token="body-sm" class="font-body text-body-sm">Pending</span></span>
                <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">20%</span>
              </div>
            </div>
          </div>
        </article>
      </section>

      <!-- Bottom Row: Top Contributors -->
      <article class="bg-light-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col gap-gutter-md">
        <header class="flex items-center justify-between">
          <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">Top Contributors</h2>
          <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">October 2025</span>
        </header>
        <div class="w-full overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="text-light-on-surface-muted">
                <th scope="col" class="py-gutter-sm pr-gutter-md font-body text-body-sm">Member</th>
                <th scope="col" class="py-gutter-sm px-gutter-md font-body text-body-sm">Primary Project</th>
                <th scope="col" class="py-gutter-sm px-gutter-md font-body text-body-sm">Hours Logged</th>
                <th scope="col" class="py-gutter-sm pl-gutter-md font-body text-body-sm">Completion</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-light-outline/40">
              <tr>
                <td class="py-gutter-md pr-gutter-md font-label text-label-lg">Chasity Lester</td>
                <td class="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted">Property Management</td>
                <td class="py-gutter-md px-gutter-md font-body text-body-md tabular-nums">42.5 hrs</td>
                <td class="py-gutter-md pl-gutter-md"><span class="px-gutter-md py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg font-label text-label-sm tabular-nums">96%</span></td>
              </tr>
              <tr>
                <td class="py-gutter-md pr-gutter-md font-label text-label-lg">Virgie Miller</td>
                <td class="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted">NextGen Education</td>
                <td class="py-gutter-md px-gutter-md font-body text-body-md tabular-nums">38.0 hrs</td>
                <td class="py-gutter-md pl-gutter-md"><span class="px-gutter-md py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg font-label text-label-sm tabular-nums">88%</span></td>
              </tr>
              <tr>
                <td class="py-gutter-md pr-gutter-md font-label text-label-lg">Ruben Williams</td>
                <td class="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted">Intelligent Retail</td>
                <td class="py-gutter-md px-gutter-md font-body text-body-md tabular-nums">35.5 hrs</td>
                <td class="py-gutter-md pl-gutter-md"><span class="px-gutter-md py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg font-label text-label-sm tabular-nums">91%</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>
    </main>

    <!-- Right Sidebar (Verbatim Shell) -->
    <aside class="flex flex-col gap-gutter-lg">
      <div class="bg-light-surface rounded-full p-gutter-sm pl-gutter-md flex items-center justify-between gap-gutter-sm border border-light-outline/60">
        <div class="flex items-center gap-gutter-md min-w-0">
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt="Lingkan M." class="w-10 h-10 rounded-full object-cover shrink-0" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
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

      <article class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col gap-gutter-md">
        <header class="flex items-center justify-between">
          <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">Recent Meeting</h2>
          <button type="button" aria-label="Edit recent meeting" class="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-body-md">edit</span>
          </button>
        </header>
        <div class="relative rounded-xl overflow-hidden bg-forest-card text-on-forest-card p-gutter-lg flex flex-col gap-gutter-md">
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrBTS2g5iLXpw4FkthoAjMCghkGbEiwugmWwqCkfyEe1OukVT2lcGjRJkvU83pSY1qoNtCiUar5CrGrN62cqBGlfYmEuxw2h4QTsh3Kh0T56dk_gJnuDFiuLTssM62AmI9h3foipXONIa2JntccvzpFBsgQPzkg3C3TOoDgSsB3PO2e--c3c1Tb2UuR3wbxvGY2FoslnO4SVj9_BTId8kUDwZncOMiAE5LET_w9UY_pmK1-2di2gQFtiCGpR" alt class="absolute inset-0 w-full h-full object-cover opacity-85" data-stitch-original-src="7cc9ffdc760163e3===../../images/bg_green_organic.jpg">
          <div class="relative z-10 flex items-start justify-between gap-gutter-sm">
            <div>
              <h3 data-design-text-token="title-md" class="font-title text-title-md text-light-surface">Design Team</h3>
              <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-surface/80 mt-gutter-xs text-pretty">Discuss of design task for the month!</p>
            </div>
            <div class="flex items-center -space-x-2 shrink-0">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrC2QFB_JUZy3xyet0fZQWD40k_h6DcUOC_qjGAIzlNw0b4md4D9zCQmWLrFZcbAd3GvUyqryndCow9kMZiC0K0-x8HQERPnH55lsnN5z2kMVB_LvDA1s2caa70XbmnPihfvaBA8bWzFYzH7lTKFnleAJCf30mIPa3Jv4N3rM4HA1RAaGfNQT-26Qe9-IoxKy4f0A_g2eFEMpM9Zn6mwXOF2K25GRpVfgu-zRWFBgbdWno8" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="007d9dcf4c03d7da===../../images/avatar_2.jpg">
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

      <article class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex-1 flex flex-col gap-gutter-md">
        <header class="flex items-center justify-between">
          <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">Schedule Meeting</h2>
          <button type="button" aria-label="Add scheduled meeting" class="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-body-md">event_available</span>
          </button>
        </header>
        <div class="flex flex-col gap-gutter-md">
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
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt class="w-6 h-6 rounded-full object-cover border border-charcoal-sidebar" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrC2QFB_JUZy3xyet0fZQWD40k_h6DcUOC_qjGAIzlNw0b4md4D9zCQmWLrFZcbAd3GvUyqryndCow9kMZiC0K0-x8HQERPnH55lsnN5z2kMVB_LvDA1s2caa70XbmnPihfvaBA8bWzFYzH7lTKFnleAJCf30mIPa3Jv4N3rM4HA1RAaGfNQT-26Qe9-IoxKy4f0A_g2eFEMpM9Zn6mwXOF2K25GRpVfgu-zRWFBgbdWno8" alt class="w-6 h-6 rounded-full object-cover border border-charcoal-sidebar" data-stitch-original-src="007d9dcf4c03d7da===../../images/avatar_2.jpg">
                </div>
                <span data-design-text-token="body-sm" class="font-body text-body-sm text-on-charcoal-sidebar/70 tabular-nums">12+ members</span>
              </div>
              <div class="flex items-center gap-gutter-xs">
                <button type="button" aria-label="Confirm" class="w-6 h-6 rounded-full bg-lavender-accent text-on-lavender-accent flex items-center justify-center"><span class="material-symbols-outlined text-body-sm">check</span></button>
                <button type="button" aria-label="Decline" class="w-6 h-6 rounded-full bg-coral-accent text-on-coral-accent flex items-center justify-center"><span class="material-symbols-outlined text-body-sm">close</span></button>
              </div>
            </div>
          </div>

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
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDCIG2yUxFc_1Cb2NxEOWZELmXkGJQLP55xgZzA6TDRgTUx1twje_t2Xh8uHqoSfU33s8RixLA_FzOr0B32vtW4fCA_Eusy7-X9u21VNpxw9ocLV96XaQiIgNNvCnEtJkQrm0FF9h8wTFlwdw-Z8PodamA9gieAfcq_JF0hEfeSyv1APA6RdHCAH2nyP_nvHCQYOM8owce6VjYspx6HOYYIRsKOg_Zw2G8YH_YVD1UaK9U" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="227301a759bb553a===../../images/avatar_3.jpg">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrCYWOUIKCqezW_z_Z0Q4GrS82Jc8UTfA31Va6k05dErwKMYuzi8CgKlyS82V_VWOpy9mXkkbFLo7GSbpiF_T8KqZlCOlwKgWY2V78gqd4lI4EpknqP5hXXn1U4N2S-HWq1O2YWnh25ZnTdKlDXt3SttgKJN7qV8XxJlNjZnAFNfRXizLHoU2a8o-ZlYZa1J_q1g4ncT4u49graKTZtQrDetm9OEQmFWfdScapBaNAvFMFRd" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="fc92e435ce7b1e49===../../images/avatar_4.jpg">
                </div>
                <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted tabular-nums">8+ members</span>
              </div>
              <div class="flex items-center gap-gutter-xs">
                <button type="button" aria-label="Confirm" class="w-6 h-6 rounded-full bg-lavender-accent text-on-lavender-accent flex items-center justify-center"><span class="material-symbols-outlined text-body-sm">check</span></button>
                <button type="button" aria-label="Decline" class="w-6 h-6 rounded-full bg-light-on-surface-muted text-light-surface flex items-center justify-center"><span class="material-symbols-outlined text-body-sm">close</span></button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </aside>

  </div>


</body></html>, <!DOCTYPE html><html lang="en"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TaskHub - Team</title>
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
  </style>
</head>
<body class="min-h-[1024px] bg-light-surface-muted text-light-on-surface font-body antialiased" data-stitch-vh="min-h-[1024px]===min-h-screen">
  <div class="min-h-[1024px] w-full p-gutter-lg grid grid-cols-1 lg:grid-cols-[236px_1fr_316px] gap-gutter-lg" data-stitch-vh="min-h-[1024px]===min-h-screen">

    <!-- Left Sidebar (Verbatim Shell, Team Active) -->
    <aside class="min-h-[1024px] lg:min-h-0 bg-charcoal-sidebar text-on-charcoal-sidebar rounded-2xl p-gutter-lg flex flex-col justify-between gap-gutter-xl" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div class="flex flex-col gap-gutter-xl">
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

        <nav aria-label="Main navigation" class="flex flex-col gap-gutter-xs">
          <a href="../taskhub-dashboard/TaskHubDashboard.html" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-title-md">grid_view</span>
            <span data-design-text-token="body-md" class="font-body text-body-md">Dashboard</span>
          </a>
          <a href="../taskhub-tasks/TaskHubTasks.html" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-title-md">task</span>
            <span data-design-text-token="body-md" class="font-body text-body-md">Task</span>
          </a>
          <a href="../taskhub-calender/TaskHubCalender.html" class="flex items-center justify-between px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="flex items-center gap-gutter-md">
              <span class="material-symbols-outlined text-title-md">calendar_month</span>
              <span data-design-text-token="body-md" class="font-body text-body-md">Calender</span>
            </span>
            <span data-design-text-token="label-sm" class="px-gutter-sm py-gutter-xs rounded-full bg-lavender-accent text-on-lavender-accent font-label text-label-sm">6 New</span>
          </a>
          <a href="../taskhub-analytics/TaskHubAnalytics.html" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar">
            <span class="material-symbols-outlined text-title-md">bar_chart</span>
            <span data-design-text-token="body-md" class="font-body text-body-md">Analytics</span>
          </a>
          <a href="#team" class="flex items-center justify-between px-gutter-md py-gutter-sm rounded-full bg-charcoal-elevated text-on-charcoal-elevated">
            <span class="flex items-center gap-gutter-md">
              <span class="material-symbols-outlined text-title-md text-lime-accent" style="font-variation-settings: &#39;FILL&#39; 1;">group</span>
              <span data-design-text-token="label-lg" class="font-label text-label-lg">Team</span>
            </span>
            <span class="material-symbols-outlined text-body-md text-on-charcoal-elevated/70">arrow_forward</span>
          </a>
        </nav>
      </div>

      <div class="relative rounded-xl overflow-hidden bg-forest-card text-on-forest-card p-gutter-lg text-center flex flex-col items-center gap-gutter-md">
        <img src="https://lh3.googleusercontent.com/aida/ALJJyrBTS2g5iLXpw4FkthoAjMCghkGbEiwugmWwqCkfyEe1OukVT2lcGjRJkvU83pSY1qoNtCiUar5CrGrN62cqBGlfYmEuxw2h4QTsh3Kh0T56dk_gJnuDFiuLTssM62AmI9h3foipXONIa2JntccvzpFBsgQPzkg3C3TOoDgSsB3PO2e--c3c1Tb2UuR3wbxvGY2FoslnO4SVj9_BTId8kUDwZncOMiAE5LET_w9UY_pmK1-2di2gQFtiCGpR" alt class="absolute inset-0 w-full h-full object-cover opacity-80" data-stitch-original-src="7cc9ffdc760163e3===../../images/bg_green_organic.jpg">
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
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt="Team member" class="w-8 h-8 rounded-full object-cover border-2 border-light-surface" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrC2QFB_JUZy3xyet0fZQWD40k_h6DcUOC_qjGAIzlNw0b4md4D9zCQmWLrFZcbAd3GvUyqryndCow9kMZiC0K0-x8HQERPnH55lsnN5z2kMVB_LvDA1s2caa70XbmnPihfvaBA8bWzFYzH7lTKFnleAJCf30mIPa3Jv4N3rM4HA1RAaGfNQT-26Qe9-IoxKy4f0A_g2eFEMpM9Zn6mwXOF2K25GRpVfgu-zRWFBgbdWno8" alt="Team member" class="w-8 h-8 rounded-full object-cover border-2 border-light-surface" data-stitch-original-src="007d9dcf4c03d7da===../../images/avatar_2.jpg">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrDCIG2yUxFc_1Cb2NxEOWZELmXkGJQLP55xgZzA6TDRgTUx1twje_t2Xh8uHqoSfU33s8RixLA_FzOr0B32vtW4fCA_Eusy7-X9u21VNpxw9ocLV96XaQiIgNNvCnEtJkQrm0FF9h8wTFlwdw-Z8PodamA9gieAfcq_JF0hEfeSyv1APA6RdHCAH2nyP_nvHCQYOM8owce6VjYspx6HOYYIRsKOg_Zw2G8YH_YVD1UaK9U" alt="Team member" class="w-8 h-8 rounded-full object-cover border-2 border-light-surface" data-stitch-original-src="227301a759bb553a===../../images/avatar_3.jpg">
          </div>
          <button type="button" aria-label="Invite member" class="w-8 h-8 rounded-full border border-dashed border-light-on-surface-muted/50 text-light-on-surface-muted flex items-center justify-center hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-title-md">add</span>
          </button>
        </div>
      </header>

      <section class="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-xs">
        <div>
          <h1 data-design-text-token="headline-lg" class="font-headline text-headline-lg text-light-on-surface">Team</h1>
          <p data-design-text-token="body-md" class="font-body text-body-md text-light-on-surface-muted">14 collaborators across design, engineering, and product.</p>
        </div>
        <div class="flex items-center gap-gutter-sm">
          <button type="button" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-surface border border-light-outline text-light-on-surface font-label text-label-lg hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">admin_panel_settings</span>
            <span data-design-text-token="label-lg">Manage Roles</span>
          </button>
          <button type="button" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">person_add</span>
            <span data-design-text-token="label-lg">Invite Member</span>
          </button>
        </div>
      </section>

      <!-- 4 Team Summary Cards -->
      <section class="grid grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
        <div class="h-full bg-charcoal-sidebar text-on-charcoal-sidebar rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">14 Members</span>
            <span class="w-3 h-3 rounded-full bg-lime-accent shrink-0"></span>
          </div>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-charcoal-sidebar/70">Active workspace</p>
        </div>
        <div class="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">5 Designers</span>
            <span class="w-3 h-3 rounded-full border border-light-outline shrink-0"></span>
          </div>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">UI / UX &amp; Research</p>
        </div>
        <div class="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">6 Engineers</span>
            <span class="w-3 h-3 rounded-full border border-light-outline shrink-0"></span>
          </div>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Frontend &amp; Platform</p>
        </div>
        <div class="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span data-design-text-token="headline-md" class="font-headline text-headline-md tabular-nums">3 Leads</span>
            <span class="w-3 h-3 rounded-full border border-light-outline shrink-0"></span>
          </div>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Project delivery</p>
        </div>
      </section>

      <!-- Member Directory Grid -->
      <section class="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        <article class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-md">
          <div class="flex items-center justify-between gap-gutter-md">
            <div class="flex items-center gap-gutter-md">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt="Lingkan M." class="w-12 h-12 rounded-full object-cover" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
              <div>
                <h2 data-design-text-token="title-md" class="font-title text-title-md">Lingkan M.</h2>
                <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">UI / UX designer</p>
              </div>
            </div>
            <span data-design-text-token="label-sm" class="px-gutter-md py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg font-label text-label-sm">Lead</span>
          </div>
          <div class="flex flex-col gap-gutter-xs">
            <div class="flex items-center justify-between">
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Workload capacity</span>
              <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">84%</span>
            </div>
            <div class="w-full h-2 rounded-full bg-light-surface-muted overflow-hidden">
              <div class="w-[84%] h-full rounded-full bg-lime-accent"></div>
            </div>
          </div>
        </article>

        <article class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-md">
          <div class="flex items-center justify-between gap-gutter-md">
            <div class="flex items-center gap-gutter-md">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDCIG2yUxFc_1Cb2NxEOWZELmXkGJQLP55xgZzA6TDRgTUx1twje_t2Xh8uHqoSfU33s8RixLA_FzOr0B32vtW4fCA_Eusy7-X9u21VNpxw9ocLV96XaQiIgNNvCnEtJkQrm0FF9h8wTFlwdw-Z8PodamA9gieAfcq_JF0hEfeSyv1APA6RdHCAH2nyP_nvHCQYOM8owce6VjYspx6HOYYIRsKOg_Zw2G8YH_YVD1UaK9U" alt="Chasity Lester" class="w-12 h-12 rounded-full object-cover" data-stitch-original-src="227301a759bb553a===../../images/avatar_3.jpg">
              <div>
                <h2 data-design-text-token="title-md" class="font-title text-title-md">Chasity Lester</h2>
                <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Product Designer</p>
              </div>
            </div>
            <span data-design-text-token="label-sm" class="px-gutter-md py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg font-label text-label-sm">Active</span>
          </div>
          <div class="flex flex-col gap-gutter-xs">
            <div class="flex items-center justify-between">
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Property Management</span>
              <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">72%</span>
            </div>
            <div class="w-full h-2 rounded-full bg-light-surface-muted overflow-hidden">
              <div class="w-[72%] h-full rounded-full bg-lavender-accent"></div>
            </div>
          </div>
        </article>

        <article class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-md">
          <div class="flex items-center justify-between gap-gutter-md">
            <div class="flex items-center gap-gutter-md">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrC2QFB_JUZy3xyet0fZQWD40k_h6DcUOC_qjGAIzlNw0b4md4D9zCQmWLrFZcbAd3GvUyqryndCow9kMZiC0K0-x8HQERPnH55lsnN5z2kMVB_LvDA1s2caa70XbmnPihfvaBA8bWzFYzH7lTKFnleAJCf30mIPa3Jv4N3rM4HA1RAaGfNQT-26Qe9-IoxKy4f0A_g2eFEMpM9Zn6mwXOF2K25GRpVfgu-zRWFBgbdWno8" alt="Virgie Miller" class="w-12 h-12 rounded-full object-cover" data-stitch-original-src="007d9dcf4c03d7da===../../images/avatar_2.jpg">
              <div>
                <h2 data-design-text-token="title-md" class="font-title text-title-md">Virgie Miller</h2>
                <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">UX Researcher</p>
              </div>
            </div>
            <span data-design-text-token="label-sm" class="px-gutter-md py-gutter-xs rounded-full bg-status-pending-bg text-on-status-pending-bg font-label text-label-sm">In Review</span>
          </div>
          <div class="flex flex-col gap-gutter-xs">
            <div class="flex items-center justify-between">
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">NextGen Education</span>
              <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">65%</span>
            </div>
            <div class="w-full h-2 rounded-full bg-light-surface-muted overflow-hidden">
              <div class="w-[65%] h-full rounded-full bg-coral-accent"></div>
            </div>
          </div>
        </article>

        <article class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-md">
          <div class="flex items-center justify-between gap-gutter-md">
            <div class="flex items-center gap-gutter-md">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrCYWOUIKCqezW_z_Z0Q4GrS82Jc8UTfA31Va6k05dErwKMYuzi8CgKlyS82V_VWOpy9mXkkbFLo7GSbpiF_T8KqZlCOlwKgWY2V78gqd4lI4EpknqP5hXXn1U4N2S-HWq1O2YWnh25ZnTdKlDXt3SttgKJN7qV8XxJlNjZnAFNfRXizLHoU2a8o-ZlYZa1J_q1g4ncT4u49graKTZtQrDetm9OEQmFWfdScapBaNAvFMFRd" alt="Ruben Williams" class="w-12 h-12 rounded-full object-cover" data-stitch-original-src="fc92e435ce7b1e49===../../images/avatar_4.jpg">
              <div>
                <h2 data-design-text-token="title-md" class="font-title text-title-md">Ruben Williams</h2>
                <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Frontend Engineer</p>
              </div>
            </div>
            <span data-design-text-token="label-sm" class="px-gutter-md py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg font-label text-label-sm">Active</span>
          </div>
          <div class="flex flex-col gap-gutter-xs">
            <div class="flex items-center justify-between">
              <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted">Intelligent Retail</span>
              <span data-design-text-token="label-sm" class="font-label text-label-sm tabular-nums">78%</span>
            </div>
            <div class="w-full h-2 rounded-full bg-light-surface-muted overflow-hidden">
              <div class="w-[78%] h-full rounded-full bg-lime-accent"></div>
            </div>
          </div>
        </article>
      </section>
    </main>

    <!-- Right Sidebar (Verbatim Shell) -->
    <aside class="flex flex-col gap-gutter-lg">
      <div class="bg-light-surface rounded-full p-gutter-sm pl-gutter-md flex items-center justify-between gap-gutter-sm border border-light-outline/60">
        <div class="flex items-center gap-gutter-md min-w-0">
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt="Lingkan M." class="w-10 h-10 rounded-full object-cover shrink-0" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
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

      <article class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col gap-gutter-md">
        <header class="flex items-center justify-between">
          <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">Recent Meeting</h2>
          <button type="button" aria-label="Edit recent meeting" class="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-body-md">edit</span>
          </button>
        </header>
        <div class="relative rounded-xl overflow-hidden bg-forest-card text-on-forest-card p-gutter-lg flex flex-col gap-gutter-md">
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrBTS2g5iLXpw4FkthoAjMCghkGbEiwugmWwqCkfyEe1OukVT2lcGjRJkvU83pSY1qoNtCiUar5CrGrN62cqBGlfYmEuxw2h4QTsh3Kh0T56dk_gJnuDFiuLTssM62AmI9h3foipXONIa2JntccvzpFBsgQPzkg3C3TOoDgSsB3PO2e--c3c1Tb2UuR3wbxvGY2FoslnO4SVj9_BTId8kUDwZncOMiAE5LET_w9UY_pmK1-2di2gQFtiCGpR" alt class="absolute inset-0 w-full h-full object-cover opacity-85" data-stitch-original-src="7cc9ffdc760163e3===../../images/bg_green_organic.jpg">
          <div class="relative z-10 flex items-start justify-between gap-gutter-sm">
            <div>
              <h3 data-design-text-token="title-md" class="font-title text-title-md text-light-surface">Design Team</h3>
              <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-surface/80 mt-gutter-xs text-pretty">Discuss of design task for the month!</p>
            </div>
            <div class="flex items-center -space-x-2 shrink-0">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrC2QFB_JUZy3xyet0fZQWD40k_h6DcUOC_qjGAIzlNw0b4md4D9zCQmWLrFZcbAd3GvUyqryndCow9kMZiC0K0-x8HQERPnH55lsnN5z2kMVB_LvDA1s2caa70XbmnPihfvaBA8bWzFYzH7lTKFnleAJCf30mIPa3Jv4N3rM4HA1RAaGfNQT-26Qe9-IoxKy4f0A_g2eFEMpM9Zn6mwXOF2K25GRpVfgu-zRWFBgbdWno8" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="007d9dcf4c03d7da===../../images/avatar_2.jpg">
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

      <article class="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex-1 flex flex-col gap-gutter-md">
        <header class="flex items-center justify-between">
          <h2 data-design-text-token="headline-md" class="font-headline text-headline-md">Schedule Meeting</h2>
          <button type="button" aria-label="Add scheduled meeting" class="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted">
            <span class="material-symbols-outlined text-body-md">event_available</span>
          </button>
        </header>
        <div class="flex flex-col gap-gutter-md">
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
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDWBbMlO2e6uC-4WPITVhmshHEVIScy-ZuIOINkChgLNkW7wsXoQYVbYrjRQb1VkJGIZ78xF2YqDe5aAxqebn0_p0p4Dk79ML2nKqYQIjaCMSP8nkjqc_1kZQA-So6MwQ6PF1td9KbtfQYheP2Hx6q1hXx7w84-WZfgBDORlESL-uJ4YCD0pn4gF75_F6qPXQJ8Tf6dyuT7EfTSIvEg3cqRqU2yUAvBXUtoA1EFTcfExIIA" alt class="w-6 h-6 rounded-full object-cover border border-charcoal-sidebar" data-stitch-original-src="af60568cc65f6851===../../images/avatar_1.jpg">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrC2QFB_JUZy3xyet0fZQWD40k_h6DcUOC_qjGAIzlNw0b4md4D9zCQmWLrFZcbAd3GvUyqryndCow9kMZiC0K0-x8HQERPnH55lsnN5z2kMVB_LvDA1s2caa70XbmnPihfvaBA8bWzFYzH7lTKFnleAJCf30mIPa3Jv4N3rM4HA1RAaGfNQT-26Qe9-IoxKy4f0A_g2eFEMpM9Zn6mwXOF2K25GRpVfgu-zRWFBgbdWno8" alt class="w-6 h-6 rounded-full object-cover border border-charcoal-sidebar" data-stitch-original-src="007d9dcf4c03d7da===../../images/avatar_2.jpg">
                </div>
                <span data-design-text-token="body-sm" class="font-body text-body-sm text-on-charcoal-sidebar/70 tabular-nums">12+ members</span>
              </div>
              <div class="flex items-center gap-gutter-xs">
                <button type="button" aria-label="Confirm" class="w-6 h-6 rounded-full bg-lavender-accent text-on-lavender-accent flex items-center justify-center"><span class="material-symbols-outlined text-body-sm">check</span></button>
                <button type="button" aria-label="Decline" class="w-6 h-6 rounded-full bg-coral-accent text-on-coral-accent flex items-center justify-center"><span class="material-symbols-outlined text-body-sm">close</span></button>
              </div>
            </div>
          </div>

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
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDCIG2yUxFc_1Cb2NxEOWZELmXkGJQLP55xgZzA6TDRgTUx1twje_t2Xh8uHqoSfU33s8RixLA_FzOr0B32vtW4fCA_Eusy7-X9u21VNpxw9ocLV96XaQiIgNNvCnEtJkQrm0FF9h8wTFlwdw-Z8PodamA9gieAfcq_JF0hEfeSyv1APA6RdHCAH2nyP_nvHCQYOM8owce6VjYspx6HOYYIRsKOg_Zw2G8YH_YVD1UaK9U" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="227301a759bb553a===../../images/avatar_3.jpg">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrCYWOUIKCqezW_z_Z0Q4GrS82Jc8UTfA31Va6k05dErwKMYuzi8CgKlyS82V_VWOpy9mXkkbFLo7GSbpiF_T8KqZlCOlwKgWY2V78gqd4lI4EpknqP5hXXn1U4N2S-HWq1O2YWnh25ZnTdKlDXt3SttgKJN7qV8XxJlNjZnAFNfRXizLHoU2a8o-ZlYZa1J_q1g4ncT4u49graKTZtQrDetm9OEQmFWfdScapBaNAvFMFRd" alt class="w-6 h-6 rounded-full object-cover border border-light-surface" data-stitch-original-src="fc92e435ce7b1e49===../../images/avatar_4.jpg">
                </div>
                <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-muted tabular-nums">8+ members</span>
              </div>
              <div class="flex items-center gap-gutter-xs">
                <button type="button" aria-label="Confirm" class="w-6 h-6 rounded-full bg-lavender-accent text-on-lavender-accent flex items-center justify-center"><span class="material-symbols-outlined text-body-sm">check</span></button>
                <button type="button" aria-label="Decline" class="w-6 h-6 rounded-full bg-light-on-surface-muted text-light-surface flex items-center justify-center"><span class="material-symbols-outlined text-body-sm">close</span></button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </aside>

  </div>


</body></html>
