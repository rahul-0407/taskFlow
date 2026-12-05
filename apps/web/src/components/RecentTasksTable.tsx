import { Link } from "react-router-dom";
import type { TaskDto } from "@taskflow/shared";
import {
  ActiveTimerElapsedText,
  useActiveTimer,
} from "../features/timer/ActiveTimerContext";
import {
  formatCompactDuration,
  formatShortDate,
} from "../lib/formatDuration";
import { StatusBadge } from "./StatusBadge";

interface RecentTasksTableProps {
  tasks: TaskDto[];
  isLoading?: boolean;
  onCreateTask?: () => void;
}

export function RecentTasksTable({
  tasks,
  isLoading = false,
  onCreateTask,
}: RecentTasksTableProps) {
  const {
    activeTimer,
    isStarting,
    isStopping,
    startTimer,
    stopTimer,
  } = useActiveTimer();

  return (
    <article className="bg-light-surface text-light-on-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col gap-gutter-md">
      <header className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h2 className="font-headline text-headline-md">Recent Tasks</h2>
          <p className="font-body text-body-sm text-light-on-surface-muted">
            Sorted by most recently updated
          </p>
        </div>
        <Link
          to="/tasks"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-light-outline text-light-on-surface font-label text-label-sm hover:bg-light-surface-muted"
        >
          <span>View All Tasks</span>
          <span className="material-symbols-outlined text-body-md">
            arrow_forward
          </span>
        </Link>
      </header>

      {isLoading ? (
        <div className="flex flex-col gap-gutter-sm">
          {[1, 2, 3].map((row) => (
            <div
              key={row}
              className="h-12 rounded-lg bg-light-surface-muted animate-pulse"
            />
          ))}
        </div>
      ) : tasks.length === 0 ? (
        <div className="rounded-lg bg-light-surface-muted/60 p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-headline-lg text-light-on-surface-muted">
            task_alt
          </span>
          <p className="font-body text-body-md text-light-on-surface-muted">
            You haven&apos;t created any tasks yet.
          </p>
          {onCreateTask ? (
            <button
              type="button"
              onClick={onCreateTask}
              className="inline-flex items-center gap-1 px-gutter-lg py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-90"
            >
              <span className="material-symbols-outlined text-body-md">add</span>
              <span>Create First Task</span>
            </button>
          ) : null}
        </div>
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-light-on-surface-muted border-b border-light-outline/60">
                <th scope="col" className="py-gutter-sm pr-gutter-md font-body text-body-sm">
                  Task
                </th>
                <th scope="col" className="py-gutter-sm px-gutter-md font-body text-body-sm">
                  Status
                </th>
                <th scope="col" className="py-gutter-sm px-gutter-md font-body text-body-sm">
                  Tracked
                </th>
                <th scope="col" className="py-gutter-sm px-gutter-md font-body text-body-sm">
                  Updated
                </th>
                <th scope="col" className="py-gutter-sm pl-gutter-md font-body text-body-sm text-right">
                  Timer
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline/40">
              {tasks.map((task) => {
                const isThisActive = activeTimer?.taskId === task.id;
                const isAnotherActive = activeTimer !== null && !isThisActive;
                const isCompleted = task.status === "COMPLETED";
                const canStart =
                  !isThisActive &&
                  !isAnotherActive &&
                  !isCompleted &&
                  !isStarting;

                return (
                  <tr key={task.id}>
                    <td className="py-gutter-md pr-gutter-md">
                      <Link
                        to={`/tasks/${task.id}`}
                        className="font-label text-label-lg text-light-on-surface hover:underline"
                      >
                        {task.title}
                      </Link>
                    </td>
                    <td className="py-gutter-md px-gutter-md">
                      <StatusBadge status={task.status} />
                    </td>
                    <td className="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface tabular-nums">
                      {isThisActive ? (
                        <ActiveTimerElapsedText />
                      ) : (
                        formatCompactDuration(task.totalSeconds)
                      )}
                    </td>
                    <td className="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted tabular-nums">
                      {formatShortDate(task.updatedAt)}
                    </td>
                    <td className="py-gutter-md pl-gutter-md text-right">
                      {isThisActive ? (
                        <button
                          type="button"
                          disabled={isStopping}
                          onClick={() => void stopTimer(task.id)}
                          className="inline-flex items-center gap-1 px-gutter-md py-1 rounded-full bg-lime-accent text-on-lime-accent font-label text-label-sm hover:opacity-90 disabled:opacity-60"
                        >
                          <span
                            className="material-symbols-outlined text-body-md"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            stop_circle
                          </span>
                          <span>{isStopping ? "..." : "Stop"}</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={!canStart}
                          onClick={() => void startTimer(task.id)}
                          className="inline-flex items-center gap-1 px-gutter-md py-1 rounded-full bg-charcoal-sidebar text-on-charcoal-sidebar font-label text-label-sm hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <span
                            className="material-symbols-outlined text-body-md"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            play_arrow
                          </span>
                          <span>Start</span>
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </article>
  );
}
