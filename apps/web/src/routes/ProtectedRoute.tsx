import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import { ActiveTimerProvider } from "../features/timer/ActiveTimerContext";

function AuthLoadingScreen() {
  return (
    <div className="min-h-screen w-full bg-light-surface-muted flex items-center justify-center p-gutter-lg">
      <div className="flex items-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-surface border border-light-outline/60 font-body text-body-md text-light-on-surface-muted">
        <span
          className="w-4 h-4 rounded-full border-2 border-light-on-surface-muted/30 border-t-charcoal-sidebar animate-spin"
          aria-hidden="true"
        />
        <span>Checking session...</span>
      </div>
    </div>
  );
}

export function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <AuthLoadingScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <ActiveTimerProvider>
      <Outlet />
    </ActiveTimerProvider>
  );
}
