import { useCallback, useEffect, useMemo, useState } from "react";
import type { DailySummaryDto, TimeLogDto } from "@taskflow/shared";
import { CalendarDayCell } from "../components/CalendarDayCell";
import { SelectedDayTimeline } from "../components/SelectedDayTimeline";
import { TopBar } from "../components/TopBar";
import { useActiveTimer } from "../features/timer/ActiveTimerContext";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { ApiClientError, summaryApi, timeLogApi } from "../lib/api";
import {
  buildMonthGrid,
  formatMonthYearLabel,
  getMonthQueryRangeIso,
  groupLogsByLocalDay,
  stepYearMonth,
} from "../lib/calendarUtils";
import {
  getBrowserTimeZone,
  getLocalDateYYYYMMDD,
} from "../lib/formatDuration";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function CalendarPage() {
  const { activeTimer, timerRevision } = useActiveTimer();

  const timeZone = getBrowserTimeZone();
  const todayStr = getLocalDateYYYYMMDD(new Date(), timeZone);
  const [todayYear, todayMonth] = todayStr.split("-").map(Number) as [
    number,
    number,
  ];

  const [viewYear, setViewYear] = useState(todayYear);
  const [viewMonth, setViewMonth] = useState(todayMonth);
  const [selectedDate, setSelectedDate] = useState(todayStr);

  const [monthLogs, setMonthLogs] = useState<TimeLogDto[]>([]);
  const [isLoadingMonth, setIsLoadingMonth] = useState(true);
  const [monthError, setMonthError] = useState<string | null>(null);

  const [selectedSummary, setSelectedSummary] =
    useState<DailySummaryDto | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(true);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  const cells = useMemo(
    () => buildMonthGrid(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const loadMonthLogs = useCallback(async () => {
    setIsLoadingMonth(true);
    setMonthError(null);
    const { fromIso, toIso } = getMonthQueryRangeIso(cells, timeZone);

    try {
      const allLogs: TimeLogDto[] = [];
      let page = 1;
      let totalPages = 1;

      do {
        const res = await timeLogApi.list({
          page,
          limit: 100,
          from: fromIso,
          to: toIso,
        });
        allLogs.push(...res.data);
        totalPages = res.meta.totalPages;
        page += 1;
      } while (page <= totalPages);

      setMonthLogs(allLogs);
    } catch (err) {
      setMonthError(
        err instanceof ApiClientError
          ? err.message
          : "Unable to load month time logs."
      );
    } finally {
      setIsLoadingMonth(false);
    }
  }, [cells, timeZone]);

  const loadSelectedSummary = useCallback(async () => {
    setIsLoadingSummary(true);
    setSummaryError(null);
    try {
      const res = await summaryApi.daily(selectedDate, timeZone);
      setSelectedSummary(res.data);
    } catch (err) {
      setSelectedSummary(null);
      setSummaryError(
        err instanceof ApiClientError
          ? err.message
          : "Unable to load daily summary."
      );
    } finally {
      setIsLoadingSummary(false);
    }
  }, [selectedDate, timeZone]);

  useEffect(() => {
    void loadMonthLogs();
  }, [loadMonthLogs, timerRevision]);

  useEffect(() => {
    void loadSelectedSummary();
  }, [loadSelectedSummary, timerRevision]);

  const logsByDay = useMemo(
    () => groupLogsByLocalDay(monthLogs, timeZone),
    [monthLogs, timeZone]
  );

  const handlePrevMonth = () => {
    const next = stepYearMonth(viewYear, viewMonth, -1);
    setViewYear(next.year);
    setViewMonth(next.month);
  };

  const handleNextMonth = () => {
    const next = stepYearMonth(viewYear, viewMonth, 1);
    setViewYear(next.year);
    setViewMonth(next.month);
  };

  const handleToday = () => {
    const currentToday = getLocalDateYYYYMMDD(new Date(), timeZone);
    const [y, m] = currentToday.split("-").map(Number) as [number, number];
    setViewYear(y);
    setViewMonth(m);
    setSelectedDate(currentToday);
  };

  const selectedDaySessions = logsByDay.get(selectedDate) ?? [];

  return (
    <DashboardLayout
      customRightSidebar={
        <SelectedDayTimeline
          selectedDate={selectedDate}
          todayStr={todayStr}
          timeZone={timeZone}
          sessions={selectedDaySessions}
          summary={selectedSummary}
          isLoadingSummary={isLoadingSummary}
          summaryError={summaryError}
          onRetrySummary={() => void loadSelectedSummary()}
        />
      }
    >
      <TopBar searchPlaceholder="Time-tracking calendar..." />

      {/* Page Title & Navigation Controls */}
      <section className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-xs">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Calendar
          </h1>
          <p className="font-body text-body-md text-light-on-surface-muted">
            Inspect tracked work sessions by day in {timeZone}.
          </p>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={handleToday}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-surface border border-light-outline text-light-on-surface font-label text-label-lg hover:bg-light-surface-muted"
          >
            <span>Today</span>
          </button>
        </div>
      </section>

      {monthError ? (
        <div
          role="alert"
          className="rounded-xl bg-status-pending-bg text-on-status-pending-bg px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md"
        >
          <div className="flex items-center gap-gutter-sm font-body text-body-md">
            <span className="material-symbols-outlined text-title-md">error</span>
            <span>{monthError}</span>
          </div>
          <button
            type="button"
            onClick={() => void loadMonthLogs()}
            className="px-gutter-md py-1 rounded-full bg-light-surface text-light-on-surface font-label text-label-sm"
          >
            Retry
          </button>
        </div>
      ) : null}

      {/* Monthly Time-Tracking Grid */}
      <article className="bg-light-surface rounded-xl p-gutter-xl border border-light-outline/60 flex-1 flex flex-col gap-gutter-lg">
        <header className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <h2 className="font-headline text-headline-md">
              {formatMonthYearLabel(viewYear, viewMonth)}
            </h2>
            <button
              type="button"
              aria-label="Previous month"
              onClick={handlePrevMonth}
              className="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted"
            >
              <span className="material-symbols-outlined text-title-md">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              aria-label="Next month"
              onClick={handleNextMonth}
              className="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted"
            >
              <span className="material-symbols-outlined text-title-md">
                chevron_right
              </span>
            </button>
          </div>

          {!isLoadingMonth && monthLogs.length === 0 && !monthError ? (
            <span className="font-body text-body-sm text-light-on-surface-muted">
              No sessions recorded in this month yet.
            </span>
          ) : null}
        </header>

        {/* Weekday Headers + 6-Week Calendar Grid */}
        <div className="w-full overflow-x-auto">
          <div className="min-w-[520px] md:min-w-0 flex flex-col gap-gutter-sm">
            <div className="grid grid-cols-7 gap-gutter-sm text-center">
              {WEEKDAYS.map((day) => (
                <span
                  key={day}
                  className="font-label text-label-sm text-light-on-surface-muted"
                >
                  {day}
                </span>
              ))}
            </div>

            {isLoadingMonth ? (
              <div className="grid grid-cols-7 gap-gutter-sm">
                {Array.from({ length: 35 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="min-h-24 rounded-lg bg-light-surface-muted animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-7 gap-gutter-sm flex-1">
                {cells.map((cell) => {
                  const cellSessions = logsByDay.get(cell.dateStr) ?? [];
                  const hasActiveTimer =
                    activeTimer !== null && cell.dateStr === todayStr;

                  return (
                    <CalendarDayCell
                      key={cell.dateStr}
                      dateStr={cell.dateStr}
                      dayNumber={cell.dayNumber}
                      isCurrentMonth={cell.isCurrentMonth}
                      isToday={cell.dateStr === todayStr}
                      isSelected={cell.dateStr === selectedDate}
                      sessions={cellSessions}
                      hasActiveTimer={hasActiveTimer}
                      onSelect={setSelectedDate}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </article>
    </DashboardLayout>
  );
}
