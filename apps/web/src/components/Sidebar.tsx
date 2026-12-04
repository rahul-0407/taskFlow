import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import { useActiveTimer } from "../features/timer/ActiveTimerContext";
import { formatElapsedHHMMSS } from "../lib/formatDuration";
import { SidebarTimerWidget } from "./SidebarTimerWidget";

interface NavItem {
  to: string;
  label: string;
  icon: string;
}

const NAV_ITEMS: NavItem[] = [
  { to: "/", label: "Dashboard", icon: "grid_view" },
  { to: "/tasks", label: "Tasks", icon: "task" },
  { to: "/calendar", label: "Calendar", icon: "calendar_month" },
  { to: "/time-logs", label: "Time Logs", icon: "history" },
  { to: "/analytics", label: "Analytics", icon: "bar_chart" },
  { to: "/settings", label: "Settings", icon: "settings" },
];

export function Sidebar() {
  const { logout } = useAuth();
  const { activeTimer, elapsedSeconds } = useActiveTimer();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileOpen]);

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  const sidebarContent = (
    <>
      <div className="flex flex-col gap-gutter-xl">
        {/* Brand Header */}
        <div className="flex items-center justify-between px-gutter-xs pt-gutter-xs">
          <NavLink to="/" className="flex items-center gap-gutter-sm">
            <span className="w-8 h-8 rounded-full bg-lime-accent text-on-lime-accent flex items-center justify-center">
              <span
                className="material-symbols-outlined text-title-md"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                layers
              </span>
            </span>
            <span className="font-headline text-headline-md text-on-charcoal-sidebar">
              TaskFlow
            </span>
          </NavLink>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden w-8 h-8 rounded-full border border-on-charcoal-sidebar/20 flex items-center justify-center text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar"
          >
            <span className="material-symbols-outlined text-title-md">
              close
            </span>
          </button>
        </div>

        {/* Primary Navigation */}
        <nav aria-label="Main navigation" className="flex flex-col gap-gutter-xs">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                isActive
                  ? "flex items-center justify-between px-gutter-md py-gutter-sm rounded-full bg-charcoal-elevated text-on-charcoal-elevated"
                  : "flex items-center justify-between px-gutter-md py-gutter-sm rounded-full text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar"
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-gutter-md">
                    <span
                      className={`material-symbols-outlined text-title-md ${
                        isActive ? "text-lime-accent" : ""
                      }`}
                      style={
                        isActive ? { fontVariationSettings: "'FILL' 1" } : undefined
                      }
                    >
                      {item.icon}
                    </span>
                    <span
                      className={
                        isActive
                          ? "font-label text-label-lg"
                          : "font-body text-body-md"
                      }
                    >
                      {item.label}
                    </span>
                  </span>
                  {isActive ? (
                    <span className="material-symbols-outlined text-body-md text-on-charcoal-elevated/70">
                      arrow_forward
                    </span>
                  ) : null}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-gutter-md">
        <SidebarTimerWidget />

        <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-on-charcoal-sidebar/10">
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="flex items-center gap-gutter-md px-gutter-md py-gutter-xs text-on-charcoal-sidebar/70 hover:text-on-charcoal-sidebar text-left"
          >
            <span className="material-symbols-outlined text-title-md">
              logout
            </span>
            <span className="font-body text-body-md">Log out</span>
          </button>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile / Tablet Compact Header */}
      <div className="lg:hidden bg-charcoal-sidebar text-on-charcoal-sidebar rounded-2xl px-gutter-lg py-gutter-sm flex items-center justify-between gap-gutter-md">
        <NavLink to="/" className="flex items-center gap-gutter-sm">
          <span className="w-8 h-8 rounded-full bg-lime-accent text-on-lime-accent flex items-center justify-center">
            <span
              className="material-symbols-outlined text-title-md"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              layers
            </span>
          </span>
          <span className="font-headline text-headline-md text-on-charcoal-sidebar">
            TaskFlow
          </span>
        </NavLink>

        <div className="flex items-center gap-gutter-sm">
          {activeTimer ? (
            <NavLink
              to={`/tasks/${activeTimer.taskId}`}
              className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-charcoal-elevated text-lime-accent font-label text-label-sm tabular-nums"
            >
              <span className="w-2 h-2 rounded-full bg-lime-accent animate-pulse" />
              <span>{formatElapsedHHMMSS(elapsedSeconds)}</span>
            </NavLink>
          ) : null}
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={isMobileOpen}
            onClick={() => setIsMobileOpen(true)}
            className="w-9 h-9 rounded-full border border-on-charcoal-sidebar/20 flex items-center justify-center text-on-charcoal-sidebar"
          >
            <span className="material-symbols-outlined text-title-md">menu</span>
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {isMobileOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-charcoal-sidebar/50"
            onClick={() => setIsMobileOpen(false)}
          />
          <aside className="relative z-10 w-[260px] max-w-[85vw] h-full bg-charcoal-sidebar text-on-charcoal-sidebar p-gutter-lg flex flex-col justify-between gap-gutter-xl overflow-y-auto">
            {sidebarContent}
          </aside>
        </div>
      ) : null}

      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:flex bg-charcoal-sidebar text-on-charcoal-sidebar rounded-2xl p-gutter-lg flex-col justify-between gap-gutter-xl">
        {sidebarContent}
      </aside>
    </>
  );
}
