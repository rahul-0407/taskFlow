import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type {
  PaginationMeta,
  TaskDto,
  TaskStatusType,
} from "@taskflow/shared";
import { DeleteTaskDialog } from "../components/DeleteTaskDialog";
import {
  FilterSelect,
  type FilterSelectOption,
} from "../components/FilterSelect";
import { TASK_STATUS_OPTIONS } from "../components/StatusSelect";
import { TaskCard } from "../components/TaskCard";
import { TaskFormModal } from "../components/TaskFormModal";
import { TopBar } from "../components/TopBar";
import { useActiveTimer } from "../features/timer/ActiveTimerContext";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { ApiClientError, taskApi } from "../lib/api";

type StatusFilter = "ALL" | TaskStatusType;
type SortOption = "createdAt:desc" | "updatedAt:desc" | "createdAt:asc";

const COLUMNS: Array<{
  status: TaskStatusType;
  label: string;
  dotClass: string;
}> = [
  { status: "PENDING", label: "Pending", dotClass: "bg-coral-accent" },
  {
    status: "IN_PROGRESS",
    label: "In Progress",
    dotClass: "bg-lavender-accent",
  },
  { status: "COMPLETED", label: "Completed", dotClass: "bg-lime-accent" },
];

const STATUS_FILTER_OPTIONS: Array<FilterSelectOption<StatusFilter>> = [
  { value: "ALL", label: "All Statuses" },
  ...TASK_STATUS_OPTIONS.map((opt) => ({
    value: opt.value as StatusFilter,
    label: opt.label,
    dotClass: opt.dotClass,
    selectedClasses: opt.badgeClasses,
  })),
];

const SORT_OPTIONS: Array<FilterSelectOption<SortOption>> = [
  { value: "updatedAt:desc", label: "Recently Updated" },
  { value: "createdAt:desc", label: "Newest First" },
  { value: "createdAt:asc", label: "Oldest First" },
];

