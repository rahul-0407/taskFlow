import { Link } from "react-router-dom";
import type { DailySummaryDto } from "@taskflow/shared";
import { useAuth } from "../features/auth/AuthContext";
import { formatCompactDuration, getBrowserTimeZone } from "../lib/formatDuration";
import { StatusBadge } from "./StatusBadge";

interface RightSidebarProps {
  summary?: DailySummaryDto | null;
  onCreateTask?: () => void;
}

export function RightSidebar({ summary, onCreateTask }: RightSidebarProps) {
  const { user } = useAuth();
  const timeZone = summary?.timezone ?? getBrowserTimeZone();

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "TF";

  const focusTasks = summary
    ? [
        ...summary.tasksByStatus.inProgress,
        ...summary.tasksByStatus.pending,
      ].slice(0, 4)
    : [];

  return (
    <aside className="flex flex-col gap-gutter-lg">
      {/* User Profile Card */}
      <div className="bg-light-surface rounded-full p-gutter-sm pl-gutter-md flex items-center justify-between gap-gutter-sm border border-light-outline/60">
        <div className="flex items-center gap-gutter-md min-w-0">
          <span className="w-10 h-10 rounded-full bg-charcoal-sidebar text-lime-accent font-label text-label-lg flex items-center justify-center shrink-0">
            {initials}
          </span>
          <div className="min-w-0">
            <p className="font-label text-label-lg truncate">
              {user?.name ?? "TaskFlow User"}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-muted truncate">
              {user?.email ?? ""}
            </p>
          </div>
        </div>
      </div>

      {/* Today's Context & Quick Create */}
      <article className="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between">
          <h2 className="font-headline text-headline-md">Today&apos;s Focus</h2>
          <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-muted text-light-on-surface-muted font-label text-label-sm">
            {timeZone}
          </span>
        </header>

        <div className="rounded-xl bg-charcoal-sidebar text-on-charcoal-sidebar p-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm text-lime-accent uppercase tracking-wider">
            Daily Summary
          </span>
          <p className="font-headline text-headline-lg tabular-nums">
            {summary
              ? formatCompactDuration(summary.totalTrackedSeconds)
              : "—"}
          </p>
          <p className="font-body text-body-sm text-on-charcoal-sidebar/75">
            {summary
              ? `${summary.completedTodayCount} completed · ${summary.tasksWorkedOnCount} worked on today`
              : "Loading today's summary..."}
          </p>
          {onCreateTask ? (
            <button
              type="button"
              onClick={onCreateTask}
              className="mt-gutter-xs w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-lime-accent text-on-lime-accent font-label text-label-lg hover:opacity-90"
            >
              <span className="material-symbols-outlined text-title-md">add</span>
              <span>New Task</span>
            </button>
          ) : null}
        </div>
      </article>

      {/* Open Tasks Queue */}
      <article className="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex-1 flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between">
          <h2 className="font-headline text-headline-md">Up Next</h2>
          <Link
            to="/tasks"
            className="font-label text-label-sm text-light-on-surface-muted hover:text-light-on-surface"
          >
            Kanban →
          </Link>
        </header>

        {focusTasks.length === 0 ? (
          <p className="font-body text-body-sm text-light-on-surface-muted">
            No pending or in-progress tasks.
          </p>
        ) : (
          <div className="flex flex-col gap-gutter-sm">
            {focusTasks.map((task) => (
              <Link
                key={task.id}
                to={`/tasks/${task.id}`}
                className="rounded-lg bg-light-surface-muted p-gutter-md flex flex-col gap-gutter-xs hover:border-light-outline border border-transparent transition-colors duration-state-change"
              >
                <div className="flex items-center justify-between gap-gutter-xs">
                  <StatusBadge status={task.status} />
                  <span className="font-body text-body-sm text-light-on-surface-muted tabular-nums">
                    {formatCompactDuration(task.totalSeconds)}
                  </span>
                </div>
                <p className="font-label text-label-lg text-light-on-surface truncate">
                  {task.title}
                </p>
              </Link>
            ))}
          </div>
        )}
      </article>
    </aside>
  );
}
