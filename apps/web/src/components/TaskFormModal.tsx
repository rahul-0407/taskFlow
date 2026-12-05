import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  createTaskSchema,
  updateTaskSchema,
  type TaskDto,
  type TaskStatusType,
} from "@taskflow/shared";
import { ApiClientError, taskApi } from "../lib/api";
import { useActiveTimer } from "../features/timer/ActiveTimerContext";
import {
  applyLocalFallbackParser,
  requestAiTaskSuggestion,
  type SuggestionSource,
} from "./taskFormAiHelpers";
import { StatusBadge } from "./StatusBadge";
import { StatusSelect } from "./StatusSelect";

interface TaskFormModalProps {
  isOpen: boolean;
  mode: "create" | "edit";
  initialTask?: TaskDto | null;
  onClose: () => void;
  onSaved: (task: TaskDto) => void;
}

interface FieldErrors {
  title?: string;
  description?: string;
  status?: string;
}

export function TaskFormModal({
  isOpen,
  mode,
  initialTask,
  onClose,
  onSaved,
}: TaskFormModalProps) {
  const [naturalInput, setNaturalInput] = useState("");
  const { activeTimer, refreshActiveTimer } = useActiveTimer();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatusType>("PENDING");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [suggestionSource, setSuggestionSource] =
    useState<SuggestionSource>(null);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);

  useEffect(() => {
    if (!isOpen) return;
    setFieldErrors({});
    setFormError(null);
    setAiError(null);
    setSuggestionSource(null);
    setIsGeneratingAi(false);
    setIsSubmitting(false);
    isSubmittingRef.current = false;

    if (mode === "edit" && initialTask) {
      setNaturalInput("");
      setTitle(initialTask.title);
      setDescription(initialTask.description ?? "");
      setStatus(initialTask.status);
    } else {
      setNaturalInput("");
      setTitle("");
      setDescription("");
      setStatus("PENDING");
    }
  }, [isOpen, mode, initialTask]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleGenerateWithAi = async () => {
    if (isGeneratingAi || isSubmitting) return;
    setAiError(null);
    setFormError(null);
    setIsGeneratingAi(true);

    const result = await requestAiTaskSuggestion(naturalInput);
    setIsGeneratingAi(false);

    if (!result.ok) {
      setAiError(result.error);
      return;
    }

    setTitle(result.title);
    setDescription(result.description);
    setSuggestionSource(result.source);
    setFieldErrors({});
  };

  const handleApplyLocalFallback = () => {
    const parsed = applyLocalFallbackParser(naturalInput);
    if (!parsed) {
      setAiError("Please enter a natural-language task note first.");
      return;
    }
    setAiError(null);
    setTitle(parsed.title);
    setDescription(parsed.description);
    setSuggestionSource(parsed.source);
    setFieldErrors({});
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmittingRef.current) return;
    setFormError(null);
    setFieldErrors({});

    if (mode === "create") {
      const parsed = createTaskSchema.safeParse({
        title,
        description: description.trim() ? description : undefined,
      });

      if (!parsed.success) {
        const next: FieldErrors = {};
        for (const issue of parsed.error.issues) {
          const key = issue.path[0];
          if (key === "title" && !next.title) next.title = issue.message;
          if (key === "description" && !next.description)
            next.description = issue.message;
        }
        setFieldErrors(next);
        return;
      }

      isSubmittingRef.current = true;
      setIsSubmitting(true);
      try {
        const res = await taskApi.create(parsed.data);
        onSaved(res.data);
        onClose();
      } catch (err) {
        setFormError(
          err instanceof ApiClientError
            ? err.message
            : "Failed to create task. Please try again."
        );
      } finally {
        isSubmittingRef.current = false;
        setIsSubmitting(false);
      }
      return;
    }

    if (!initialTask) return;

    const parsed = updateTaskSchema.safeParse({
      title,
      description: description.trim() ? description.trim() : null,
      status,
    });

    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "title" && !next.title) next.title = issue.message;
        if (key === "description" && !next.description)
          next.description = issue.message;
        if (key === "status" && !next.status) next.status = issue.message;
      }
      setFieldErrors(next);
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    try {
      const res = await taskApi.update(initialTask.id, parsed.data);
      if (
        res.data.status === "COMPLETED" &&
        activeTimer?.taskId === res.data.id
      ) {
        await refreshActiveTimer();
      }
      onSaved(res.data);
      onClose();
    } catch (err) {
      setFormError(
        err instanceof ApiClientError
          ? err.message
          : "Failed to update task. Please try again."
      );
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-form-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-sidebar/50 p-gutter-lg overflow-y-auto"
      onClick={() => {
        if (!isSubmitting) onClose();
      }}
    >
      <div
        className="w-full max-w-lg bg-light-surface rounded-xl border border-light-outline/60 p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between gap-gutter-md">
          <div>
            <h2
              id="task-form-modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              {mode === "create" ? "New Task" : "Edit Task"}
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-muted">
              {mode === "create"
                ? "Enter a natural-language note or fill out the task fields directly."
                : "Update task details or change its current status."}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            disabled={isSubmitting}
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted"
          >
            <span className="material-symbols-outlined text-title-md">
              close
            </span>
          </button>
        </header>

        {mode === "create" ? (
          <div className="rounded-xl bg-light-surface-muted p-gutter-md flex flex-col gap-gutter-sm border border-light-outline/80">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <label
                htmlFor="nl-task-input"
                className="inline-flex items-center gap-gutter-sm font-label text-label-sm text-light-on-surface"
              >
                <span className="w-6 h-6 rounded-full bg-charcoal-sidebar text-lime-accent inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    auto_awesome
                  </span>
                </span>
                <span>AI Task Assistant</span>
              </label>
              <button
                type="button"
                disabled={!naturalInput.trim() || isSubmitting || isGeneratingAi}
                onClick={() => void handleGenerateWithAi()}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-charcoal-sidebar text-on-charcoal-sidebar font-label text-label-sm transition-colors duration-state-change hover:opacity-90 disabled:opacity-40"
              >
                {isGeneratingAi ? (
                  <>
                    <span
                      className="w-3.5 h-3.5 rounded-full border-2 border-on-charcoal-sidebar/30 border-t-on-charcoal-sidebar animate-spin"
                      aria-hidden="true"
                    />
                    <span>Generating...</span>
                  </>
                ) : (
                  <span>Generate with AI</span>
                )}
              </button>
            </div>
            <textarea
              id="nl-task-input"
              rows={2}
              value={naturalInput}
              onChange={(e) => setNaturalInput(e.target.value)}
              disabled={isSubmitting || isGeneratingAi}
              placeholder='e.g. "Follow up with designer regarding the new dashboard wireframes."'
              className="w-full rounded-lg border border-light-outline bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-muted focus:border-charcoal-sidebar focus:ring-charcoal-sidebar"
            />
            {aiError ? (
              <div
                role="alert"
                className="rounded-lg bg-status-pending-bg text-on-status-pending-bg px-gutter-md py-gutter-sm font-body text-body-sm flex flex-wrap items-center justify-between gap-gutter-sm"
              >
                <span>{aiError}</span>
                <button
                  type="button"
                  disabled={!naturalInput.trim() || isSubmitting || isGeneratingAi}
                  onClick={handleApplyLocalFallback}
                  className="underline font-label text-label-sm hover:opacity-80 shrink-0"
                >
                  Use Local Fallback
                </button>
              </div>
            ) : null}
            {suggestionSource ? (
              <div className="flex items-center justify-between gap-gutter-sm text-body-sm font-body text-light-on-surface-muted">
                <span className="inline-flex items-center gap-gutter-xs">
                  <span
                    className={`inline-block w-2 h-2 rounded-full ${
                      suggestionSource === "ai"
                        ? "bg-lime-accent"
                        : "bg-light-on-surface-muted"
                    }`}
                  />
                  {suggestionSource === "ai"
                    ? "Generated with AI — review or edit fields below, then click Create Task."
                    : "Generated with local fallback parser (not AI) — review or edit fields below."}
                </span>
              </div>
            ) : null}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
          {formError ? (
            <div
              role="alert"
              className="rounded-lg bg-status-pending-bg text-on-status-pending-bg px-gutter-md py-gutter-sm font-body text-body-md flex items-center gap-gutter-sm"
            >
              <span className="material-symbols-outlined text-title-md shrink-0">
                error
              </span>
              <span>{formError}</span>
            </div>
          ) : null}

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="task-title"
              className="font-label text-label-lg text-light-on-surface"
            >
              Title <span className="text-on-status-pending-bg">*</span>
            </label>
            <input
              id="task-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isSubmitting}
              placeholder="What needs to be done?"
              aria-invalid={Boolean(fieldErrors.title)}
              className="w-full rounded-lg border border-light-outline bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-muted focus:border-charcoal-sidebar focus:ring-charcoal-sidebar"
            />
            {fieldErrors.title ? (
              <p className="font-body text-body-sm text-on-status-pending-bg">
                {fieldErrors.title}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="task-description"
              className="font-label text-label-lg text-light-on-surface"
            >
              Description
            </label>
            <textarea
              id="task-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isSubmitting}
              placeholder="Optional details or context..."
              aria-invalid={Boolean(fieldErrors.description)}
              className="w-full rounded-lg border border-light-outline bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-muted focus:border-charcoal-sidebar focus:ring-charcoal-sidebar"
            />
            {fieldErrors.description ? (
              <p className="font-body text-body-sm text-on-status-pending-bg">
                {fieldErrors.description}
              </p>
            ) : null}
          </div>

          {mode === "edit" ? (
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="task-status"
                className="font-label text-label-lg text-light-on-surface"
              >
                Status
              </label>
              <StatusSelect
                id="task-status"
                ariaLabel="Status"
                value={status}
                onChange={setStatus}
                disabled={isSubmitting || initialTask?.status === "COMPLETED"}
                disabledStatuses={
                  initialTask &&
                  (Boolean(initialTask.hasTimeLogs) ||
                    initialTask.totalSeconds > 0 ||
                    activeTimer?.taskId === initialTask.id)
                    ? ["PENDING"]
                    : []
                }
                variant="field"
              />
            </div>
          ) : (
            <div className="flex items-center justify-between rounded-lg bg-light-surface-muted/70 px-gutter-md py-gutter-sm border border-light-outline/60">
              <span className="font-body text-body-sm text-light-on-surface-muted">
                New tasks start in Pending and move to In Progress when you start a timer.
              </span>
              <StatusBadge status="PENDING" className="shrink-0" />
            </div>
          )}

          <div className="flex items-center justify-end gap-gutter-sm pt-gutter-sm">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface border border-light-outline text-light-on-surface font-label text-label-lg hover:bg-light-surface-muted disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <span
                    className="w-4 h-4 rounded-full border-2 border-light-on-primary/30 border-t-light-on-primary animate-spin"
                    aria-hidden="true"
                  />
                  <span>{mode === "create" ? "Creating..." : "Saving..."}</span>
                </>
              ) : (
                <span>{mode === "create" ? "Create Task" : "Save Changes"}</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
