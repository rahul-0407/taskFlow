import { CollaborationTable } from "../components/CollaborationTable";
import { KpiCards } from "../components/KpiCards";
import { ProjectAnalyticsCard } from "../components/ProjectAnalyticsCard";
import { TaskProgressCard } from "../components/TaskProgressCard";
import { TopBar } from "../components/TopBar";
import { DashboardLayout } from "../layouts/DashboardLayout";

export function DashboardPage() {
  return (
    <DashboardLayout>
      <TopBar />

      {/* Page Title & Actions */}
      <section className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-xs">
        <div>
          <h1
            data-design-text-token="headline-lg"
            className="font-headline text-headline-lg text-light-on-surface"
          >
            Dashboard
          </h1>
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-light-on-surface-muted"
          >
            Hello Lingkan, welcome to task management!
          </p>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <button
            data-component-id="button-with-icon"
            data-component-type="button"
            data-component-variant="with-icon"
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-surface border border-light-outline text-light-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-muted"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              download
            </span>
            <span data-design-text-token="label-lg">Import Data</span>
          </button>
          <button
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              add
            </span>
            <span data-design-text-token="label-lg">Add Project</span>
          </button>
        </div>
      </section>

      <KpiCards />

      {/* Middle Row: Project Analytics & Task Progress */}
      <section className="grid grid-cols-1 xl:grid-cols-[1.45fr_1fr] gap-gutter-lg items-stretch">
        <ProjectAnalyticsCard />
        <TaskProgressCard />
      </section>

      <CollaborationTable />
    </DashboardLayout>
  );
}
