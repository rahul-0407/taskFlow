import { Link } from "react-router-dom";
import {
  ActiveTimerElapsedText,
  useActiveTimer,
} from "../features/timer/ActiveTimerContext";

export function SidebarTimerWidget() {
  const {
    activeTimer,
    isLoading,
    isStarting,
    isStopping,
    error,
    clearError,
    refreshActiveTimer,
    stopTimer,
  } = useActiveTimer();

  if (isLoading && !activeTimer) {
    return (
      <div className="rounded-xl bg-charcoal-elevated/70 p-gutter-md flex items-center gap-gutter-sm text-on-charcoal-sidebar/70">
        <span className="w-2 h-2 rounded-full bg-on-charcoal-sidebar/40 animate-pulse" />
        <span className="font-body text-body-sm">Syncing timer...</span>
      </div>
    );
  }

  if (!activeTimer) {
    return (
      <div className="rounded-xl bg-charcoal-elevated/60 p-gutter-md flex flex-col gap-gutter-sm border border-on-charcoal-sidebar/10">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="material-symbols-outlined text-title-md text-on-charcoal-sidebar/60">
              timer
            </span>
            <span className="font-body text-body-sm text-on-charcoal-sidebar/70 truncate">
              {isStarting ? "Starting timer..." : "No active timer"}
            </span>
          </div>
          <Link
            to="/tasks"
            className="font-label text-label-sm text-lime-accent hover:underline shrink-0"
          >
            Tasks
          </Link>
        </div>
        {error ? (
          <div
            role="alert"
            className="rounded-lg bg-status-pending-bg/15 border border-coral-accent/30 px-gutter-sm py-gutter-xs flex flex-col gap-1"
          >
            <p className="font-body text-body-sm text-coral-accent">{error}</p>
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => void refreshActiveTimer()}
                className="font-label text-label-sm text-lime-accent hover:underline"
              >
                Retry
              </button>
              <button
                type="button"
                onClick={clearError}
                className="font-label text-label-sm text-on-charcoal-sidebar/70 hover:underline"
              >
                Dismiss
              </button>
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-charcoal-elevated p-gutter-md flex flex-col gap-gutter-sm border border-lime-accent/30">
      <div className="flex items-center justify-between gap-gutter-xs">
        <span className="inline-flex items-center gap-gutter-xs text-lime-accent font-label text-label-sm">
          <span className="w-2 h-2 rounded-full bg-lime-accent animate-pulse" />
          <span>Running</span>
        </span>
        <span className="font-headline text-title-md text-on-charcoal-elevated tabular-nums">
          <ActiveTimerElapsedText />
        </span>
      </div>

      <Link
        to={`/tasks/${activeTimer.taskId}`}
        title={activeTimer.taskTitle}
        className="font-label text-label-lg text-on-charcoal-elevated truncate hover:text-lime-accent transition-colors duration-state-change"
      >
        {activeTimer.taskTitle}
      </Link>

      {error ? (
        <div role="alert" className="flex flex-col gap-1">
          <p className="font-body text-body-sm text-coral-accent">{error}</p>
          <button
            type="button"
            onClick={clearError}
            className="self-start font-label text-label-sm text-on-charcoal-sidebar/70 hover:underline"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <button
        type="button"
        disabled={isStopping}
        onClick={() => void stopTimer()}
        className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-lime-accent text-on-lime-accent font-label text-label-sm transition-colors duration-state-change hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <span
          className="material-symbols-outlined text-body-md"
          style={{ fontVariationSettings: "'FILL' 1" }}
          aria-hidden="true"
        >
          stop_circle
        </span>
        <span>{isStopping ? "Stopping..." : "Stop Timer"}</span>
      </button>
    </div>
  );
}
