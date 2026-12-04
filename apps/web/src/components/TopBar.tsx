import { useEffect, useRef } from "react";
import { useAuth } from "../features/auth/AuthContext";

interface TopBarProps {
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
}

export function TopBar({
  searchValue,
  onSearchChange,
  searchPlaceholder = "Search tasks...",
}: TopBarProps) {
  const { user } = useAuth();
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!onSearchChange) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "f") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onSearchChange]);

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "TF";

  return (
    <header className="bg-light-surface rounded-full px-gutter-lg py-gutter-sm flex items-center justify-between gap-gutter-md border border-light-outline/60">
      <div className="flex items-center gap-gutter-md flex-1 min-w-0">
        <span className="material-symbols-outlined text-title-md text-light-on-surface-muted">
          search
        </span>
        {onSearchChange ? (
          <input
            ref={inputRef}
            type="search"
            aria-label="Search tasks"
            value={searchValue ?? ""}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full border-0 bg-transparent p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-muted focus:ring-0"
          />
        ) : (
          <span className="font-body text-body-md text-light-on-surface-muted truncate">
            {searchPlaceholder}
          </span>
        )}
        <span className="ml-auto px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-muted text-light-on-surface-muted font-label text-label-sm shrink-0">
          ⌘ F
        </span>
      </div>
      <div className="flex items-center gap-gutter-sm shrink-0">
        <span className="w-8 h-8 rounded-full bg-charcoal-sidebar text-lime-accent font-label text-label-sm flex items-center justify-center">
          {initials}
        </span>
        <span className="hidden sm:inline font-label text-label-lg text-light-on-surface">
          {user?.name ?? "User"}
        </span>
      </div>
    </header>
  );
}
