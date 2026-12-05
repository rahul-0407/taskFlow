import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { TaskStatusType } from "@taskflow/shared";

export interface StatusOption {
  value: TaskStatusType;
  label: string;
  dotClass: string;
  badgeClasses: string;
}

export const TASK_STATUS_OPTIONS: StatusOption[] = [
  {
    value: "PENDING",
    label: "Pending",
    dotClass: "bg-coral-accent",
    badgeClasses: "bg-status-pending-bg text-on-status-pending-bg",
  },
  {
    value: "IN_PROGRESS",
    label: "In Progress",
    dotClass: "bg-lavender-accent",
    badgeClasses: "bg-status-progress-bg text-on-status-progress-bg",
  },
  {
    value: "COMPLETED",
    label: "Completed",
    dotClass: "bg-lime-accent",
    badgeClasses: "bg-status-completed-bg text-on-status-completed-bg",
  },
];

interface StatusSelectProps {
  value: TaskStatusType;
  onChange: (nextStatus: TaskStatusType) => void;
  disabled?: boolean;
  disabledStatuses?: TaskStatusType[];
  variant?: "pill" | "field";
  theme?: "light" | "dark";
  ariaLabel?: string;
  id?: string;
}

export function StatusSelect({
  value,
  onChange,
  disabled = false,
  disabledStatuses = [],
  variant = "pill",
  theme = "light",
  ariaLabel = "Task status",
  id,
}: StatusSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(() =>
    Math.max(
      0,
      TASK_STATUS_OPTIONS.findIndex((opt) => opt.value === value)
    )
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const listboxId = useId();

  const selectedOption =
    TASK_STATUS_OPTIONS.find((opt) => opt.value === value) ??
    TASK_STATUS_OPTIONS[0]!;

  useEffect(() => {
    const idx = TASK_STATUS_OPTIONS.findIndex((opt) => opt.value === value);
    if (idx !== -1) {
      setHighlightedIndex(idx);
    }
  }, [value]);

  useEffect(() => {
    if (!isOpen) return;

    const handleMouseDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [isOpen]);

  const isOptionDisabled = (status: TaskStatusType) =>
    disabledStatuses.includes(status);

  const selectOption = (nextStatus: TaskStatusType) => {
    if (isOptionDisabled(nextStatus)) {
      return;
    }
    setIsOpen(false);
    if (nextStatus !== value) {
      onChange(nextStatus);
    }
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    if (!isOpen) {
      if (
        event.key === "Enter" ||
        event.key === " " ||
        event.key === "ArrowDown" ||
        event.key === "ArrowUp"
      ) {
        event.preventDefault();
        const currentIndex = TASK_STATUS_OPTIONS.findIndex(
          (opt) => opt.value === value
        );
        setHighlightedIndex(currentIndex === -1 ? 0 : currentIndex);
        setIsOpen(true);
      }
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      setIsOpen(false);
      triggerRef.current?.focus();
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % TASK_STATUS_OPTIONS.length);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex(
        (prev) =>
          (prev - 1 + TASK_STATUS_OPTIONS.length) % TASK_STATUS_OPTIONS.length
      );
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      setHighlightedIndex(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      setHighlightedIndex(TASK_STATUS_OPTIONS.length - 1);
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const option = TASK_STATUS_OPTIONS[highlightedIndex];
      if (option) {
        selectOption(option.value);
      }
      return;
    }

    if (event.key === "Tab") {
      setIsOpen(false);
    }
  };

  const triggerClasses =
    variant === "field"
      ? "w-full justify-between rounded-lg border border-light-outline bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface hover:border-charcoal-sidebar/40 focus:outline-none focus:ring-2 focus:ring-charcoal-sidebar"
      : theme === "dark"
        ? "justify-between rounded-full border border-on-charcoal-sidebar/20 bg-charcoal-elevated px-gutter-md py-1 font-label text-label-sm text-on-charcoal-sidebar hover:border-lime-accent/60 focus:outline-none focus:ring-2 focus:ring-lime-accent"
        : "justify-between rounded-full border border-light-outline bg-light-surface px-gutter-md py-1 font-label text-label-sm text-light-on-surface hover:bg-light-surface-muted/70 focus:outline-none focus:ring-2 focus:ring-charcoal-sidebar";

  return (
    <div
      ref={containerRef}
      className={variant === "field" ? "relative w-full" : "relative inline-block"}
    >
      <button
        ref={triggerRef}
        id={id}
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        onClick={() => {
          if (!disabled) setIsOpen((prev) => !prev);
        }}
        onKeyDown={handleKeyDown}
        className={`inline-flex items-center gap-gutter-sm transition-colors duration-state-change disabled:opacity-50 disabled:cursor-not-allowed ${triggerClasses}`}
      >
        <span className="inline-flex items-center gap-gutter-sm min-w-0">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${selectedOption.dotClass}`}
            aria-hidden="true"
          />
          <span className="truncate">{selectedOption.label}</span>
        </span>
        <span
          className={`material-symbols-outlined text-body-md transition-transform duration-state-change shrink-0 ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        >
          expand_more
        </span>
      </button>

      {isOpen ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute left-0 mt-gutter-xs z-30 rounded-xl bg-light-surface border border-light-outline/80 p-1.5 shadow-lg flex flex-col gap-0.5 ${
            variant === "field" ? "w-full" : "min-w-[172px]"
          }`}
        >
          {TASK_STATUS_OPTIONS.map((option, index) => {
            const isSelected = option.value === value;
            const isOptionBlocked = isOptionDisabled(option.value);
            const isHighlighted = index === highlightedIndex && !isOptionBlocked;
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                aria-disabled={isOptionBlocked}
                onMouseEnter={() => {
                  if (!isOptionBlocked) setHighlightedIndex(index);
                }}
                onMouseDown={(e) => {
                  e.preventDefault();
                  if (!isOptionBlocked) {
                    selectOption(option.value);
                  }
                }}
                className={`flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm rounded-lg font-label text-label-sm transition-colors duration-state-change ${
                  isOptionBlocked
                    ? "opacity-40 cursor-not-allowed text-light-on-surface-muted"
                    : isSelected
                      ? `${option.badgeClasses} cursor-pointer`
                      : isHighlighted
                        ? "bg-light-surface-muted text-light-on-surface cursor-pointer"
                        : "text-light-on-surface hover:bg-light-surface-muted cursor-pointer"
                }`}
              >
                <span className="inline-flex items-center gap-gutter-sm">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${option.dotClass}`}
                    aria-hidden="true"
                  />
                  <span>{option.label}</span>
                </span>
                {isSelected ? (
                  <span
                    className="material-symbols-outlined text-body-md shrink-0"
                    aria-hidden="true"
                  >
                    check
                  </span>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
