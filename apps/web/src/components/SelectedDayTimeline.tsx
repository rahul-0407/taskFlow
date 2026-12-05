import { Link } from "react-router-dom";
import type { DailySummaryDto } from "@taskflow/shared";
import {
  ActiveTimerElapsedText,
  useActiveTimer,
} from "../features/timer/ActiveTimerContext";
import type { DaySessionSlice } from "../lib/calendarUtils";
import {
  formatCompactDuration,
  formatShortDate,
} from "../lib/formatDuration";

interface SelectedDayTimelineProps {
  selectedDate: string;
  todayStr: string;
  timeZone: string;
  sessions: DaySessionSlice[];
  summary: DailySummaryDto | null;
  isLoadingSummary: boolean;
  summaryError: string | null;
  onRetrySummary: () => void;
}

function formatMsTime(ms: number, timeZone: string): string {
  return new Date(ms).toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  });
}

export function SelectedDayTimeline({
  selectedDate,
  todayStr,
  timeZone,
  sessions,
  summary,
  isLoadingSummary,
  summaryError,
  onRetrySummary,
}: SelectedDayTimelineProps) {
  const { activeTimer } = useActiveTimer();
  const isTodaySelected = selectedDate === todayStr;

  return (
    <aside className="flex flex-col gap-gutter-lg">
      {/* Selected Day Header Card */}
      <article className="bg-charcoal-sidebar text-on-charcoal-sidebar rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-lime-accent uppercase tracking-wider">
            {isTodaySelected ? "Today" : "Selected Day"}
          </span>
          <span className="px-gutter-sm py-0.5 rounded-full bg-charcoal-elevated text-on-charcoal-sidebar/80 font-label text-label-sm">
            {timeZone}
          </span>
        </div>

        <h2 className="font-headline text-headline-md tabular-nums">
          {formatShortDate(`${selectedDate}T12:00:00Z`)}
        </h2>

        {isLoadingSummary ? (
          <div className="h-8 w-28 rounded bg-charcoal-elevated animate-pulse" />
        ) : summaryError ? (
          <div className="flex items-center justify-between gap-gutter-sm text-coral-accent font-body text-body-sm">
            <span>{summaryError}</span>
            <button
              type="button"
              onClick={onRetrySummary}
              className="underline font-label"
            >
              Retry
            </button>
          </div>
        ) : (
          <div className="flex items-baseline justify-between gap-gutter-sm">
            <span className="font-headline text-headline-lg text-lime-accent tabular-nums">
              {formatCompactDuration(summary?.totalTrackedSeconds ?? 0)}
            </span>
            <span className="font-body text-body-sm text-on-charcoal-sidebar/70 tabular-nums">
              {sessions.length}{" "}
              {sessions.length === 1 ? "session" : "sessions"}
            </span>
          </div>
        )}
      </article>

      {/* Chronological Timeline */}
      <article className="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between">
          <h3 className="font-headline text-headline-md text-light-on-surface">
            Session Timeline
          </h3>
        </header>

        {sessions.length === 0 ? (
          <div className="rounded-lg bg-light-surface-muted/60 p-gutter-lg text-center flex flex-col items-center gap-gutter-xs">
            <span className="material-symbols-outlined text-headline-md text-light-on-surface-muted">
              event_busy
            </span>
            <p className="font-body text-body-sm text-light-on-surface-muted">
              No tracking sessions recorded on this date.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-gutter-md">
            {sessions.map((session) => {
              const isLive =
                session.isActive &&
                activeTimer !== null &&
                activeTimer.id === session.logId;

              const startLabel = session.crossesMidnightFromPrev
                ? "12:00 AM (cont.)"
                : formatMsTime(session.sliceStartMs, timeZone);

              const endLabel = session.isActive
                ? "Running"
                : session.crossesMidnightToNext
                  ? "11:59 PM (cont.)"
                  : formatMsTime(session.sliceEndMs, timeZone);

              return (
                <div
                  key={`${session.logId}-${session.sliceStartMs}`}
                  className={
                    isLive
                      ? "rounded-lg bg-charcoal-sidebar text-on-charcoal-sidebar p-gutter-md flex flex-col gap-gutter-xs border border-lime-accent/40"
                      : "rounded-lg bg-light-surface-muted p-gutter-md flex flex-col gap-gutter-xs"
                  }
                >
                  <div className="flex items-center justify-between gap-gutter-xs font-body text-body-sm tabular-nums">
                    <span
                      className={
                        isLive
                          ? "text-lime-accent font-label"
                          : "text-light-on-surface-muted"
                      }
                    >
                      {startLabel} — {endLabel}
                    </span>
                    <span
                      className={
                        isLive
                          ? "font-label text-lime-accent"
                          : "font-label text-light-on-surface"
                      }
                    >
                      {isLive && activeTimer ? (
                        <ActiveTimerElapsedText />
                      ) : (
                        formatCompactDuration(session.durationSeconds)
                      )}
                    </span>
                  </div>

                  {/* Visual Time-Range Bar */}
                  <div
                    className={
                      isLive
                        ? "w-full h-1.5 rounded-full bg-charcoal-elevated overflow-hidden"
                        : "w-full h-1.5 rounded-full bg-light-outline overflow-hidden"
                    }
                  >
                    <div
                      className={
                        isLive
                          ? "h-full w-full rounded-full bg-lime-accent animate-pulse"
                          : "h-full w-full rounded-full bg-lavender-accent"
                      }
                    />
                  </div>

                  <Link
                    to={`/tasks/${session.taskId}`}
                    className={
                      isLive
                        ? "font-label text-label-lg text-on-charcoal-sidebar hover:text-lime-accent truncate"
                        : "font-label text-label-lg text-light-on-surface hover:underline truncate"
                    }
                  >
                    {session.taskTitle}
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </article>

      {/* Authoritative Daily Task Breakdown */}
      {summary && summary.tasksWorkedOn.length > 0 ? (
        <article className="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-light-on-surface">
            Tasks Worked On
          </h3>
          <div className="flex flex-col gap-gutter-xs">
            {summary.tasksWorkedOn.map((item) => (
              <div
                key={item.taskId}
                className="flex items-center justify-between gap-gutter-sm py-gutter-xs border-b last:border-b-0 border-light-outline/40"
              >
                <Link
                  to={`/tasks/${item.taskId}`}
                  className="font-body text-body-md text-light-on-surface hover:underline truncate"
                >
                  {item.title}
                </Link>
                <span className="font-label text-label-sm text-light-on-surface-muted tabular-nums shrink-0">
                  {formatCompactDuration(item.trackedSeconds)}
                </span>
              </div>
            ))}
          </div>
        </article>
      ) : null}
    </aside>
  );
}
