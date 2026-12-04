export function KpiCards() {
  return (
    <section className="grid grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
      <a
        href="#all-projects"
        data-component-id="card-interactive"
        data-component-type="card"
        data-component-variant="interactive"
        className="h-full bg-charcoal-sidebar text-on-charcoal-sidebar rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5"
      >
        <div className="flex items-center justify-between gap-gutter-sm">
          <span
            data-design-text-token="headline-md"
            className="font-headline text-headline-md tabular-nums"
          >
            24 Projects
          </span>
          <span className="w-3 h-3 rounded-full bg-lime-accent shrink-0" />
        </div>
        <p
          data-design-text-token="body-sm"
          className="font-body text-body-sm text-on-charcoal-sidebar/70"
        >
          Total task projects
        </p>
      </a>

      <div
        role="button"
        tabIndex={0}
        data-component-id="card-interactive-2"
        data-component-type="card"
        data-component-variant="interactive"
        className="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5"
      >
        <div className="flex items-center justify-between gap-gutter-sm">
          <span
            data-design-text-token="headline-md"
            className="font-headline text-headline-md tabular-nums"
          >
            13 Projects
          </span>
          <span className="w-3 h-3 rounded-full border border-light-outline shrink-0" />
        </div>
        <p
          data-design-text-token="body-sm"
          className="font-body text-body-sm text-light-on-surface-muted"
        >
          Total ended task
        </p>
      </div>

      <div
        role="button"
        tabIndex={0}
        data-component-id="card-interactive-2"
        data-component-type="card"
        data-component-variant="interactive"
        className="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5"
      >
        <div className="flex items-center justify-between gap-gutter-sm">
          <span
            data-design-text-token="headline-md"
            className="font-headline text-headline-md tabular-nums"
          >
            12 Projects
          </span>
          <span className="w-3 h-3 rounded-full border border-light-outline shrink-0" />
        </div>
        <p
          data-design-text-token="body-sm"
          className="font-body text-body-sm text-light-on-surface-muted"
        >
          Total running task
        </p>
      </div>

      <div
        role="button"
        tabIndex={0}
        data-component-id="card-interactive-2"
        data-component-type="card"
        data-component-variant="interactive"
        className="h-full bg-light-surface text-light-on-surface rounded-lg p-gutter-lg border border-light-outline/60 flex flex-col justify-between gap-gutter-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5"
      >
        <div className="flex items-center justify-between gap-gutter-sm">
          <span
            data-design-text-token="headline-md"
            className="font-headline text-headline-md tabular-nums"
          >
            8 Projects
          </span>
          <span className="w-3 h-3 rounded-full border border-light-outline shrink-0" />
        </div>
        <p
          data-design-text-token="body-sm"
          className="font-body text-body-sm text-light-on-surface-muted"
        >
          Total pending task
        </p>
      </div>
    </section>
  );
}
