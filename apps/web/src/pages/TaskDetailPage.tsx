import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type {
  PaginationMeta,
  TaskDto,
  TaskStatusType,
  TimeLogDto,
} from "@taskflow/shared";
import { DeleteTaskDialog } from "../components/DeleteTaskDialog";
import { StatusBadge } from "../components/StatusBadge";
import { StatusSelect } from "../components/StatusSelect";
import { TaskFormModal } from "../components/TaskFormModal";
import { TimeLogTable } from "../components/TimeLogTable";
import {
  ActiveTimerElapsedText,
  useActiveTimer,
} from "../features/timer/ActiveTimerContext";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { ApiClientError, taskApi } from "../lib/api";
import {
  formatCompactDuration,
  formatShortDate,
} from "../lib/formatDuration";

export function TaskDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    activeTimer,
    isStarting,
    isStopping,
    error: timerError,
    timerRevision,
    clearError,
    refreshActiveTimer,
    startTimer,
    stopTimer,
  } = useActiveTimer();

  const [task, setTask] = useState<TaskDto | null>(null);
  const [logs, setLogs] = useState<TimeLogDto[]>([]);
  const [logsMeta, setLogsMeta] = useState<PaginationMeta | null>(null);
  const [logsPage, setLogsPage] = useState(1);

  const [isLoadingTask, setIsLoadingTask] = useState(true);
  const [isLoadingLogs, setIsLoadingLogs] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const hasLoadedRef = useRef(false);

  const loadTask = useCallback(
    async (options?: { silent?: boolean }) => {
      if (!id) return;
      if (!options?.silent) {
        setIsLoadingTask(true);
      }
      setError(null);
      try {
        const res = await taskApi.getById(id);
        hasLoadedRef.current = true;
        setTask(res.data);
        setIsNotFound(false);
      } catch (err) {
        if (err instanceof ApiClientError && (err.status === 404 || err.status === 400)) {
          setIsNotFound(true);
          setTask(null);
        } else {
          setError(
            err instanceof ApiClientError
              ? err.message
              : "Failed to load task details."
          );
        }
      } finally {
        setIsLoadingTask(false);
      }
    },
    [id]
  );

  const loadLogs = useCallback(
    async (options?: { silent?: boolean }) => {
      if (!id) return;
      if (!options?.silent) {
        setIsLoadingLogs(true);
      }
      try {
        const res = await taskApi.getTimeLogs(id, { page: logsPage, limit: 10 });
        setLogs(res.data);
        setLogsMeta(res.meta);
      } catch {
        // Task 404 / error already handled by loadTask
      } finally {
        setIsLoadingLogs(false);
      }
    },
    [id, logsPage]
  );

  useEffect(() => {
    void loadTask();
  }, [loadTask]);

  useEffect(() => {
    void loadLogs();
  }, [loadLogs]);

  useEffect(() => {
    if (timerRevision === 0 || !hasLoadedRef.current) return;
    void loadTask({ silent: true });
    void loadLogs({ silent: true });
  }, [timerRevision, loadTask, loadLogs]);

  useEffect(() => {
    if (task) {
      document.title = `TaskFlow - ${task.title}`;
    }
  }, [task]);

  const handleStatusChange = async (nextStatus: TaskStatusType) => {
    if (!task) return;
    setIsUpdatingStatus(true);
    setError(null);
    try {
      const res = await taskApi.update(task.id, { status: nextStatus });
      setTask(res.data);
      if (nextStatus === "COMPLETED" && activeTimer?.taskId === task.id) {
        await refreshActiveTimer();
        await loadLogs({ silent: true });
      }
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Failed to update task status."
      );
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  if (isLoadingTask && !task && !isNotFound) {
    return (
      <DashboardLayout showRightSidebar={false}>
        <div className="flex flex-col gap-gutter-lg">
          <div className="h-8 w-48 rounded bg-light-surface animate-pulse" />
          <div className="h-56 rounded-xl bg-light-surface animate-pulse" />
          <div className="h-64 rounded-xl bg-light-surface animate-pulse" />
        </div>
      </DashboardLayout>
    );
  }

  if (isNotFound || !task) {
    return (
      <DashboardLayout showRightSidebar={false}>
        <div className="bg-light-surface rounded-xl border border-light-outline/60 p-gutter-xl text-center flex flex-col items-center gap-gutter-md my-gutter-xl">
          <span className="w-12 h-12 rounded-full bg-status-pending-bg text-on-status-pending-bg flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-lg">
              search_off
            </span>
          </span>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Task not found
          </h1>
          <p className="font-body text-body-md text-light-on-surface-muted max-w-md">
            {error ?? "This task does not exist or you do not have access to it."}
          </p>
          <Link
            to="/tasks"
            className="inline-flex items-center gap-gutter-xs px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90"
          >
            <span className="material-symbols-outlined text-title-md">
              arrow_back
            </span>
            <span>Back to Tasks</span>
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const isThisTaskActive = activeTimer?.taskId === task.id;
  const isAnotherTaskActive = activeTimer !== null && !isThisTaskActive;
  const isCompleted = task.status === "COMPLETED";
  const canStart =
    !isThisTaskActive && !isAnotherTaskActive && !isCompleted && !isStarting;

  const combinedError = error ?? timerError;

  return (
    <DashboardLayout showRightSidebar={false}>
      {/* Breadcrumb & Actions */}
      <header className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-xs">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <Link
            to="/tasks"
            className="inline-flex items-center gap-1 px-gutter-md py-gutter-xs rounded-full bg-light-surface border border-light-outline font-label text-label-sm text-light-on-surface hover:bg-light-surface-muted shrink-0"
          >
            <span className="material-symbols-outlined text-body-md">
              arrow_back
            </span>
            <span>Tasks</span>
          </Link>
          <span className="text-light-on-surface-muted">/</span>
          <span className="font-body text-body-md text-light-on-surface-muted truncate">
            {task.title}
          </span>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => setIsEditOpen(true)}
            className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-surface border border-light-outline text-light-on-surface font-label text-label-lg hover:bg-light-surface-muted"
          >
            <span className="material-symbols-outlined text-title-md">edit</span>
            <span>Edit</span>
          </button>
          <button
            type="button"
            onClick={() => setIsDeleteOpen(true)}
            className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-status-pending-bg text-on-status-pending-bg font-label text-label-lg hover:opacity-90"
          >
            <span className="material-symbols-outlined text-title-md">
              delete
            </span>
            <span>Delete</span>
          </button>
        </div>
      </header>

      {combinedError ? (
        <div
          role="alert"
          className="rounded-xl bg-status-pending-bg text-on-status-pending-bg px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md"
        >
          <div className="flex items-center gap-gutter-sm font-body text-body-md">
            <span className="material-symbols-outlined text-title-md">error</span>
            <span>{combinedError}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setError(null);
              clearError();
            }}
            className="font-label text-label-sm underline"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {/* Top Grid: Task Details + Timer Control Card */}
      <section className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-gutter-lg items-stretch">
        <article className="bg-light-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <StatusBadge status={task.status} />
              <StatusSelect
                ariaLabel="Task status"
                value={task.status}
                disabled={isUpdatingStatus || task.status === "COMPLETED"}
                disabledStatuses={
                  Boolean(task.hasTimeLogs) ||
                  task.totalSeconds > 0 ||
                  isThisTaskActive
                    ? ["PENDING"]
                    : []
                }
                variant="pill"
                onChange={(nextStatus) => void handleStatusChange(nextStatus)}
              />
            </div>

            <h1 className="font-headline text-headline-lg text-light-on-surface">
              {task.title}
            </h1>

            <p className="font-body text-body-md text-light-on-surface-muted whitespace-pre-wrap">
              {task.description || "No description provided."}
            </p>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-outline/60">
            <div>
              <dt className="font-body text-body-sm text-light-on-surface-muted">
                Created
              </dt>
              <dd className="font-label text-label-lg text-light-on-surface tabular-nums">
                {formatShortDate(task.createdAt)}
              </dd>
            </div>
            <div>
              <dt className="font-body text-body-sm text-light-on-surface-muted">
                Updated
              </dt>
              <dd className="font-label text-label-lg text-light-on-surface tabular-nums">
                {formatShortDate(task.updatedAt)}
              </dd>
            </div>
            {task.completedAt ? (
              <div>
                <dt className="font-body text-body-sm text-light-on-surface-muted">
                  Completed
                </dt>
                <dd className="font-label text-label-lg text-light-on-surface tabular-nums">
                  {formatShortDate(task.completedAt)}
                </dd>
              </div>
            ) : null}
          </dl>
        </article>

        {/* Timer Card */}
        <article
          className={
            isThisTaskActive
              ? "bg-charcoal-sidebar text-on-charcoal-sidebar rounded-xl p-gutter-xl flex flex-col justify-between gap-gutter-lg border border-lime-accent/40"
              : "bg-light-surface text-light-on-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col justify-between gap-gutter-lg"
          }
        >
          <div className="flex flex-col gap-gutter-xs">
            <span
              className={
                isThisTaskActive
                  ? "font-label text-label-sm text-lime-accent uppercase tracking-wider"
                  : "font-label text-label-sm text-light-on-surface-muted uppercase tracking-wider"
              }
            >
              {isThisTaskActive ? "Current Session" : "Total Tracked Time"}
            </span>
            <p className="font-display text-display-lg tabular-nums">
              {isThisTaskActive ? (
                <ActiveTimerElapsedText />
              ) : (
                formatCompactDuration(task.totalSeconds)
              )}
            </p>
            {isThisTaskActive ? (
              <p className="font-body text-body-sm text-on-charcoal-sidebar/70 tabular-nums">
                Task total: {formatCompactDuration(task.totalSeconds)}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {isThisTaskActive ? (
              <button
                type="button"
                disabled={isStopping}
                onClick={() => void stopTimer(task.id)}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-lime-accent text-on-lime-accent font-label text-label-lg hover:opacity-90 disabled:opacity-60"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  stop_circle
                </span>
                <span>{isStopping ? "Stopping..." : "Stop Timer"}</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  disabled={!canStart}
                  onClick={() => void startTimer(task.id)}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    play_arrow
                  </span>
                  <span>{isStarting ? "Starting..." : "Start Timer"}</span>
                </button>
                {isCompleted ? (
                  <p className="font-body text-body-sm text-light-on-surface-muted text-center">
                    Reopen this task to start tracking time again.
                  </p>
                ) : isAnotherTaskActive && activeTimer ? (
                  <p className="font-body text-body-sm text-light-on-surface-muted text-center">
                    Timer currently running on{" "}
                    <Link
                      to={`/tasks/${activeTimer.taskId}`}
                      className="underline font-label text-light-on-surface"
                    >
                      {activeTimer.taskTitle}
                    </Link>
                    .
                  </p>
                ) : null}
              </>
            )}
          </div>
        </article>
      </section>

      {/* Task Time-Log History */}
      <article className="bg-light-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Time-Log History
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-muted">
              Recorded tracking sessions for this task.
            </p>
          </div>
        </header>

        <TimeLogTable
          logs={logs}
          meta={logsMeta}
          isLoading={isLoadingLogs}
          onPageChange={setLogsPage}
        />
      </article>

      <TaskFormModal
        isOpen={isEditOpen}
        mode="edit"
        initialTask={task}
        onClose={() => setIsEditOpen(false)}
        onSaved={(updated) => setTask(updated)}
      />

      <DeleteTaskDialog
        task={isDeleteOpen ? task : null}
        onClose={() => setIsDeleteOpen(false)}
        onDeleted={() => navigate("/tasks", { replace: true })}
      />
    </DashboardLayout>
  );
}
