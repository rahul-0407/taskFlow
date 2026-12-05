import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import type { PaginationMeta, TaskDto, TimeLogDto } from "@taskflow/shared";
import {
  FilterSelect,
  type FilterSelectOption,
} from "../components/FilterSelect";
import { TimeLogTable } from "../components/TimeLogTable";
import { TopBar } from "../components/TopBar";
import { useActiveTimer } from "../features/timer/ActiveTimerContext";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { ApiClientError, taskApi, timeLogApi } from "../lib/api";
import {
  formatCompactDuration,
  formatShortDate,
  getBrowserTimeZone,
} from "../lib/formatDuration";
import {
  localDateFilterToUtcIso,
  summarizeTimeLogs,
} from "../lib/timeLogsUtils";

export function TimeLogsPage() {
  const { timerRevision } = useActiveTimer();

  const [logs, setLogs] = useState<TimeLogDto[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [tasks, setTasks] = useState<TaskDto[]>([]);

  const [page, setPage] = useState(1);
  const [selectedTaskId, setSelectedTaskId] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const timeZone = getBrowserTimeZone();

  const loadTasksFilter = useCallback(async () => {
    try {
      const allTasks: TaskDto[] = [];
      let taskPage = 1;
      let totalPages = 1;
      do {
        const res = await taskApi.list({
          page: taskPage,
          limit: 100,
          sortBy: "updatedAt",
          sortOrder: "desc",
        });
        allTasks.push(...res.data);
        totalPages = res.meta.totalPages;
        taskPage += 1;
      } while (taskPage <= totalPages);
      setTasks(allTasks);
    } catch {
      // Non-blocking for main time-log view
    }
  }, []);

  const loadLogs = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const fromIso = fromDate
      ? localDateFilterToUtcIso(fromDate, false, timeZone)
      : undefined;
    const toIso = toDate
      ? localDateFilterToUtcIso(toDate, true, timeZone)
      : undefined;

    try {
      const res = await timeLogApi.list({
        page,
        limit: 20,
        taskId: selectedTaskId || undefined,
        from: fromIso,
        to: toIso,
      });
      setLogs(res.data);
      setMeta(res.meta);
    } catch (err) {
      setLogs([]);
      setMeta(null);
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Unable to load time logs. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }, [page, selectedTaskId, fromDate, toDate, timeZone]);

  useEffect(() => {
    void loadTasksFilter();
  }, [loadTasksFilter]);

  useEffect(() => {
    void loadLogs();
  }, [loadLogs, timerRevision]);

  const { totalSeconds, dailyTotals } = useMemo(
    () =>
      summarizeTimeLogs(
        logs,
        timeZone,
        fromDate || undefined,
        toDate || undefined
      ),
    [logs, timeZone, fromDate, toDate]
  );

  const hasActiveFilters = Boolean(selectedTaskId || fromDate || toDate);

  const taskFilterOptions = useMemo<Array<FilterSelectOption<string>>>(
    () => [
      { value: "", label: "All Tasks" },
      ...tasks.map((task) => ({
        value: task.id,
        label: task.title,
      })),
    ],
    [tasks]
  );

  const handleClearFilters = () => {
    setSelectedTaskId("");
    setFromDate("");
    setToDate("");
    setPage(1);
  };

  return (
    <DashboardLayout showRightSidebar={false}>
      <TopBar searchPlaceholder="Time-log history..." />

      {/* Page Header */}
      <section className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-xs">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Time Logs
          </h1>
          <p className="font-body text-body-md text-light-on-surface-muted">
            Chronological history of your tracking sessions ({timeZone}).
          </p>
        </div>
        <Link
          to="/tasks"
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90"
        >
          <span className="material-symbols-outlined text-title-md">
            play_arrow
          </span>
          <span>Track a Task</span>
        </Link>
      </section>

      {/* Filters */}
      <section className="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-wrap items-end gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs min-w-[200px] flex-1">
          <label
            htmlFor="logs-task-filter"
            className="font-label text-label-sm text-light-on-surface-muted"
          >
            Task
          </label>
          <FilterSelect
            id="logs-task-filter"
            variant="field"
            ariaLabel="Filter by task"
            value={selectedTaskId}
            options={taskFilterOptions}
            onChange={(nextTaskId) => {
              setSelectedTaskId(nextTaskId);
              setPage(1);
            }}
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="logs-from-date"
            className="font-label text-label-sm text-light-on-surface-muted"
          >
            From
          </label>
          <input
            id="logs-from-date"
            type="date"
            value={fromDate}
            onChange={(e) => {
              setFromDate(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-light-outline bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-charcoal-sidebar focus:ring-charcoal-sidebar"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="logs-to-date"
            className="font-label text-label-sm text-light-on-surface-muted"
          >
            To
          </label>
          <input
            id="logs-to-date"
            type="date"
            value={toDate}
            onChange={(e) => {
              setToDate(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-light-outline bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-charcoal-sidebar focus:ring-charcoal-sidebar"
          />
        </div>

        {hasActiveFilters ? (
          <button
            type="button"
            onClick={handleClearFilters}
            className="px-gutter-lg py-gutter-sm rounded-full border border-light-outline font-label text-label-sm text-light-on-surface hover:bg-light-surface-muted"
          >
            Clear Filters
          </button>
        ) : null}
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
            onClick={() => void loadLogs()}
            className="px-gutter-md py-1 rounded-full bg-light-surface text-light-on-surface font-label text-label-sm"
          >
            Retry
          </button>
        </div>
      ) : null}

      {/* Summary Strip */}
      {!error ? (
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          <div className="bg-charcoal-sidebar text-on-charcoal-sidebar rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-xs">
            <span className="font-headline text-headline-md tabular-nums">
              {isLoading ? "—" : formatCompactDuration(totalSeconds)}
            </span>
            <span className="font-body text-body-sm text-on-charcoal-sidebar/70">
              {meta && meta.totalPages > 1
                ? "Tracked on current page"
                : "Total tracked in selection"}
            </span>
          </div>
          <div className="bg-light-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-xs">
            <span className="font-headline text-headline-md tabular-nums">
              {isLoading ? "—" : (meta?.total ?? logs.length)}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-muted">
              Matching sessions
            </span>
          </div>
          <div className="bg-light-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-xs">
            <span className="font-headline text-headline-md tabular-nums">
              {isLoading ? "—" : dailyTotals.length}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-muted">
              Days with activity (page)
            </span>
          </div>
        </section>
      ) : null}

      {/* Daily Grouped Totals */}
      {!error && !isLoading && dailyTotals.length > 0 ? (
        <article className="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-light-on-surface">
            Daily Totals
          </h2>
          <div className="flex flex-wrap gap-gutter-sm">
            {dailyTotals.map((day) => (
              <div
                key={day.dateStr}
                className="rounded-lg bg-light-surface-muted px-gutter-md py-gutter-sm flex items-center gap-gutter-md"
              >
                <span className="font-body text-body-sm text-light-on-surface-muted tabular-nums">
                  {formatShortDate(`${day.dateStr}T12:00:00Z`)}
                </span>
                <span className="font-label text-label-sm text-light-on-surface tabular-nums">
                  {formatCompactDuration(day.totalSeconds)}
                </span>
              </div>
            ))}
          </div>
        </article>
      ) : null}

      {/* Chronological Session Table */}
      {!error ? (
        <article className="bg-light-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col gap-gutter-md">
          <TimeLogTable
            logs={logs}
            meta={meta}
            isLoading={isLoading}
            showTaskColumn
            onPageChange={setPage}
            emptyMessage={
              hasActiveFilters
                ? "No time logs match your selected filters."
                : "You haven't recorded any time logs yet."
            }
          />
        </article>
      ) : null}
    </DashboardLayout>
  );
}
