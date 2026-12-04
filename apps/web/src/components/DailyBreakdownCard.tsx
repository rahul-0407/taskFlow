import { Link } from "react-router-dom";
import type { DailySummaryTaskBreakdownItem } from "@taskflow/shared";
import { formatCompactDuration } from "../lib/formatDuration";
import { StatusBadge } from "./StatusBadge";

interface DailyBreakdownCardProps {
  tasksWorkedOn: DailySummaryTaskBreakdownItem[];
  totalTrackedSeconds: number;
  dateLabel: string;
  isLoading?: boolean;
}

export function DailyBreakdownCard({
  tasksWorkedOn,
  totalTrackedSeconds,
  dateLabel,
  isLoading = false,
}: DailyBreakdownCardProps) {
  if (isLoading) {
    return (
      <article className="h-full bg-light-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col gap-gutter-md">
        <div className="h-6 w-44 rounded bg-light-surface-muted animate-pulse" />
        <div className="h-12 rounded-lg bg-light-surface-muted animate-pulse" />
        <div className="h-12 rounded-lg bg-light-surface-muted animate-pulse" />
      </article>
    );
  }

  return (
    <article className="h-full bg-light-surface text-light-on-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col justify-between gap-gutter-lg">
      <header className="flex items-start justify-between gap-gutter-md">
        <div>
          <h2 className="font-headline text-headline-md">
            Today&apos;s Activity Breakdown
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-muted tabular-nums">
            {dateLabel} · {formatCompactDuration(totalTrackedSeconds)} total
          </p>
        </div>
        <Link
          to="/tasks"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-light-outline text-light-on-surface font-label text-label-sm hover:bg-light-surface-muted"
        >
          <span>All Tasks</span>
          <span className="material-symbols-outlined text-body-md">
            arrow_forward
          </span>
        </Link>
      </header>

      {tasksWorkedOn.length === 0 ? (
        <div className="rounded-lg bg-light-surface-muted/60 p-gutter-xl text-center flex flex-col items-center gap-gutter-sm my-auto">
          <span className="material-symbols-outlined text-headline-lg text-light-on-surface-muted">
            hourglass_empty
          </span>
          <p className="font-body text-body-md text-light-on-surface-muted">
            No time tracked today yet. Start a timer on a task to see your
            breakdown here.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-gutter-md">
          {tasksWorkedOn.map((item) => {
            const pct =
              totalTrackedSeconds > 0
                ? Math.max(
                    4,
                    Math.round((item.trackedSeconds / totalTrackedSeconds) * 100)
                  )
                : 0;

            return (
              <div key={item.taskId} className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <Link
                      to={`/tasks/${item.taskId}`}
                      className="font-label text-label-lg text-light-on-surface truncate hover:underline"
                    >
                      {item.title}
                    </Link>
                    <StatusBadge status={item.status} />
                  </div>
                  <span className="font-label text-label-sm text-light-on-surface tabular-nums shrink-0">
                    {formatCompactDuration(item.trackedSeconds)}
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-light-surface-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-lime-accent transition-all duration-state-change"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </article>
  );
}
