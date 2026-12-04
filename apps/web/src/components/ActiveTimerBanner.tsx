import { Link } from "react-router-dom";
import { useActiveTimer } from "../features/timer/ActiveTimerContext";
import { formatElapsedHHMMSS } from "../lib/formatDuration";

export function ActiveTimerBanner() {
  const {
    activeTimer,
    elapsedSeconds,
    isLoading,
    isStopping,
    error,
    clearError,
    stopTimer,
  } = useActiveTimer();

  if (isLoading && !activeTimer) {
    return (
      <section className="rounded-xl bg-charcoal-sidebar text-on-charcoal-sidebar p-gutter-lg flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span className="w-3 h-3 rounded-full bg-on-charcoal-sidebar/40 animate-pulse" />
          <span className="font-body text-body-md text-on-charcoal-sidebar/70">
            Checking active timer...
          </span>
        </div>
      </section>
    );
  }

  if (!activeTimer) {
    return null;
  }

  return (
    <section
      aria-label="Active timer"
      className="rounded-xl bg-charcoal-sidebar text-on-charcoal-sidebar p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md border border-lime-accent/30"
    >
      <div className="flex items-center gap-gutter-md min-w-0">
        <span className="w-10 h-10 rounded-full bg-charcoal-elevated text-lime-accent flex items-center justify-center shrink-0">
          <span
            className="material-symbols-outlined text-headline-md"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            timer
          </span>
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-lime-accent animate-pulse" />
            <span className="font-label text-label-sm text-lime-accent uppercase tracking-wider">
              Active Session
            </span>
          </div>
          <Link
            to={`/tasks/${activeTimer.taskId}`}
            className="block font-headline text-title-md text-on-charcoal-sidebar truncate hover:text-lime-accent transition-colors duration-state-change"
          >
            {activeTimer.taskTitle}
          </Link>
          {error ? (
            <div className="mt-gutter-xs flex items-center gap-gutter-xs text-coral-accent font-body text-body-sm">
              <span>{error}</span>
              <button
                type="button"
                onClick={clearError}
                className="underline hover:opacity-80"
              >
                Dismiss
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex items-center gap-gutter-md shrink-0">
        <span className="font-headline text-headline-lg text-on-charcoal-sidebar tabular-nums">
          {formatElapsedHHMMSS(elapsedSeconds)}
        </span>
        <button
          type="button"
          disabled={isStopping}
          onClick={() => void stopTimer()}
          className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-lime-accent text-on-lime-accent font-label text-label-lg transition-colors duration-state-change hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span
            className="material-symbols-outlined text-title-md"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            stop_circle
          </span>
          <span>{isStopping ? "Stopping..." : "Stop"}</span>
        </button>
      </div>
    </section>
  );
}
