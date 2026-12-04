import type { DailySummaryDto } from "@taskflow/shared";
import { formatCompactDuration } from "../lib/formatDuration";

interface KpiCardsProps {
  summary: DailySummaryDto | null;
  isLoading?: boolean;
}

export function KpiCards({ summary, isLoading = false }: KpiCardsProps) {
  if (isLoading) {
    return (
      <section className="grid grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
        {[1, 2, 3, 4].map((idx) => (
          <div
            key={idx}
            className="h-24 rounded-lg bg-light-surface border border-light-outline/60 p-gutter-lg animate-pulse"
          />
        ))}
      </section>
    );
  }

  if (!summary) {
    return null;
  }

  const openTasksCount = summary.counts.pending + summary.counts.inProgress;

  return (
    <section className="grid grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
      <div className="h-full bg-charcoal-sidebar text-on-charcoal-sidebar rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-headline text-headline-md tabular-nums">
            {formatCompactDuration(summary.totalTrackedSeconds)}
          </span>
          <span className="w-3 h-3 rounded-full bg-lime-accent shrink-0" />
        </div>
        <p className="font-body text-body-sm text-on-charcoal-sidebar/70">
          Tracked today
        </p>
      </div>

      <div className="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-headline text-headline-md tabular-nums">
            {summary.tasksWorkedOnCount}{" "}
            {summary.tasksWorkedOnCount === 1 ? "Task" : "Tasks"}
          </span>
          <span className="w-3 h-3 rounded-full bg-lavender-accent shrink-0" />
        </div>
        <p className="font-body text-body-sm text-light-on-surface-muted">
          Worked on today
        </p>
      </div>

      <div className="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-headline text-headline-md tabular-nums">
            {summary.completedTodayCount}{" "}
            {summary.completedTodayCount === 1 ? "Task" : "Tasks"}
          </span>
          <span className="w-3 h-3 rounded-full bg-lime-accent/70 shrink-0" />
        </div>
        <p className="font-body text-body-sm text-light-on-surface-muted">
          Completed today
        </p>
      </div>

      <div className="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-headline text-headline-md tabular-nums">
            {openTasksCount} {openTasksCount === 1 ? "Task" : "Tasks"}
          </span>
          <span className="w-3 h-3 rounded-full bg-coral-accent shrink-0" />
        </div>
        <p className="font-body text-body-sm text-light-on-surface-muted tabular-nums">
          {summary.counts.pending} pending · {summary.counts.inProgress} active
        </p>
      </div>
    </section>
  );
}
