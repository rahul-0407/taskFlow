interface StatusSummaryCardProps {
  counts: {
    pending: number;
    inProgress: number;
    completed: number;
  } | null;
  isLoading?: boolean;
}

export function StatusSummaryCard({
  counts,
  isLoading = false,
}: StatusSummaryCardProps) {
  if (isLoading) {
    return (
      <article className="h-full bg-light-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col gap-gutter-md">
        <div className="h-6 w-36 rounded bg-light-surface-muted animate-pulse" />
        <div className="h-28 rounded-lg bg-light-surface-muted animate-pulse" />
      </article>
    );
  }

  if (!counts) {
    return null;
  }

  const total = counts.pending + counts.inProgress + counts.completed;
  const completionRate =
    total > 0 ? Math.round((counts.completed / total) * 100) : 0;

  const rows = [
    {
      label: "Completed",
      count: counts.completed,
      barClass: "bg-lime-accent",
    },
    {
      label: "In Progress",
      count: counts.inProgress,
      barClass: "bg-lavender-accent",
    },
    {
      label: "Pending",
      count: counts.pending,
      barClass: "bg-coral-accent",
    },
  ];

  return (
    <article className="h-full bg-light-surface text-light-on-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col justify-between gap-gutter-md">
      <header className="flex items-start justify-between gap-gutter-md">
        <div>
          <h2 className="font-headline text-headline-md">Task Status</h2>
          <p className="font-body text-body-sm text-light-on-surface-muted tabular-nums">
            {total} total {total === 1 ? "task" : "tasks"}
          </p>
        </div>
        <div className="text-right">
          <p className="font-headline text-headline-lg tabular-nums">
            {completionRate}%
          </p>
          <p className="font-body text-body-sm text-light-on-surface-muted">
            Completion rate
          </p>
        </div>
      </header>

      <div className="flex flex-col gap-gutter-md">
        {rows.map((row) => {
          const pct = total > 0 ? Math.round((row.count / total) * 100) : 0;
          return (
            <div key={row.label} className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface">
                  {row.label}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-muted tabular-nums">
                  {row.count} ({pct}%)
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-light-surface-muted overflow-hidden">
                <div
                  className={`h-full rounded-full ${row.barClass}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}
