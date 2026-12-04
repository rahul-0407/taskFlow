import { BG_GREEN_ORGANIC } from "../data/mockData";

export function Sidebar() {
  return (
    <aside className="min-h-screen lg:min-h-0 bg-charcoal-sidebar text-on-charcoal-sidebar rounded-2xl p-gutter-lg flex flex-col justify-between gap-gutter-xl">
      <div className="flex flex-col gap-gutter-xl">
        {/* Brand Header */}
        <div className="flex items-center justify-between px-gutter-xs pt-gutter-xs">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-8 h-8 rounded-full bg-lime-accent text-on-lime-accent flex items-center justify-center">
              <span
                className="material-symbols-outlined text-title-md"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                layers
              </span>
            </span>
            <span
              data-design-text-token="headline-md"
              className="font-headline text-headline-md text-on-charcoal-sidebar"
            >
              TaskHub
            </span>
          </div>
          <button
            type="button"
            aria-label="Toggle sidebar"
            className="w-7 h-7 rounded-full border border-on-charcoal-sidebar/20 flex items-center justify-center text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar"
          >
            <span className="material-symbols-outlined text-body-md">
              dock_to_right
            </span>
          </button>
        </div>

        {/* Primary Navigation */}
        <nav aria-label="Main navigation" className="flex flex-col gap-gutter-xs">
          <a
            href="#dashboard"
            className="flex items-center justify-between px-gutter-md py-gutter-sm rounded-full bg-charcoal-elevated text-on-charcoal-elevated"
          >
            <span className="flex items-center gap-gutter-md">
              <span
                className="material-symbols-outlined text-title-md text-lime-accent"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                grid_view
              </span>
              <span
                data-design-text-token="label-lg"
                className="font-label text-label-lg"
              >
                Dashboard
              </span>
            </span>
            <span className="material-symbols-outlined text-body-md text-on-charcoal-elevated/70">
              arrow_forward
            </span>
          </a>
          <a
            href="#task"
            className="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar"
          >
            <span className="material-symbols-outlined text-title-md">task</span>
            <span
              data-design-text-token="body-md"
              className="font-body text-body-md"
            >
              Task
            </span>
          </a>
          <a
            href="#calender"
            className="flex items-center justify-between px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar"
          >
            <span className="flex items-center gap-gutter-md">
              <span className="material-symbols-outlined text-title-md">
                calendar_month
              </span>
              <span
                data-design-text-token="body-md"
                className="font-body text-body-md"
              >
                Calender
              </span>
            </span>
            <span
              data-design-text-token="label-sm"
              className="px-gutter-sm py-gutter-xs rounded-full bg-lavender-accent text-on-lavender-accent font-label text-label-sm"
            >
              6 New
            </span>
          </a>
          <a
            href="#analytics"
            className="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar"
          >
            <span className="material-symbols-outlined text-title-md">
              bar_chart
            </span>
            <span
              data-design-text-token="body-md"
              className="font-body text-body-md"
            >
              Analytics
            </span>
          </a>
          <a
            href="#team"
            className="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar"
          >
            <span className="material-symbols-outlined text-title-md">
              group
            </span>
            <span
              data-design-text-token="body-md"
              className="font-body text-body-md"
            >
              Team
            </span>
          </a>
        </nav>
      </div>

      {/* Go Premium Promo Card */}
      <div className="relative rounded-xl overflow-hidden bg-forest-card text-on-forest-card p-gutter-lg text-center flex flex-col items-center gap-gutter-md">
        <img
          src={BG_GREEN_ORGANIC}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-charcoal-sidebar/60" />
        <div className="relative z-10 flex flex-col items-center gap-gutter-sm">
          <div className="w-12 h-12 rounded-full bg-light-surface/20 backdrop-blur-md flex items-center justify-center mb-gutter-xs">
            <span
              className="material-symbols-outlined text-headline-lg text-light-surface"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              workspace_premium
            </span>
          </div>
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md text-light-surface"
          >
            Go Premium
          </h2>
          <p
            data-design-text-token="body-sm"
            className="font-body text-body-sm text-light-surface/80 text-pretty"
          >
            Unlock the full potential of Taskhub by trying the paid version
            today!
          </p>
          <button
            data-component-id="button-primary-lime"
            data-component-type="button"
            data-component-variant="primary"
            type="button"
            className="mt-gutter-xs w-full inline-flex items-center justify-center px-gutter-xl py-gutter-sm rounded-full bg-lime-accent text-on-lime-accent font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90"
          >
            <span data-design-text-token="label-lg">Get Started</span>
          </button>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-on-charcoal-sidebar/10">
        <a
          href="#information"
          className="flex items-center gap-gutter-md px-gutter-md py-gutter-xs text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar"
        >
          <span className="material-symbols-outlined text-title-md">info</span>
          <span
            data-design-text-token="body-md"
            className="font-body text-body-md"
          >
            Information
          </span>
        </a>
        <a
          href="#settings"
          className="flex items-center gap-gutter-md px-gutter-md py-gutter-xs text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar"
        >
          <span className="material-symbols-outlined text-title-md">
            settings
          </span>
          <span
            data-design-text-token="body-md"
            className="font-body text-body-md"
          >
            Settings
          </span>
        </a>
        <a
          href="#logout"
          className="flex items-center gap-gutter-md px-gutter-md py-gutter-xs text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar"
        >
          <span className="material-symbols-outlined text-title-md">
            logout
          </span>
          <span
            data-design-text-token="body-md"
            className="font-body text-body-md"
          >
            Log out
          </span>
        </a>
      </div>
    </aside>
  );
}