export function TasksPage() {
  const { activeTimer, refreshActiveTimer, timerRevision } = useActiveTimer();

  const [tasks, setTasks] = useState<TaskDto[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [sortOption, setSortOption] = useState<SortOption>("updatedAt:desc");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [updatingTaskId, setUpdatingTaskId] = useState<string | null>(null);

  const requestSeqRef = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);
  const hasLoadedOnceRef = useRef(false);

  const [formModalState, setFormModalState] = useState<{
    isOpen: boolean;
    mode: "create" | "edit";
    task: TaskDto | null;
  }>({
    isOpen: false,
    mode: "create",
    task: null,
  });

  const [taskToDelete, setTaskToDelete] = useState<TaskDto | null>(null);

  // Debounce backend search
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3000);
    return () => window.clearTimeout(id);
  }, [toast]);

  const fetchTasks = useCallback(
    async (options?: { silent?: boolean }) => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;
      const seq = ++requestSeqRef.current;

      if (!options?.silent) {
        setIsLoading(true);
      }
      setError(null);
      const [sortBy, sortOrder] = sortOption.split(":") as [
        "createdAt" | "updatedAt",
        "asc" | "desc",
      ];

      try {
        const response = await taskApi.list(
          {
            page,
            limit: 50,
            status: statusFilter === "ALL" ? undefined : statusFilter,
            search: debouncedSearch || undefined,
            sortBy,
            sortOrder,
          },
          controller.signal
        );
        if (seq !== requestSeqRef.current) return;
        hasLoadedOnceRef.current = true;
        setTasks(response.data);
        setMeta(response.meta);
        setError(null);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
        if (seq !== requestSeqRef.current) return;
        setError(
          err instanceof ApiClientError
            ? err.message
            : "Failed to load tasks. Please try again."
        );
      } finally {
        if (seq === requestSeqRef.current) {
          setIsLoading(false);
        }
      }
    },
    [page, statusFilter, sortOption, debouncedSearch]
  );

  useEffect(() => {
    void fetchTasks();
    return () => {
      abortControllerRef.current?.abort();
    };
  }, [fetchTasks]);

  useEffect(() => {
    if (timerRevision === 0 || !hasLoadedOnceRef.current) {
      return;
    }
    void fetchTasks({ silent: true });
  }, [timerRevision, fetchTasks]);

  const groupedTasks = useMemo(() => {
    const groups: Record<TaskStatusType, TaskDto[]> = {
      PENDING: [],
      IN_PROGRESS: [],
      COMPLETED: [],
    };
    for (const task of tasks) {
      groups[task.status].push(task);
    }
    return groups;
  }, [tasks]);

  const handleStatusChange = async (
    taskId: string,
    nextStatus: TaskStatusType
  ) => {
    setUpdatingTaskId(taskId);
    setError(null);
    try {
      await taskApi.update(taskId, { status: nextStatus });
      if (nextStatus === "COMPLETED" && activeTimer?.taskId === taskId) {
        await refreshActiveTimer();
      }
      setToast("Task status updated.");
      await fetchTasks({ silent: true });
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Failed to update task status."
      );
    } finally {
      setUpdatingTaskId(null);
    }
  };

  const openCreateModal = () => {
    setFormModalState({
      isOpen: true,
      mode: "create",
      task: null,
    });
  };

  const openEditModal = (task: TaskDto) => {
    setFormModalState({
      isOpen: true,
      mode: "edit",
      task,
    });
  };

  const visibleColumns =
    statusFilter === "ALL"
      ? COLUMNS
      : COLUMNS.filter((col) => col.status === statusFilter);

  return (
    <DashboardLayout showRightSidebar={false}>
      <TopBar
        searchValue={searchInput}
        onSearchChange={setSearchInput}
        searchPlaceholder="Search tasks by title or description..."
      />

      {/* Page Title & Controls */}
      <section className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-xs">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Tasks
          </h1>
          <p className="font-body text-body-md text-light-on-surface-muted">
            Create, organize, and track time across your personal tasks.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <FilterSelect
            ariaLabel="Filter by status"
            value={statusFilter}
            options={STATUS_FILTER_OPTIONS}
            icon="filter_list"
            onChange={(nextStatus) => {
              setStatusFilter(nextStatus);
              setPage(1);
            }}
          />

          <FilterSelect
            ariaLabel="Sort tasks"
            value={sortOption}
            options={SORT_OPTIONS}
            icon="swap_vert"
            onChange={(nextSort) => {
              setSortOption(nextSort);
              setPage(1);
            }}
          />

          <button
            type="button"
            onClick={() => openCreateModal()}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change hover:opacity-90"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add
            </span>
            <span>New Task</span>
          </button>
        </div>
      </section>

      {error ? (
        <div
          role="alert"
          className="rounded-xl bg-status-pending-bg text-on-status-pending-bg px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md"
        >
          <div className="flex items-center gap-gutter-sm font-body text-body-md">
            <span className="material-symbols-outlined text-title-md">error</span>
            <span>{error}</span>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => void fetchTasks()}
              className="px-gutter-md py-1 rounded-full bg-light-surface text-light-on-surface font-label text-label-sm hover:opacity-90"
            >
              Retry
            </button>
            <button
              type="button"
              onClick={() => setError(null)}
              className="font-label text-label-sm underline"
            >
              Dismiss
            </button>
          </div>
        </div>
      ) : null}

      {/* 4 Task Summary Cards */}
      <section className="grid grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
        <div className="h-full bg-charcoal-sidebar text-on-charcoal-sidebar rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-headline text-headline-md tabular-nums">
              {meta?.total ?? tasks.length} Tasks
            </span>
            <span className="w-3 h-3 rounded-full bg-lime-accent shrink-0" />
          </div>
          <p className="font-body text-body-sm text-on-charcoal-sidebar/70">
            Matching current filter
          </p>
        </div>
        <div className="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-headline text-headline-md tabular-nums">
              {groupedTasks.IN_PROGRESS.length} Tasks
            </span>
            <span className="w-3 h-3 rounded-full bg-lavender-accent shrink-0" />
          </div>
          <p className="font-body text-body-sm text-light-on-surface-muted">
            Currently in progress
          </p>
        </div>
        <div className="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-headline text-headline-md tabular-nums">
              {groupedTasks.PENDING.length} Tasks
            </span>
            <span className="w-3 h-3 rounded-full bg-coral-accent shrink-0" />
          </div>
          <p className="font-body text-body-sm text-light-on-surface-muted">
            Pending start
          </p>
        </div>
        <div className="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-headline text-headline-md tabular-nums">
              {groupedTasks.COMPLETED.length} Tasks
            </span>
            <span className="w-3 h-3 rounded-full bg-lime-accent/60 shrink-0" />
          </div>
          <p className="font-body text-body-sm text-light-on-surface-muted">
            Completed
          </p>
        </div>
      </section>

      {/* Kanban Board */}
      {isLoading ? (
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-gutter-lg">
          {[1, 2, 3].map((col) => (
            <div
              key={col}
              className="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col gap-gutter-md"
            >
              <div className="h-6 w-28 rounded bg-light-surface-muted animate-pulse" />
              <div className="h-32 rounded-lg bg-light-surface-muted animate-pulse" />
              <div className="h-32 rounded-lg bg-light-surface-muted animate-pulse" />
            </div>
          ))}
        </section>
      ) : (
        <section
          className={
            visibleColumns.length === 1
              ? "grid grid-cols-1 gap-gutter-lg items-start"
              : "grid grid-cols-1 xl:grid-cols-3 gap-gutter-lg items-start"
          }
        >
          {visibleColumns.map((col) => {
            const columnTasks = groupedTasks[col.status];
            return (
              <div
                key={col.status}
                className="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col gap-gutter-md"
              >
                <header className="flex items-center justify-between">
                  <div className="flex items-center gap-gutter-sm">
                    <span className={`w-2.5 h-2.5 rounded-full ${col.dotClass}`} />
                    <h2 className="font-title text-title-md">{col.label}</h2>
                    <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-muted text-light-on-surface-muted font-label text-label-sm tabular-nums">
                      {columnTasks.length}
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label="Add task"
                    onClick={() => openCreateModal()}
                    className="text-light-on-surface-muted hover:text-light-on-surface"
                  >
                    <span className="material-symbols-outlined text-title-md">
                      add
                    </span>
                  </button>
                </header>

                {columnTasks.length === 0 ? (
                  <div className="rounded-lg bg-light-surface-muted/60 p-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
                    <p className="font-body text-body-sm text-light-on-surface-muted">
                      No {col.label.toLowerCase()} tasks
                    </p>
                    <button
                      type="button"
                      onClick={() => openCreateModal()}
                      className="inline-flex items-center gap-1 px-gutter-md py-gutter-xs rounded-full bg-light-surface border border-light-outline font-label text-label-sm text-light-on-surface hover:bg-light-surface-muted"
                    >
                      <span className="material-symbols-outlined text-body-md">
                        add
                      </span>
                      <span>Create Task</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-gutter-md">
                    {columnTasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        isUpdatingStatus={updatingTaskId === task.id}
                        onStatusChange={handleStatusChange}
                        onEdit={openEditModal}
                        onDelete={setTaskToDelete}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* Pagination when > 1 page */}
      {meta && meta.totalPages > 1 ? (
        <div className="flex items-center justify-between bg-light-surface rounded-xl px-gutter-lg py-gutter-md border border-light-outline/60">
          <span className="font-body text-body-sm text-light-on-surface-muted tabular-nums">
            Page {meta.page} of {meta.totalPages} ({meta.total} tasks)
          </span>
          <div className="flex items-center gap-gutter-xs">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-gutter-md py-gutter-xs rounded-full border border-light-outline font-label text-label-sm hover:bg-light-surface-muted disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= meta.totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-gutter-md py-gutter-xs rounded-full border border-light-outline font-label text-label-sm hover:bg-light-surface-muted disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      ) : null}

      <TaskFormModal
        isOpen={formModalState.isOpen}
        mode={formModalState.mode}
        initialTask={formModalState.task}
        onClose={() =>
          setFormModalState((prev) => ({ ...prev, isOpen: false }))
        }
        onSaved={() => {
          setToast(
            formModalState.mode === "create"
              ? "Task created."
              : "Task updated."
          );
          void fetchTasks({ silent: true });
        }}
      />

      <DeleteTaskDialog
        task={taskToDelete}
        onClose={() => setTaskToDelete(null)}
        onDeleted={() => {
          setToast("Task deleted.");
          void fetchTasks({ silent: true });
        }}
      />

      {toast ? (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-40 rounded-full bg-charcoal-sidebar text-on-charcoal-sidebar px-gutter-lg py-gutter-sm font-label text-label-lg"
        >
          {toast}
        </div>
      ) : null}
    </DashboardLayout>
  );
}
