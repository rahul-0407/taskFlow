import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import type { TaskDto, TimeLogDto } from "@taskflow/shared";
import { TopBar } from "../components/TopBar";
import { useActiveTimer } from "../features/timer/ActiveTimerContext";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { ApiClientError, taskApi, timeLogApi } from "../lib/api";
import {
  computeAnalytics,
  getRangeQueryBoundsIso,
  getTrailingLocalDates,
  type AnalyticsRange,
} from "../lib/analyticsUtils";
import {
  formatCompactDuration,
  getBrowserTimeZone,
} from "../lib/formatDuration";

export function AnalyticsPage() {
  const { timerRevision } = useActiveTimer();

  const [range, setRange] = useState<AnalyticsRange>("7d");
  const [logs, setLogs] = useState<TimeLogDto[]>([]);
  const [tasks, setTasks] = useState<TaskDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const timeZone = getBrowserTimeZone();
  const days = range === "7d" ? 7 : 30;

  const loadAnalyticsData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const dates = getTrailingLocalDates(days, timeZone);
    const { fromIso, toIso } = getRangeQueryBoundsIso(dates, timeZone);

    try {
      // Paginate through all matching TimeLogs and Tasks
      const allLogs: TimeLogDto[] = [];
      let logPage = 1;
      let logTotalPages = 1;
      do {
        const res = await timeLogApi.list({
          page: logPage,
          limit: 100,
          from: fromIso,
          to: toIso,
        });
        allLogs.push(...res.data);
        logTotalPages = res.meta.totalPages;
        logPage += 1;
      } while (logPage <= logTotalPages);

      const allTasks: TaskDto[] = [];
      let taskPage = 1;
      let taskTotalPages = 1;
      do {
        const res = await taskApi.list({
          page: taskPage,
          limit: 100,
        });
        allTasks.push(...res.data);
        taskTotalPages = res.meta.totalPages;
        taskPage += 1;
      } while (taskPage <= taskTotalPages);

      setLogs(allLogs);
      setTasks(allTasks);
    } catch (err) {
      setLogs([]);
      setTasks([]);
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Unable to load analytics data. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }, [days, timeZone]);

  useEffect(() => {
    void loadAnalyticsData();
  }, [loadAnalyticsData, timerRevision]);

  const analytics = useMemo(
    () => computeAnalytics(logs, tasks, days, timeZone),
    [logs, tasks, days, timeZone]
  );

  const maxDailySeconds = useMemo(
    () =>
      Math.max(
        1,
        ...analytics.dailyPoints.map((point) => point.trackedSeconds)
      ),
    [analytics.dailyPoints]
  );

  const circumference = 2 * Math.PI * 46; // ~289.026
  const totalTasks = analytics.statusCounts.total;
  const completedArc =
    totalTasks > 0
      ? (analytics.statusCounts.completed / totalTasks) * circumference
      : 0;
  const inProgressArc =
    totalTasks > 0
      ? (analytics.statusCounts.inProgress / totalTasks) * circumference
      : 0;
  const pendingArc =
    totalTasks > 0
      ? (analytics.statusCounts.pending / totalTasks) * circumference
      : 0;

  const rangeStart = analytics.dates[0];
  const rangeEnd = analytics.dates[analytics.dates.length - 1];

  return (
    <DashboardLayout showRightSidebar={false}>
      <TopBar searchPlaceholder="Personal productivity analytics..." />

      {/* Page Title & Range Selector */}
      <section className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-xs">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Analytics
          </h1>
          <p className="font-body text-body-md text-light-on-surface-muted tabular-nums">
            {rangeStart} to {rangeEnd} ({timeZone})
          </p>
        </div>
        <div
          role="group"
          aria-label="Analytics date range"
          className="bg-light-surface rounded-full p-gutter-xs border border-light-outline/60 flex items-center gap-gutter-xs"
        >
          <button
            type="button"
            onClick={() => setRange("7d")}
            className={
              range === "7d"
                ? "px-gutter-lg py-gutter-xs rounded-full bg-charcoal-sidebar text-on-charcoal-sidebar font-label text-label-sm"
                : "px-gutter-lg py-gutter-xs rounded-full text-light-on-surface-muted font-label text-label-sm hover:text-light-on-surface"
            }
          >
            Last 7 Days
          </button>
          <button
            type="button"
            onClick={() => setRange("30d")}
            className={
              range === "30d"
                ? "px-gutter-lg py-gutter-xs rounded-full bg-charcoal-sidebar text-on-charcoal-sidebar font-label text-label-sm"
                : "px-gutter-lg py-gutter-xs rounded-full text-light-on-surface-muted font-label text-label-sm hover:text-light-on-surface"
            }
          >
            Last 30 Days
          </button>
        </div>
      </section>

      {error ? (
        <div
          role="alert"
          className="rounded-xl bg-status-pending-bg text-on-status-pending-bg px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md"
        >
          <div className="flex items-center gap-gutter-sm font-body text-body-md">
            <span className="material-symbols-outlined text-title-md">error</span>
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={() => void loadAnalyticsData()}
            className="px-gutter-md py-1 rounded-full bg-light-surface text-light-on-surface font-label text-label-sm"
          >
            Retry
          </button>
        </div>
      ) : null}

      {/* 4 Personal Productivity KPI Cards */}
      {isLoading ? (
        <section className="grid grid-cols-2 xl:grid-cols-4 gap-gutter-md">
          {[1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className="h-24 rounded-lg bg-light-surface border border-light-outline/60 animate-pulse"
            />
          ))}
        </section>
      ) : !error ? (
        <section className="grid grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
          <div className="h-full bg-charcoal-sidebar text-on-charcoal-sidebar rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-headline text-headline-md tabular-nums">
                {formatCompactDuration(analytics.totalTrackedSeconds)}
              </span>
              <span className="w-3 h-3 rounded-full bg-lime-accent shrink-0" />
            </div>
            <p className="font-body text-body-sm text-on-charcoal-sidebar/70">
              Total tracked ({range === "7d" ? "7 days" : "30 days"})
            </p>
          </div>

          <div className="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-headline text-headline-md tabular-nums">
                {formatCompactDuration(analytics.avgSecondsPerActiveDay)}
              </span>
              <span className="w-3 h-3 rounded-full bg-lavender-accent shrink-0" />
            </div>
            <p className="font-body text-body-sm text-light-on-surface-muted tabular-nums">
              Avg / active day ({analytics.activeDaysCount} active{" "}
              {analytics.activeDaysCount === 1 ? "day" : "days"})
            </p>
          </div>

          <div className="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-headline text-headline-md tabular-nums">
                {analytics.completedInRangeCount}{" "}
                {analytics.completedInRangeCount === 1 ? "Task" : "Tasks"}
              </span>
              <span className="w-3 h-3 rounded-full bg-lime-accent/70 shrink-0" />
            </div>
            <p className="font-body text-body-sm text-light-on-surface-muted">
              Completed in selected range
            </p>
          </div>

          <div className="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-headline text-headline-md tabular-nums">
                {analytics.tasksWorkedOnCount}{" "}
                {analytics.tasksWorkedOnCount === 1 ? "Task" : "Tasks"}
              </span>
              <span className="w-3 h-3 rounded-full bg-coral-accent shrink-0" />
            </div>
            <p className="font-body text-body-sm text-light-on-surface-muted">
              Distinct tasks worked on
            </p>
          </div>
        </section>
      ) : null}

      {/* Middle Row: Daily Tracked Time Chart + Overall Task Status Donut */}
      {!error ? (
        <section className="grid grid-cols-1 xl:grid-cols-[1.55fr_1fr] gap-gutter-lg items-stretch">
          {/* Daily Tracked Time Bar Chart */}
          <article className="bg-light-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col justify-between gap-gutter-lg">
            <header className="flex items-start justify-between gap-gutter-md">
              <div>
                <h2 className="font-headline text-headline-md">
                  Daily Tracked Time
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-muted">
                  Actual session durations grouped by local day
                </p>
              </div>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-muted text-light-on-surface font-label text-label-sm tabular-nums">
                {analytics.activeDaysCount} / {days} active days
              </span>
            </header>

            {isLoading ? (
              <div className="h-48 rounded-lg bg-light-surface-muted animate-pulse" />
            ) : analytics.totalTrackedSeconds === 0 ? (
              <div className="h-48 rounded-lg bg-light-surface-muted/60 flex flex-col items-center justify-center gap-gutter-xs text-center p-gutter-lg">
                <span className="material-symbols-outlined text-headline-lg text-light-on-surface-muted">
                  bar_chart
                </span>
                <p className="font-body text-body-md text-light-on-surface-muted">
                  No time tracked during this {days}-day window.
                </p>
              </div>
            ) : (
              <div className="w-full overflow-x-auto">
                <div
                  aria-label={`Daily tracked time for the last ${days} days`}
                  className={
                    range === "7d"
                      ? "grid grid-cols-7 gap-gutter-sm items-end h-48 pt-gutter-md"
                      : "min-w-[420px] sm:min-w-0 grid grid-cols-[repeat(30,minmax(0,1fr))] gap-1 items-end h-48 pt-gutter-md"
                  }
                >
                {analytics.dailyPoints.map((point, idx) => {
                  const pct =
                    point.trackedSeconds > 0
                      ? Math.max(
                          6,
                          Math.round(
                            (point.trackedSeconds / maxDailySeconds) * 100
                          )
                        )
                      : 0;
                  const showLabel =
                    range === "7d" || idx === 0 || idx === 14 || idx === 29;

                  return (
                    <div
                      key={point.dateStr}
                      title={`${point.dateStr}: ${formatCompactDuration(point.trackedSeconds)}`}
                      className="flex flex-col items-center gap-gutter-xs h-full justify-end min-w-0"
                    >
                      <div className="w-full flex-1 flex items-end justify-center">
                        {pct > 0 ? (
                          <div
                            className="w-full rounded-t-md bg-lime-accent hover:bg-charcoal-sidebar transition-colors duration-state-change"
                            style={{ height: `${pct}%` }}
                          />
                        ) : (
                          <div className="w-full h-1 rounded-full bg-light-surface-muted" />
                        )}
                      </div>
                      <span className="font-body text-body-sm text-light-on-surface-muted truncate h-4">
                        {showLabel ? point.shortLabel : ""}
                      </span>
                    </div>
                  );
                })}
                </div>
              </div>
            )}
          </article>

          {/* Current Task Status Distribution (Overall) */}
          <article className="bg-light-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col justify-between gap-gutter-md">
            <header>
              <h2 className="font-headline text-headline-md">
                Current Task Status
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-muted tabular-nums">
                Across all {totalTasks} tasks ({analytics.statusCounts.completionRate}% overall completion)
              </p>
            </header>

            {isLoading ? (
              <div className="h-36 rounded-lg bg-light-surface-muted animate-pulse" />
            ) : (
              <div className="flex items-center justify-between gap-gutter-md">
                <svg
                  viewBox="0 0 120 120"
                  className="w-28 h-28 shrink-0"
                  role="img"
                  aria-label={`Task status distribution: ${analytics.statusCounts.completed} completed, ${analytics.statusCounts.inProgress} in progress, ${analytics.statusCounts.pending} pending`}
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="46"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="14"
                  />
                  {completedArc > 0 ? (
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      fill="none"
                      stroke="#B6E843"
                      strokeWidth="14"
                      strokeDasharray={`${completedArc} ${circumference}`}
                      transform="rotate(-90 60 60)"
                    />
                  ) : null}
                  {inProgressArc > 0 ? (
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      fill="none"
                      stroke="#A7A2F7"
                      strokeWidth="14"
                      strokeDasharray={`${inProgressArc} ${circumference}`}
                      strokeDashoffset={-completedArc}
                      transform="rotate(-90 60 60)"
                    />
                  ) : null}
                  {pendingArc > 0 ? (
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      fill="none"
                      stroke="#F1998E"
                      strokeWidth="14"
                      strokeDasharray={`${pendingArc} ${circumference}`}
                      strokeDashoffset={-(completedArc + inProgressArc)}
                      transform="rotate(-90 60 60)"
                    />
                  ) : null}
                </svg>

                <div className="flex flex-col gap-gutter-sm flex-1">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-gutter-xs">
                      <span className="w-2.5 h-2.5 rounded-full bg-lime-accent" />
                      <span className="font-body text-body-sm">Completed</span>
                    </span>
                    <span className="font-label text-label-sm tabular-nums">
                      {analytics.statusCounts.completed}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-gutter-xs">
                      <span className="w-2.5 h-2.5 rounded-full bg-lavender-accent" />
                      <span className="font-body text-body-sm">In Progress</span>
                    </span>
                    <span className="font-label text-label-sm tabular-nums">
                      {analytics.statusCounts.inProgress}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-gutter-xs">
                      <span className="w-2.5 h-2.5 rounded-full bg-coral-accent" />
                      <span className="font-body text-body-sm">Pending</span>
                    </span>
                    <span className="font-label text-label-sm tabular-nums">
                      {analytics.statusCounts.pending}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </article>
        </section>
      ) : null}

      {/* Bottom Row: Task Time Distribution */}
      {!error ? (
        <article className="bg-light-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between">
            <div>
              <h2 className="font-headline text-headline-md">
                Task Time Distribution
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-muted">
                Tasks ranked by tracked time in the selected range
              </p>
            </div>
          </header>

          {isLoading ? (
            <div className="h-32 rounded-lg bg-light-surface-muted animate-pulse" />
          ) : analytics.taskBreakdown.length === 0 ? (
            <div className="rounded-lg bg-light-surface-muted/60 p-gutter-xl text-center">
              <p className="font-body text-body-md text-light-on-surface-muted">
                No task time recorded in this period.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              {analytics.taskBreakdown.map((item) => (
                <div key={item.taskId} className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-md">
                    {item.isOther ? (
                      <span className="font-label text-label-lg text-light-on-surface-muted">
                        {item.taskTitle}
                      </span>
                    ) : (
                      <Link
                        to={`/tasks/${item.taskId}`}
                        className="font-label text-label-lg text-light-on-surface hover:underline truncate"
                      >
                        {item.taskTitle}
                      </Link>
                    )}
                    <span className="font-label text-label-sm text-light-on-surface tabular-nums shrink-0">
                      {formatCompactDuration(item.trackedSeconds)} (
                      {item.percentage}%)
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-light-surface-muted overflow-hidden">
                    <div
                      className={
                        item.isOther
                          ? "h-full rounded-full bg-light-on-surface-muted/50"
                          : "h-full rounded-full bg-lavender-accent"
                      }
                      style={{ width: `${Math.max(2, item.percentage)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>
      ) : null}
    </DashboardLayout>
  );
}
