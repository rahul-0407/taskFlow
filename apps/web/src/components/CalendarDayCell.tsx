import type { DaySessionSlice } from "../lib/calendarUtils";
import { formatCompactDuration } from "../lib/formatDuration";

interface CalendarDayCellProps {
  dateStr: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  sessions: DaySessionSlice[];
  hasActiveTimer: boolean;
  onSelect: (dateStr: string) => void;
}

export function CalendarDayCell({
  dateStr,
  dayNumber,
  isCurrentMonth,
  isToday,
  isSelected,
  sessions,
  hasActiveTimer,
  onSelect,
}: CalendarDayCellProps) {
  const totalSeconds = sessions.reduce((acc, s) => acc + s.durationSeconds, 0);
  const hasActivity = sessions.length > 0 || hasActiveTimer;

  return (
    <button
      type="button"
      onClick={() => onSelect(dateStr)}
      aria-label={`${dateStr}, ${sessions.length} tracking ${
        sessions.length === 1 ? "session" : "sessions"
      }`}
      aria-pressed={isSelected}
      className={
        isSelected
          ? "min-h-24 rounded-lg bg-charcoal-sidebar text-on-charcoal-sidebar p-gutter-sm flex flex-col justify-between gap-gutter-xs text-left transition-colors duration-state-change"
          : hasActivity
            ? "min-h-24 rounded-lg bg-status-completed-bg/45 hover:bg-status-completed-bg/70 text-light-on-surface p-gutter-sm flex flex-col justify-between gap-gutter-xs text-left border border-light-outline/40 transition-colors duration-state-change"
            : "min-h-24 rounded-lg bg-light-surface-muted/50 hover:bg-light-surface-muted text-light-on-surface p-gutter-sm flex flex-col justify-between gap-gutter-xs text-left transition-colors duration-state-change"
      }
    >
      <div className="flex items-center justify-between w-full">
        <span
          className={
            isSelected
              ? "font-label text-label-sm tabular-nums text-on-charcoal-sidebar"
              : isCurrentMonth
                ? "font-label text-label-sm tabular-nums text-light-on-surface"
                : "font-label text-label-sm tabular-nums text-light-on-surface-muted/60"
          }
        >
          {dayNumber}
        </span>

        <div className="flex items-center gap-1">
          {hasActiveTimer ? (
            <span
              className="w-2 h-2 rounded-full bg-lime-accent animate-pulse"
              title="Active timer running"
            />
          ) : isToday ? (
            <span
              className={
                isSelected
                  ? "w-2 h-2 rounded-full bg-lime-accent"
                  : "w-2 h-2 rounded-full bg-charcoal-sidebar"
              }
              title="Today"
            />
          ) : null}
        </div>
      </div>

      {hasActivity ? (
        <div className="flex flex-col gap-1 w-full">
          <span
            className={
              isSelected
                ? "px-gutter-xs py-0.5 rounded-sm bg-lime-accent text-on-lime-accent font-label text-label-sm tabular-nums truncate"
                : "px-gutter-xs py-0.5 rounded-sm bg-status-completed-bg text-on-status-completed-bg font-label text-label-sm tabular-nums truncate"
            }
          >
            {hasActiveTimer && totalSeconds === 0
              ? "Active"
              : formatCompactDuration(totalSeconds)}
          </span>
          <span
            className={
              isSelected
                ? "font-body text-body-sm text-on-charcoal-sidebar/75 truncate tabular-nums"
                : "font-body text-body-sm text-light-on-surface-muted truncate tabular-nums"
            }
          >
            {sessions.length}{" "}
            {sessions.length === 1 ? "session" : "sessions"}
          </span>
        </div>
      ) : null}
    </button>
  );
}
