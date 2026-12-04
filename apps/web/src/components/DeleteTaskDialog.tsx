import { useEffect, useState } from "react";
import type { TaskDto } from "@taskflow/shared";
import { ApiClientError, taskApi } from "../lib/api";

interface DeleteTaskDialogProps {
  task: TaskDto | null;
  onClose: () => void;
  onDeleted: (taskId: string) => void;
}

export function DeleteTaskDialog({
  task,
  onClose,
  onDeleted,
}: DeleteTaskDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    setIsDeleting(false);
  }, [task?.id]);

  useEffect(() => {
    if (!task) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isDeleting) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [task, isDeleting, onClose]);

  if (!task) {
    return null;
  }

  const handleConfirm = async () => {
    setError(null);
    setIsDeleting(true);
    try {
      await taskApi.remove(task.id);
      onDeleted(task.id);
      onClose();
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
      } else {
        setError("Failed to delete task. Please try again.");
      }
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-task-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-sidebar/50 p-gutter-lg"
      onClick={() => {
        if (!isDeleting) onClose();
      }}
    >
      <div
        className="w-full max-w-md bg-light-surface rounded-xl border border-light-outline/60 p-gutter-xl flex flex-col gap-gutter-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-gutter-md">
          <span className="w-10 h-10 rounded-full bg-status-pending-bg text-on-status-pending-bg flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-md">
              delete_forever
            </span>
          </span>
          <div className="flex flex-col gap-gutter-xs">
            <h2
              id="delete-task-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Delete task?
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted">
              Are you sure you want to delete{" "}
              <span className="font-label text-light-on-surface">
                &ldquo;{task.title}&rdquo;
              </span>
              ? Any completed time logs for this task will also be removed.
            </p>
          </div>
        </div>

        {error ? (
          <div
            role="alert"
            className="rounded-lg bg-status-pending-bg text-on-status-pending-bg px-gutter-md py-gutter-sm font-body text-body-md flex items-center gap-gutter-sm"
          >
            <span className="material-symbols-outlined text-title-md shrink-0">
              error
            </span>
            <span>{error}</span>
          </div>
        ) : null}

        <div className="flex items-center justify-end gap-gutter-sm">
          <button
            type="button"
            disabled={isDeleting}
            onClick={onClose}
            className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface border border-light-outline text-light-on-surface font-label text-label-lg hover:bg-light-surface-muted disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isDeleting}
            onClick={() => void handleConfirm()}
            className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-coral-accent text-on-coral-accent font-label text-label-lg hover:opacity-90 disabled:opacity-60"
          >
            {isDeleting ? "Deleting..." : "Delete Task"}
          </button>
        </div>
      </div>
    </div>
  );
}
