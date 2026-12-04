import type { TaskStatusType } from "@taskflow/shared";

const STATUS_STYLES: Record<
  TaskStatusType,
  { label: string; classes: string }
> = {
  PENDING: {
    label: "Pending",
    classes: "bg-status-pending-bg text-on-status-pending-bg",
  },
  IN_PROGRESS: {
    label: "In Progress",
    classes: "bg-status-progress-bg text-on-status-progress-bg",
  },
  COMPLETED: {
    label: "Completed",
    classes: "bg-status-completed-bg text-on-status-completed-bg",
  },
};

export function StatusBadge({
  status,
  className = "",
}: {
  status: TaskStatusType;
  className?: string;
}) {
  const cfg = STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center px-gutter-sm py-0.5 rounded-full font-label text-label-sm ${cfg.classes} ${className}`.trim()}
    >
      {cfg.label}
    </span>
  );
}
