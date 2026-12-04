import { Link } from "react-router-dom";
import type { PaginationMeta, TimeLogDto } from "@taskflow/shared";
import {
  formatCompactDuration,
  formatShortDate,
  formatTimeOfDay,
} from "../lib/formatDuration";

interface TimeLogTableProps {
  logs: TimeLogDto[];
  meta?: PaginationMeta | null;
  isLoading?: boolean;
  showTaskColumn?: boolean;
  onPageChange?: (page: number) => void;
  emptyMessage?: string;
}

export function TimeLogTable({
  logs,
  meta,
  isLoading = false,
  showTaskColumn = false,
  onPageChange,
  emptyMessage = "No time logs recorded yet.",
}: TimeLogTableProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-gutter-sm py-gutter-md">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-10 rounded-lg bg-light-surface-muted animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="rounded-lg bg-light-surface-muted/60 p-gutter-xl text-center flex flex-col items-center gap-gutter-xs">
        <span className="material-symbols-outlined text-headline-lg text-light-on-surface-muted">
          history
        </span>
        <p className="font-body text-body-md text-light-on-surface-muted">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-gutter-md">
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-light-on-surface-muted border-b border-light-outline/60">
              {showTaskColumn ? (
                <th
                  scope="col"
                  className="py-gutter-sm pr-gutter-md font-body text-body-sm"
                >
                  Task
                </th>
              ) : null}
              <th
                scope="col"
                className={`py-gutter-sm ${showTaskColumn ? "px-gutter-md" : "pr-gutter-md"} font-body text-body-sm`}
              >
                Date
              </th>
              <th
                scope="col"
                className="py-gutter-sm px-gutter-md font-body text-body-sm"
              >
                Start Time
              </th>
              <th
                scope="col"
                className="py-gutter-sm px-gutter-md font-body text-body-sm"
              >
                End Time
              </th>
              <th
                scope="col"
                className="py-gutter-sm pl-gutter-md font-body text-body-sm"
              >
                Duration
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline/40">
            {logs.map((log) => {
              const isActive = log.endTime === null;
              return (
                <tr key={log.id}>
                  {showTaskColumn ? (
                    <td className="py-gutter-md pr-gutter-md">
                      <Link
                        to={`/tasks/${log.taskId}`}
                        className="font-label text-label-lg text-light-on-surface hover:underline"
                      >
                        {log.taskTitle ?? "Untitled Task"}
                      </Link>
                    </td>
                  ) : null}
                  <td
                    className={`py-gutter-md ${showTaskColumn ? "px-gutter-md" : "pr-gutter-md"} font-body text-body-md text-light-on-surface tabular-nums`}
                  >
                    {formatShortDate(log.startTime)}
                  </td>
                  <td className="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted tabular-nums">
                    {formatTimeOfDay(log.startTime)}
                  </td>
                  <td className="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted tabular-nums">
                    {isActive ? (
                      <span className="inline-flex items-center gap-1 px-gutter-sm py-0.5 rounded-full bg-status-completed-bg text-on-status-completed-bg font-label text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-on-status-completed-bg animate-pulse" />
                        <span>Running</span>
                      </span>
                    ) : (
                      formatTimeOfDay(log.endTime!)
                    )}
                  </td>
                  <td className="py-gutter-md pl-gutter-md font-label text-label-lg text-light-on-surface tabular-nums">
                    {isActive
                      ? "Active"
                      : formatCompactDuration(log.duration ?? 0)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {meta && meta.totalPages > 1 && onPageChange ? (
        <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline/40">
          <span className="font-body text-body-sm text-light-on-surface-muted tabular-nums">
            Page {meta.page} of {meta.totalPages} ({meta.total} total)
          </span>
          <div className="flex items-center gap-gutter-xs">
            <button
              type="button"
              disabled={meta.page <= 1}
              onClick={() => onPageChange(meta.page - 1)}
              className="px-gutter-md py-gutter-xs rounded-full border border-light-outline font-label text-label-sm hover:bg-light-surface-muted disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={meta.page >= meta.totalPages}
              onClick={() => onPageChange(meta.page + 1)}
              className="px-gutter-md py-gutter-xs rounded-full border border-light-outline font-label text-label-sm hover:bg-light-surface-muted disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
