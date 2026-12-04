import { AVATARS } from "../data/mockData";

export function TopBar() {
  return (
    <header className="bg-light-surface rounded-full px-gutter-lg py-gutter-sm flex items-center justify-between gap-gutter-md border border-light-outline/60">
      <div className="flex items-center gap-gutter-md flex-1 min-w-0">
        <span className="material-symbols-outlined text-title-md text-light-on-surface-muted">
          search
        </span>
        <span
          data-design-text-token="body-md"
          className="font-body text-body-md text-light-on-surface-muted truncate"
        >
          Search task projects ...
        </span>
        <span
          data-design-text-token="label-sm"
          className="ml-auto px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-muted text-light-on-surface-muted font-label text-label-sm"
        >
          ⌘ F
        </span>
      </div>
      <div className="flex items-center gap-gutter-sm">
        <button
          type="button"
          aria-label="Voice search"
          className="w-9 h-9 rounded-full bg-light-surface-muted text-light-on-surface flex items-center justify-center hover:bg-light-outline/50"
        >
          <span className="material-symbols-outlined text-title-md">mic</span>
        </button>
        <div className="flex items-center -space-x-2">
          <img
            src={AVATARS.avatar1}
            alt="Team member"
            className="w-8 h-8 rounded-full object-cover border-2 border-light-surface"
          />
          <img
            src={AVATARS.avatar2}
            alt="Team member"
            className="w-8 h-8 rounded-full object-cover border-2 border-light-surface"
          />
          <img
            src={AVATARS.avatar3}
            alt="Team member"
            className="w-8 h-8 rounded-full object-cover border-2 border-light-surface"
          />
        </div>
        <button
          type="button"
          aria-label="Invite member"
          className="w-8 h-8 rounded-full border border-dashed border-light-on-surface-muted/50 text-light-on-surface-muted flex items-center justify-center hover:bg-light-surface-muted"
        >
          <span className="material-symbols-outlined text-title-md">add</span>
        </button>
      </div>
    </header>
  );
}
