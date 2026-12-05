import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { DailySummaryDto, TaskDto } from "@taskflow/shared";
import { ActiveTimerBanner } from "../components/ActiveTimerBanner";
import { DailyBreakdownCard } from "../components/DailyBreakdownCard";
import { KpiCards } from "../components/KpiCards";
import { RecentTasksTable } from "../components/RecentTasksTable";
import { StatusSummaryCard } from "../components/StatusSummaryCard";
import { TaskFormModal } from "../components/TaskFormModal";
import { TopBar } from "../components/TopBar";
import { useAuth } from "../features/auth/AuthContext";
import { useActiveTimer } from "../features/timer/ActiveTimerContext";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { ApiClientError, summaryApi, taskApi } from "../lib/api";
import {
  getBrowserTimeZone,
  getLocalDateYYYYMMDD,
} from "../lib/formatDuration";

export function DashboardPage() {
  const { user } = useAuth();
  const { activeTimer, timerRevision, error: timerError, clearError } =
    useActiveTimer();
  const navigate = useNavigate();

  const [summary, setSummary] = useState<DailySummaryDto | null>(null);
  const [recentTasks, setRecentTasks] = useState<TaskDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchValue, setSearchValue] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const timeZone = getBrowserTimeZone();
  const todayStr = getLocalDateYYYYMMDD(new Date(), timeZone);

  const hasLoadedRef = useRef(false);

  const loadDashboard = useCallback(async (options?: { silent?: boolean }) => {
    if (!options?.silent) {
      setIsLoading(true);
    }
    setError(null);
    try {
      const [summaryRes, tasksRes] = await Promise.all([
        summaryApi.daily(todayStr, timeZone),
        taskApi.list({
          page: 1,
          limit: 5,
          sortBy: "updatedAt",
          sortOrder: "desc",
        }),
      ]);
      hasLoadedRef.current = true;
      setSummary(summaryRes.data);
      setRecentTasks(tasksRes.data);
    } catch (err) {
      if (!options?.silent) {
        setSummary(null);
        setRecentTasks([]);
      }
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Unable to load dashboard data. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }, [todayStr, timeZone]);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  useEffect(() => {
    if (timerRevision === 0 || !hasLoadedRef.current) return;
    void loadDashboard({ silent: true });
  }, [timerRevision, loadDashboard]);

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    if (value.trim()) {
      navigate("/tasks");
    }
  };

  const combinedError = error ?? timerError;

  return (
    <DashboardLayout
      summary={summary}
      onCreateTask={() => setIsCreateOpen(true)}
    >
      <TopBar
        searchValue={searchValue}
        onSearchChange={handleSearchChange}
        searchPlaceholder="Search tasks..."
      />

      {/* Page Title & Quick Action */}
      <section className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-xs">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Dashboard
          </h1>
          <p className="font-body text-body-md text-light-on-surface-muted">
            Hello {user?.name ?? "there"}, here is your productivity summary for{" "}
            <span className="tabular-nums">{todayStr}</span> ({timeZone}).
          </p>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <Link
            to="/tasks"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-surface border border-light-outline text-light-on-surface font-label text-label-lg hover:bg-light-surface-muted"
          >
            <span>Open Kanban</span>
          </Link>
          <button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add
            </span>
            <span>New Task</span>
          </button>
        </div>
      </section>

      {combinedError ? (
        <div
          role="alert"
          className="rounded-xl bg-status-pending-bg text-on-status-pending-bg px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md"
        >
          <div className="flex items-center gap-gutter-sm font-body text-body-md">
            <span className="material-symbols-outlined text-title-md">error</span>
            <span>{combinedError}</span>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => {
                clearError();
                void loadDashboard();
              }}
              className="px-gutter-md py-1 rounded-full bg-light-surface text-light-on-surface font-label text-label-sm hover:opacity-90"
            >
              Retry
            </button>
          </div>
        </div>
      ) : null}

      {/* Prominent Active Timer Banner or Idle Prompt */}
      {activeTimer ? (
        <ActiveTimerBanner />
      ) : !isLoading && !error ? (
        <section className="rounded-xl bg-light-surface border border-light-outline/60 px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm text-light-on-surface-muted">
            <span className="material-symbols-outlined text-title-md">
              timer
            </span>
            <span className="font-body text-body-md">
              No timer is currently running. Start tracking directly from Recent
              Tasks below or on the Tasks board.
            </span>
          </div>
          <Link
            to="/tasks"
            className="font-label text-label-sm text-light-on-surface underline decoration-lime-accent decoration-2 underline-offset-4"
          >
            Go to Tasks
          </Link>
        </section>
      ) : null}

      {/* Today's 4 Productivity KPI Cards */}
      <KpiCards summary={summary} isLoading={isLoading} />

      {/* Middle Row: Today's Activity Breakdown + Task Status Summary */}
      {!error ? (
        <section className="grid grid-cols-1 xl:grid-cols-[1.45fr_1fr] gap-gutter-lg items-stretch">
          <DailyBreakdownCard
            tasksWorkedOn={summary?.tasksWorkedOn ?? []}
            totalTrackedSeconds={summary?.totalTrackedSeconds ?? 0}
            dateLabel={summary?.date ?? todayStr}
            isLoading={isLoading}
          />
          <StatusSummaryCard
            counts={summary?.counts ?? null}
            isLoading={isLoading}
          />
        </section>
      ) : null}

      {/* Bottom Row: Recent Tasks */}
      {!error ? (
        <RecentTasksTable
          tasks={recentTasks}
          isLoading={isLoading}
          onCreateTask={() => setIsCreateOpen(true)}
        />
      ) : null}

      <TaskFormModal
        isOpen={isCreateOpen}
        mode="create"
        onClose={() => setIsCreateOpen(false)}
        onSaved={() => void loadDashboard()}
      />
    </DashboardLayout>
  );
}
