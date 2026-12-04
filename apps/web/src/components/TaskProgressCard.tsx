export function TaskProgressCard() {
  return (
    <article
      data-component-id="card-elevated"
      data-component-type="card"
      data-component-variant="elevated"
      className="h-full bg-light-surface text-light-on-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col justify-between gap-gutter-md"
    >
      <header className="flex items-start justify-between gap-gutter-md">
        <div>
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md"
          >
            Task Progress
          </h2>
          <p
            data-design-text-token="body-sm"
            className="font-body text-body-sm text-light-on-surface-muted"
          >
            Updated 2 days ago
          </p>
        </div>
        <button
          type="button"
          aria-label="Select month"
          className="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted"
        >
          <span className="material-symbols-outlined text-body-md">
            calendar_today
          </span>
        </button>
      </header>

      <div className="grid grid-cols-[96px_1fr] gap-gutter-md items-end">
        <div className="flex flex-col justify-between gap-gutter-xl pb-gutter-xs">
          <div>
            <p
              data-design-text-token="title-md"
              className="font-title text-title-md tabular-nums"
            >
              -10%
            </p>
            <p
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-light-on-surface-muted"
            >
              Since Before
            </p>
          </div>
          <div>
            <p
              data-design-text-token="headline-lg"
              className="font-headline text-headline-lg tabular-nums"
            >
              48%
            </p>
            <p
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-light-on-surface-muted"
            >
              Total ended
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-gutter-sm items-end">
          {/* September Column */}
          <div className="bg-light-surface-muted rounded-xl p-gutter-sm flex flex-col items-center justify-between h-44">
            <span
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-light-on-surface-muted pt-gutter-xs"
            >
              September
            </span>
            <div className="w-full flex flex-col items-center gap-gutter-xs">
              <div className="w-full h-10 rounded-lg bg-lavender-accent" />
              <div className="w-full h-14 rounded-lg bg-lime-accent" />
            </div>
          </div>
          {/* October Column */}
          <div className="bg-light-surface-muted rounded-xl p-gutter-sm flex flex-col items-center justify-between h-44">
            <span
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-light-on-surface-muted pt-gutter-xs"
            >
              October
            </span>
            <div className="w-full flex flex-col items-center gap-gutter-xs">
              <div className="w-full h-20 rounded-lg bg-lavender-accent" />
              <div className="w-full h-8 rounded-lg bg-lime-accent" />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
