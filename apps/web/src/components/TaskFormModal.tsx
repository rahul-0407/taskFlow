import { useEffect, useState, type FormEvent } from "react";
import {
  createTaskSchema,
  taskStatusSchema,
  updateTaskSchema,
  type TaskDto,
  type TaskStatusType,
} from "@taskflow/shared";
import { ApiClientError, taskApi } from "../lib/api";
import { parseNaturalLanguageTask } from "../lib/parseNaturalLanguageTask";

interface TaskFormModalProps {
  isOpen: boolean;
  mode: "create" | "edit";
  initialTask?: TaskDto | null;
  defaultStatus?: TaskStatusType;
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
  defaultStatus = "PENDING",
  onClose,
  onSaved,
}: TaskFormModalProps) {
  const [naturalInput, setNaturalInput] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatusType>(defaultStatus);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setFieldErrors({});
    setFormError(null);
    setIsSubmitting(false);

    if (mode === "edit" && initialTask) {
      setNaturalInput("");
      setTitle(initialTask.title);
      setDescription(initialTask.description ?? "");
      setStatus(initialTask.status);
    } else {
      setNaturalInput("");
      setTitle("");
      setDescription("");
      setStatus(defaultStatus);
    }
  }, [isOpen, mode, initialTask, defaultStatus]);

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

  const handleApplyNaturalLanguage = () => {
    const parsed = parseNaturalLanguageTask(naturalInput);
    if (!parsed.title) return;
    setTitle(parsed.title);
    if (parsed.description) {
      setDescription(parsed.description);
    }
    setFieldErrors({});
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});

    if (mode === "create") {
      const parsed = createTaskSchema.safeParse({
        title,
        description: description.trim() ? description : undefined,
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

    setIsSubmitting(true);
    try {
      const res = await taskApi.update(initialTask.id, parsed.data);
      onSaved(res.data);
      onClose();
    } catch (err) {
      setFormError(
        err instanceof ApiClientError
          ? err.message
          : "Failed to update task. Please try again."
      );
    } finally {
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
        className="w-full max-w-lg bg-light-surface rounded-xl border border-light-outline/60 p-gutter-xl flex flex-col gap-gutter-lg my-auto"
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
          <div className="rounded-lg bg-light-surface-muted p-gutter-md flex flex-col gap-gutter-sm border border-light-outline/60">
            <div className="flex items-center justify-between gap-gutter-sm">
              <label
                htmlFor="nl-task-input"
                className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface"
              >
                <span className="material-symbols-outlined text-body-md text-charcoal-sidebar">
                  auto_awesome
                </span>
                <span>Quick Natural-Language Entry</span>
              </label>
              <button
                type="button"
                disabled={!naturalInput.trim() || isSubmitting}
                onClick={handleApplyNaturalLanguage}
                className="px-gutter-md py-gutter-xs rounded-full bg-charcoal-sidebar text-on-charcoal-sidebar font-label text-label-sm hover:opacity-90 disabled:opacity-40"
              >
                Extract Title &amp; Notes
              </button>
            </div>
            <textarea
              id="nl-task-input"
              rows={2}
              value={naturalInput}
              onChange={(e) => setNaturalInput(e.target.value)}
              disabled={isSubmitting}
              placeholder='e.g. "Complete the DBMS assignment by Friday. High priority. Include normalization and indexing questions."'
              className="w-full rounded-lg border border-light-outline bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-muted focus:border-charcoal-sidebar focus:ring-charcoal-sidebar"
            />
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

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="task-status"
              className="font-label text-label-lg text-light-on-surface"
            >
              Status
            </label>
            <select
              id="task-status"
              value={status}
              onChange={(e) => {
                const parsed = taskStatusSchema.safeParse(e.target.value);
                if (parsed.success) setStatus(parsed.data);
              }}
              disabled={isSubmitting}
              className="w-full rounded-lg border border-light-outline bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-charcoal-sidebar focus:ring-charcoal-sidebar"
            >
              <option value="PENDING">Pending</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>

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
