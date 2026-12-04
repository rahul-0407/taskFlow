import { AVATARS, BG_GREEN_ORGANIC } from "../data/mockData";

export function RightSidebar() {
  return (
    <aside className="flex flex-col gap-gutter-lg">
      {/* Profile Header */}
      <div className="bg-light-surface rounded-full p-gutter-sm pl-gutter-md flex items-center justify-between gap-gutter-sm border border-light-outline/60">
        <div className="flex items-center gap-gutter-md min-w-0">
          <img
            src={AVATARS.avatar1}
            alt="Lingkan M."
            className="w-10 h-10 rounded-full object-cover shrink-0"
          />
          <div className="min-w-0">
            <p
              data-design-text-token="label-lg"
              className="font-label text-label-lg truncate"
            >
              Lingkan M.
            </p>
            <p
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-light-on-surface-muted truncate"
            >
              UI / UX designer
            </p>
          </div>
        </div>
        <div className="flex items-center gap-gutter-xs shrink-0">
          <button
            type="button"
            aria-label="Messages"
            className="w-9 h-9 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface hover:bg-light-surface-muted"
          >
            <span className="material-symbols-outlined text-title-md">mail</span>
          </button>
          <button
            type="button"
            aria-label="Notifications"
            className="relative w-9 h-9 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface hover:bg-light-surface-muted"
          >
            <span className="material-symbols-outlined text-title-md">
              notifications
            </span>
            <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-lime-accent" />
          </button>
        </div>
      </div>

      {/* Recent Meeting */}
      <article className="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between">
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md"
          >
            Recent Meeting
          </h2>
          <button
            type="button"
            aria-label="Edit recent meeting"
            className="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted"
          >
            <span className="material-symbols-outlined text-body-md">edit</span>
          </button>
        </header>

        <div className="relative rounded-xl overflow-hidden bg-forest-card text-on-forest-card p-gutter-lg flex flex-col gap-gutter-md">
          <img
            src={BG_GREEN_ORGANIC}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-85"
          />
          <div className="relative z-10 flex items-start justify-between gap-gutter-sm">
            <div>
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-light-surface"
              >
                Design Team
              </h3>
              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-light-surface/80 mt-gutter-xs text-pretty"
              >
                Discuss of design task for the month!
              </p>
            </div>
            <div className="flex items-center -space-x-2 shrink-0">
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
              <span
                data-design-text-token="label-sm"
                className="w-6 h-6 rounded-full bg-coral-accent text-on-coral-accent flex items-center justify-center font-label text-label-sm border border-light-surface"
              >
                8+
              </span>
            </div>
          </div>
          <div className="relative z-10 flex items-center justify-between gap-gutter-sm pt-gutter-xs">
            <div className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-light-surface/30 bg-charcoal-sidebar/40 text-light-surface">
              <span className="material-symbols-outlined text-body-md">
                schedule
              </span>
              <span
                data-design-text-token="body-sm"
                className="font-body text-body-sm tabular-nums"
              >
                01:00 PM - 02:30 PM
              </span>
            </div>
            <button
              type="button"
              aria-label="Join video call"
              className="w-9 h-9 rounded-md bg-lime-accent text-on-lime-accent flex items-center justify-center hover:opacity-90"
            >
              <span
                className="material-symbols-outlined text-title-md"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                videocam
              </span>
            </button>
          </div>
        </div>
      </article>

      {/* Schedule Meeting */}
      <article className="bg-light-surface rounded-xl p-gutter-lg border border-light-outline/60 flex-1 flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between">
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md"
          >
            Schedule Meeting
          </h2>
          <button
            type="button"
            aria-label="Add scheduled meeting"
            className="w-8 h-8 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface-muted hover:bg-light-surface-muted"
          >
            <span className="material-symbols-outlined text-body-md">
              event_available
            </span>
          </button>
        </header>

        <div className="flex flex-col gap-gutter-md">
          {/* Meeting 1 (Active Dark) */}
          <div className="bg-charcoal-sidebar text-on-charcoal-sidebar rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-gutter-xs text-on-charcoal-sidebar/80">
                <span className="w-2 h-2 rounded-full bg-lime-accent" />
                <span
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm tabular-nums"
                >
                  03:00 - 04:30 PM
                </span>
              </span>
              <span className="material-symbols-outlined text-title-md text-on-charcoal-sidebar/60">
                more_horiz
              </span>
            </div>
            <h3
              data-design-text-token="title-md"
              className="font-title text-title-md"
            >
              Residential Onboarding
            </h3>
            <div className="flex items-center justify-between pt-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <div className="flex -space-x-1.5">
                  <img
                    src={AVATARS.avatar1}
                    alt=""
                    className="w-6 h-6 rounded-full object-cover border border-charcoal-sidebar"
                  />
                  <img
                    src={AVATARS.avatar2}
                    alt=""
                    className="w-6 h-6 rounded-full object-cover border border-charcoal-sidebar"
                  />
                </div>
                <span
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-charcoal-sidebar/70 tabular-nums"
                >
                  12+ members
                </span>
              </div>
              <div className="flex items-center gap-gutter-xs">
                <button
                  type="button"
                  aria-label="Confirm"
                  className="w-6 h-6 rounded-full bg-lavender-accent text-on-lavender-accent flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-body-sm">
                    check
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Decline"
                  className="w-6 h-6 rounded-full bg-coral-accent text-on-coral-accent flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-body-sm">
                    close
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Meeting 2 */}
          <div className="bg-light-surface-muted text-light-on-surface rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-gutter-xs text-light-on-surface-muted">
                <span className="material-symbols-outlined text-body-sm">
                  schedule
                </span>
                <span
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm tabular-nums"
                >
                  05:00 - 06:00 PM
                </span>
              </span>
              <span className="material-symbols-outlined text-title-md text-light-on-surface-muted">
                more_horiz
              </span>
            </div>
            <h3
              data-design-text-token="title-md"
              className="font-title text-title-md"
            >
              Build Dashboard
            </h3>
            <div className="flex items-center justify-between pt-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <div className="flex -space-x-1.5">
                  <img
                    src={AVATARS.avatar3}
                    alt=""
                    className="w-6 h-6 rounded-full object-cover border border-light-surface"
                  />
                  <img
                    src={AVATARS.avatar4}
                    alt=""
                    className="w-6 h-6 rounded-full object-cover border border-light-surface"
                  />
                </div>
                <span
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-light-on-surface-muted tabular-nums"
                >
                  8+ members
                </span>
              </div>
              <div className="flex items-center gap-gutter-xs">
                <button
                  type="button"
                  aria-label="Confirm"
                  className="w-6 h-6 rounded-full bg-lavender-accent text-on-lavender-accent flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-body-sm">
                    check
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Decline"
                  className="w-6 h-6 rounded-full bg-light-on-surface-muted text-light-surface flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-body-sm">
                    close
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Meeting 3 */}
          <div className="bg-light-surface-muted text-light-on-surface rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-gutter-xs text-light-on-surface-muted">
                <span className="material-symbols-outlined text-body-sm">
                  schedule
                </span>
                <span
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm tabular-nums"
                >
                  07:00 - 08:00 PM
                </span>
              </span>
              <span className="material-symbols-outlined text-title-md text-light-on-surface-muted">
                more_horiz
              </span>
            </div>
            <h3
              data-design-text-token="title-md"
              className="font-title text-title-md"
            >
              Optimize Page Load
            </h3>
            <div className="flex items-center justify-between pt-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <div className="flex -space-x-1.5">
                  <img
                    src={AVATARS.avatar2}
                    alt=""
                    className="w-6 h-6 rounded-full object-cover border border-light-surface"
                  />
                  <img
                    src={AVATARS.avatar1}
                    alt=""
                    className="w-6 h-6 rounded-full object-cover border border-light-surface"
                  />
                </div>
                <span
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-light-on-surface-muted tabular-nums"
                >
                  14+ members
                </span>
              </div>
              <div className="flex items-center gap-gutter-xs">
                <button
                  type="button"
                  aria-label="Confirm"
                  className="w-6 h-6 rounded-full bg-lavender-accent text-on-lavender-accent flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-body-sm">
                    check
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Decline"
                  className="w-6 h-6 rounded-full bg-light-on-surface-muted text-light-surface flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-body-sm">
                    close
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </aside>
  );
}
