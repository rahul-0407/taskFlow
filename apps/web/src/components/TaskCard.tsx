import { Link } from "react-router-dom";
import type { TaskDto, TaskStatusType } from "@taskflow/shared";
import { useActiveTimer } from "../features/timer/ActiveTimerContext";
import {
  formatCompactDuration,
  formatElapsedHHMMSS,
  formatShortDate,
} from "../lib/formatDuration";
import { StatusBadge } from "./StatusBadge";

interface TaskCardProps {
  task: TaskDto;
  isUpdatingStatus?: boolean;
  onStatusChange: (taskId: string, status: TaskStatusType) => void;
  onEdit: (task: TaskDto) => void;
  onDelete: (task: TaskDto) => void;
}

export function TaskCard({
  task,
  isUpdatingStatus = false,
  onStatusChange,
  onEdit,
  onDelete,
}: TaskCardProps) {
  const {
    activeTimer,
    elapsedSeconds,
    isStarting,
    isStopping,
    startTimer,
    stopTimer,
  } = useActiveTimer();

  const isThisTaskActive = activeTimer?.taskId === task.id;
  const isAnotherTaskActive = activeTimer !== null && !isThisTaskActive;
  const isCompleted = task.status === "COMPLETED";

  const canStart =
    !isThisTaskActive && !isAnotherTaskActive && !isCompleted && !isStarting;

  return (
    <article
      className={
        isThisTaskActive
          ? "bg-charcoal-sidebar text-on-charcoal-sidebar rounded-lg p-gutter-md flex flex-col gap-gutter-sm border border-lime-accent/40 transition-colors duration-state-change"
          : "bg-light-surface-muted text-light-on-surface rounded-lg p-gutter-md flex flex-col gap-gutter-sm border border-transparent hover:border-light-outline transition-colors duration-state-change"
      }
    >
      {/* Top row: Status badge + Date + Actions */}
      <div className="flex items-center justify-between gap-gutter-xs">
        <div className="flex items-center gap-gutter-xs">
          <StatusBadge status={task.status} />
          {isThisTaskActive ? (
            <span className="inline-flex items-center gap-1 px-gutter-sm py-0.5 rounded-full bg-charcoal-elevated text-lime-accent font-label text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-lime-accent animate-pulse" />
              <span>Active</span>
            </span>
          ) : null}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={`Edit ${task.title}`}
            onClick={() => onEdit(task)}
            className={
              isThisTaskActive
                ? "w-7 h-7 rounded-full flex items-center justify-center text-on-charcoal-sidebar/70 hover:bg-charcoal-elevated hover:text-on-charcoal-sidebar"
                : "w-7 h-7 rounded-full flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface hover:text-light-on-surface"
            }
          >
            <span className="material-symbols-outlined text-body-md">edit</span>
          </button>
          <button
            type="button"
            aria-label={`Delete ${task.title}`}
            onClick={() => onDelete(task)}
            className={
              isThisTaskActive
                ? "w-7 h-7 rounded-full flex items-center justify-center text-on-charcoal-sidebar/70 hover:bg-charcoal-elevated hover:text-coral-accent"
                : "w-7 h-7 rounded-full flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface hover:text-on-status-pending-bg"
            }
          >
            <span className="material-symbols-outlined text-body-md">
              delete
            </span>
          </button>
        </div>
      </div>

      {/* Title & Description */}
      <Link
        to={`/tasks/${task.id}`}
        className={
          isThisTaskActive
            ? "font-label text-label-lg text-on-charcoal-sidebar hover:text-lime-accent transition-colors duration-state-change"
            : "font-label text-label-lg text-light-on-surface hover:underline"
        }
      >
        {task.title}
      </Link>

      {task.description ? (
        <p
          className={
            isThisTaskActive
              ? "font-body text-body-sm text-on-charcoal-sidebar/75 line-clamp-2"
              : "font-body text-body-sm text-light-on-surface-muted line-clamp-2"
          }
        >
          {task.description}
        </p>
      ) : null}

      {/* Tracked time + Date */}
      <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs">
        <span
          className={
            isThisTaskActive
              ? "inline-flex items-center gap-1 font-label text-label-sm text-lime-accent tabular-nums"
              : "inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-muted tabular-nums"
          }
        >
          <span className="material-symbols-outlined text-body-md">
            schedule
          </span>
          <span>
            {isThisTaskActive
              ? formatElapsedHHMMSS(elapsedSeconds)
              : formatCompactDuration(task.totalSeconds)}
          </span>
        </span>
        <span
          className={
            isThisTaskActive
              ? "font-body text-body-sm text-on-charcoal-sidebar/60 tabular-nums"
              : "font-body text-body-sm text-light-on-surface-muted tabular-nums"
          }
        >
          {formatShortDate(task.updatedAt)}
        </span>
      </div>

      {/* Bottom Controls: Status Switcher + Timer Action */}
      <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline/30">
        <select
          aria-label={`Change status for ${task.title}`}
          value={task.status}
          disabled={isUpdatingStatus}
          onChange={(e) =>
            onStatusChange(task.id, e.target.value as TaskStatusType)
          }
          className={
            isThisTaskActive
              ? "rounded-full border border-on-charcoal-sidebar/20 bg-charcoal-elevated px-gutter-sm py-1 font-label text-label-sm text-on-charcoal-sidebar focus:border-lime-accent focus:ring-lime-accent"
              : "rounded-full border border-light-outline bg-light-surface px-gutter-sm py-1 font-label text-label-sm text-light-on-surface focus:border-charcoal-sidebar focus:ring-charcoal-sidebar"
          }
        >
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>

        {isThisTaskActive ? (
          <button
            type="button"
            disabled={isStopping}
            onClick={() => void stopTimer(task.id)}
            className="inline-flex items-center gap-1 px-gutter-md py-1 rounded-full bg-lime-accent text-on-lime-accent font-label text-label-sm hover:opacity-90 disabled:opacity-60"
          >
            <span
              className="material-symbols-outlined text-body-md"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              stop_circle
            </span>
            <span>{isStopping ? "Stopping..." : "Stop"}</span>
          </button>
        ) : (
          <button
            type="button"
            disabled={!canStart}
            title={
              isCompleted
                ? "Completed tasks cannot start a timer"
                : isAnotherTaskActive
                  ? "Stop the currently active timer first"
                  : "Start timer"
            }
            onClick={() => void startTimer(task.id)}
            className="inline-flex items-center gap-1 px-gutter-md py-1 rounded-full bg-charcoal-sidebar text-on-charcoal-sidebar font-label text-label-sm hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span
              className="material-symbols-outlined text-body-md"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              play_arrow
            </span>
            <span>Start</span>
          </button>
        )}
      </div>
    </article>
  );
}
