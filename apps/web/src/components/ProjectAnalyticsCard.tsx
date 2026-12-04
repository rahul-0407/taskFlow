import { AVATARS } from "../data/mockData";

export function ProjectAnalyticsCard() {
  return (
    <article
      data-component-id="card-elevated"
      data-component-type="card"
      data-component-variant="elevated"
      className="h-full bg-light-surface text-light-on-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col justify-between gap-gutter-lg"
    >
      <header className="flex items-start justify-between gap-gutter-md">
        <div>
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md"
          >
            Project Analytics
          </h2>
          <p
            data-design-text-token="body-sm"
            className="font-body text-body-sm text-light-on-surface-muted"
          >
            Updated 1 days ago
          </p>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-light-outline text-light-on-surface font-label text-label-sm hover:bg-light-surface-muted"
          >
            <span className="material-symbols-outlined text-body-md">add</span>
            <span data-design-text-token="label-sm">Add Task</span>
          </button>
          <button
            type="button"
            aria-label="Analytics info"
            className="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted"
          >
            <span className="material-symbols-outlined text-body-md">info</span>
          </button>
        </div>
      </header>

      {/* Gantt Timeline */}
      <div className="relative flex flex-col gap-gutter-md py-gutter-sm">
        {/* Vertical Thu 16 indicator */}
        <div className="absolute top-0 bottom-6 left-[72%] w-px bg-light-on-surface/50 z-10 pointer-events-none">
          <span className="absolute -top-1 -left-1.5 w-3 h-3 rounded-full border-2 border-light-on-surface bg-light-surface flex items-center justify-center">
            <span className="w-1 h-1 rounded-full bg-light-on-surface" />
          </span>
        </div>

        {/* Row 1: Intro */}
        <div className="flex items-center">
          <div className="w-[52%] bg-lavender-accent text-on-lavender-accent rounded-full px-gutter-md py-gutter-xs flex items-center justify-between gap-gutter-sm">
            <span
              data-design-text-token="label-sm"
              className="font-label text-label-sm"
            >
              Intro
            </span>
            <div className="flex items-center gap-gutter-sm">
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm tabular-nums"
              >
                100%
              </span>
              <div className="flex -space-x-1.5">
                <img
                  src={AVATARS.avatar1}
                  alt=""
                  className="w-6 h-6 rounded-full object-cover border border-light-surface"
                />
                <img
                  src={AVATARS.avatar2}
                  alt=""
                  className="w-6 h-6 rounded-full object-cover border border-light-surface"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Audit */}
        <div className="flex items-center pl-[32%]">
          <div className="w-full bg-light-surface-muted striped-track rounded-full p-gutter-xs flex items-center justify-between">
            <div className="w-[62%] bg-coral-accent text-on-coral-accent rounded-full px-gutter-md py-gutter-xs flex items-center justify-between">
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm"
              >
                Audit
              </span>
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm tabular-nums"
              >
                46%
              </span>
            </div>
            <img
              src={AVATARS.avatar4}
              alt=""
              className="w-6 h-6 rounded-full object-cover border border-light-surface mr-gutter-xs"
            />
          </div>
        </div>

        {/* Row 3: Research */}
        <div className="flex items-center">
          <div className="w-full bg-light-surface-muted striped-track rounded-full p-gutter-xs flex items-center justify-between">
            <div className="w-[74%] bg-lime-accent text-on-lime-accent rounded-full px-gutter-md py-gutter-xs flex items-center justify-between">
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm"
              >
                Research
              </span>
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm tabular-nums"
              >
                78%
              </span>
            </div>
            <div className="flex -space-x-1.5 mr-gutter-xs">
              <img
                src={AVATARS.avatar1}
                alt=""
                className="w-6 h-6 rounded-full object-cover border border-light-surface"
              />
              <img
                src={AVATARS.avatar3}
                alt=""
                className="w-6 h-6 rounded-full object-cover border border-light-surface"
              />
              <img
                src={AVATARS.avatar2}
                alt=""
                className="w-6 h-6 rounded-full object-cover border border-light-surface"
              />
            </div>
          </div>
        </div>

        {/* Days Axis */}
        <div className="grid grid-cols-5 text-center pt-gutter-xs">
          <span
            data-design-text-token="body-sm"
            className="font-body text-body-sm text-light-on-surface-muted"
          >
            Mon 12
          </span>
          <span
            data-design-text-token="body-sm"
            className="font-body text-body-sm text-light-on-surface-muted"
          >
            Tue 13
          </span>
          <span
            data-design-text-token="body-sm"
            className="font-body text-body-sm text-light-on-surface-muted"
          >
            Wed 15
          </span>
          <span
            data-design-text-token="label-sm"
            className="font-label text-label-sm text-light-on-surface"
          >
            Thu 16
          </span>
          <span
            data-design-text-token="body-sm"
            className="font-body text-body-sm text-light-on-surface-muted"
          >
            Fri 17
          </span>
        </div>
      </div>
    </article>
  );
}
