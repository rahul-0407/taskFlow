import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TopBar } from "../components/TopBar";
import { useAuth } from "../features/auth/AuthContext";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { formatShortDate, getBrowserTimeZone } from "../lib/formatDuration";

export function SettingsPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const timeZone = getBrowserTimeZone();

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      navigate("/login", { replace: true });
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <DashboardLayout showRightSidebar={false}>
      <TopBar searchPlaceholder="Account settings..." />

      <section className="px-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          Settings
        </h1>
        <p className="font-body text-body-md text-light-on-surface-muted">
          Manage your TaskFlow account details and active session.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-start">
        {/* Account Details Card */}
        <article className="bg-light-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col gap-gutter-lg">
          <header className="flex items-center gap-gutter-md">
            <span className="w-11 h-11 rounded-full bg-charcoal-sidebar text-lime-accent flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-md">
                person
              </span>
            </span>
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Account Information
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-muted">
                Loaded from your authenticated session
              </p>
            </div>
          </header>

          <dl className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-light-outline/60">
            <div className="flex items-center justify-between gap-gutter-md">
              <dt className="font-body text-body-md text-light-on-surface-muted">
                Name
              </dt>
              <dd className="font-label text-label-lg text-light-on-surface">
                {user?.name ?? "—"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-gutter-md">
              <dt className="font-body text-body-md text-light-on-surface-muted">
                Email
              </dt>
              <dd className="font-label text-label-lg text-light-on-surface">
                {user?.email ?? "—"}
              </dd>
            </div>
            {user?.createdAt ? (
              <div className="flex items-center justify-between gap-gutter-md">
                <dt className="font-body text-body-md text-light-on-surface-muted">
                  Member Since
                </dt>
                <dd className="font-label text-label-lg text-light-on-surface tabular-nums">
                  {formatShortDate(user.createdAt)}
                </dd>
              </div>
            ) : null}
            <div className="flex items-center justify-between gap-gutter-md">
              <dt className="font-body text-body-md text-light-on-surface-muted">
                Browser Timezone
              </dt>
              <dd className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-muted font-label text-label-sm text-light-on-surface">
                {timeZone}
              </dd>
            </div>
          </dl>
        </article>

        {/* Session & Sign Out Card */}
        <article className="bg-light-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col gap-gutter-lg">
          <header className="flex items-center gap-gutter-md">
            <span className="w-11 h-11 rounded-full bg-status-pending-bg text-on-status-pending-bg flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-md">
                logout
              </span>
            </span>
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Session
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-muted">
                Sign out of your TaskFlow account on this browser
              </p>
            </div>
          </header>

          <p className="font-body text-body-md text-light-on-surface-muted">
            Signing out clears your HTTP-only authentication cookie. Any active
            timer running on the server will continue until stopped.
          </p>

          <div>
            <button
              type="button"
              disabled={isLoggingOut}
              onClick={() => void handleLogout()}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-title-md">
                logout
              </span>
              <span>{isLoggingOut ? "Signing out..." : "Log Out"}</span>
            </button>
          </div>
        </article>
      </section>
    </DashboardLayout>
  );
}
