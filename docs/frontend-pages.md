# TaskFlow Frontend Page Inventory

## Integrated Pages & Routes

| Page | Route | Page Component | Main Components Used | Data Source |
| --- | --- | --- | --- | --- |
| Dashboard | `/` | `apps/web/src/pages/DashboardPage.tsx` | `DashboardLayout`, `TopBar`, `KpiCards`, `ProjectAnalyticsCard`, `TaskProgressCard`, `CollaborationTable` | Static mock data (`apps/web/src/data/mockData.ts`) |
| Task | `/tasks` | `apps/web/src/pages/TasksPage.tsx` | `DashboardLayout`, `TopBar`, 4 summary KPI cards, 3-column Kanban board (`Pending`, `In Progress`, `Completed`) | Static mock data |
| Calender | `/calendar` | `apps/web/src/pages/CalendarPage.tsx` | `DashboardLayout`, `TopBar`, 3-week calendar grid, Month/Week/Day view switcher | Static mock data |
| Analytics | `/analytics` | `apps/web/src/pages/AnalyticsPage.tsx` | `DashboardLayout`, `TopBar`, 4 KPI cards, `Weekly Velocity` bar chart, `Task Distribution` SVG donut chart, `Top Contributors` table | Static mock data |
| Team | `/team` | `apps/web/src/pages/TeamPage.tsx` | `DashboardLayout`, `TopBar`, 4 team summary cards, 2-column member directory grid | Static mock data |

## Shared Components

- `apps/web/src/layouts/DashboardLayout.tsx`: 3-column responsive shell (`Sidebar`, `main`, `RightSidebar`).
- `apps/web/src/components/Sidebar.tsx`: Brand header, React Router `NavLink` navigation with active highlighting, `Go Premium` promo card, and footer links.
- `apps/web/src/components/TopBar.tsx`: Search bar, voice button, team avatar stack, and invite button.
- `apps/web/src/components/RightSidebar.tsx`: User profile header (`Lingkan M.`), `Recent Meeting` card, and `Schedule Meeting` cards.

## Frontend-Only Interactions

- **Sidebar Navigation**: Client-side routing via `react-router-dom` `NavLink` across `/`, `/tasks`, `/calendar`, `/analytics`, and `/team` with active item highlighting and `document.title` updates.
- **Task Board Filter (`TasksPage`)**: Clicking `Filter Tasks` cycles the visible Kanban columns (`ALL` -> `PENDING` -> `IN_PROGRESS` -> `COMPLETED`) in local React state.
- **Calendar View Switcher (`CalendarPage`)**: Clicking `Month`, `Week`, or `Day` toggles the active pill in local React state.

## Pages & Features Still Needing Backend Integration

- **Dashboard (`/`)**: KPI counts, Gantt timeline, Task Progress bars, and Collaboration table currently use hardcoded values and should be wired to `/api/tasks` and `/api/summary`.
- **Tasks (`/tasks`)**: Summary counts and Kanban cards currently use hardcoded mock items and should be wired to `/api/tasks` CRUD endpoints.
- **Analytics (`/analytics`)**: Velocity chart, distribution donut, and contributor hours logged currently use static data and should be wired to `/api/summary` / `/api/timer`.
- **Team (`/team`)** & **Calendar (`/calendar`)**: Currently static demo views.

## Assignment Requirements Not Covered by Supplied Pages

The following assignment requirements are **not present** in the supplied demo HTML pages:

1. **Authentication Screens**: No `/login` or `/signup` pages/forms (only a static `#logout` link in `Sidebar`).
2. **Task Creation & Editing Forms/Modals**: `Add Project`, `New Task`, `Add Task`, and `+` buttons have no forms or modals yet.
3. **Task Deletion**: No delete action or confirmation UI.
4. **Interactive Task Status Management**: No status update controls or drag-and-drop wired to state/API.
5. **Timer Start/Stop Interface**: No active timer widget, start/stop controls, or elapsed-time counter.
6. **AI-Assisted Natural Language Task Creation**: No natural-language input/prompt UI.
