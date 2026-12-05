import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export interface FilterSelectOption<T extends string> {
  value: T;
  label: string;
  dotClass?: string;
  selectedClasses?: string;
}

interface FilterSelectProps<T extends string> {
  value: T;
  options: Array<FilterSelectOption<T>>;
  onChange: (nextValue: T) => void;
  ariaLabel: string;
  icon?: string;
  variant?: "pill" | "field";
  id?: string;
  align?: "left" | "right";
  menuWidthClass?: string;
}

export function FilterSelect<T extends string>({
  value,
  options,
  onChange,
  ariaLabel,
  icon,
  variant = "pill",
  id,
  align = "left",
  menuWidthClass = "min-w-[188px]",
}: FilterSelectProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(() =>
    Math.max(
      0,
      options.findIndex((opt) => opt.value === value)
    )
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const listboxId = useId();

  const selectedOption =
    options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    const idx = options.findIndex((opt) => opt.value === value);
    if (idx !== -1) {
      setHighlightedIndex(idx);
    }
  }, [options, value]);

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

  const selectOption = (nextValue: T) => {
    setIsOpen(false);
    if (nextValue !== value) {
      onChange(nextValue);
    }
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!isOpen) {
      if (
        event.key === "Enter" ||
        event.key === " " ||
        event.key === "ArrowDown" ||
        event.key === "ArrowUp"
      ) {
        event.preventDefault();
        const currentIndex = options.findIndex((opt) => opt.value === value);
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
      setHighlightedIndex((prev) => (prev + 1) % options.length);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex(
        (prev) => (prev - 1 + options.length) % options.length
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
      setHighlightedIndex(options.length - 1);
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const option = options[highlightedIndex];
      if (option) {
        selectOption(option.value);
      }
      return;
    }

    if (event.key === "Tab") {
      setIsOpen(false);
    }
  };

  if (!selectedOption) return null;

  const isField = variant === "field";
  const triggerClasses = isField
    ? "w-full justify-between rounded-lg border border-light-outline bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface hover:border-charcoal-sidebar/40 focus:outline-none focus:ring-2 focus:ring-charcoal-sidebar"
    : "justify-between rounded-full border border-light-outline bg-light-surface px-gutter-md py-gutter-sm font-label text-label-sm text-light-on-surface hover:bg-light-surface-muted/70 hover:border-charcoal-sidebar/30 focus:outline-none focus:ring-2 focus:ring-charcoal-sidebar";

  return (
    <div
      ref={containerRef}
      className={isField ? "relative w-full" : "relative inline-block"}
    >
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        className={`inline-flex items-center gap-gutter-sm transition-colors duration-state-change ${triggerClasses}`}
      >
        <span className="inline-flex items-center gap-gutter-sm min-w-0">
          {selectedOption.dotClass ? (
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${selectedOption.dotClass}`}
              aria-hidden="true"
            />
          ) : icon ? (
            <span
              className="material-symbols-outlined text-body-md text-light-on-surface-muted shrink-0"
              aria-hidden="true"
            >
              {icon}
            </span>
          ) : null}
          <span className="truncate">{selectedOption.label}</span>
        </span>
        <span
          className={`material-symbols-outlined text-body-md text-light-on-surface-muted transition-transform duration-state-change shrink-0 ${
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
          className={`absolute ${align === "right" ? "right-0" : "left-0"} mt-gutter-xs z-30 ${
            isField ? "w-full max-h-64 overflow-y-auto" : menuWidthClass
          } rounded-xl bg-light-surface border border-light-outline/80 p-1.5 shadow-lg flex flex-col gap-0.5`}
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isHighlighted = index === highlightedIndex;
            const selectedStyle =
              option.selectedClasses ??
              "bg-charcoal-sidebar text-on-charcoal-sidebar";

            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlightedIndex(index)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  selectOption(option.value);
                }}
                className={`flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm rounded-lg cursor-pointer font-label text-label-sm transition-colors duration-state-change ${
                  isSelected
                    ? selectedStyle
                    : isHighlighted
                      ? "bg-light-surface-muted text-light-on-surface"
                      : "text-light-on-surface hover:bg-light-surface-muted"
                }`}
              >
                <span className="inline-flex items-center gap-gutter-sm min-w-0">
                  {option.dotClass ? (
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${option.dotClass}`}
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="truncate">{option.label}</span>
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
