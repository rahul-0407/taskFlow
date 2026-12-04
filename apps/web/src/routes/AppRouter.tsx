import { useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import { AnalyticsPage } from "../pages/AnalyticsPage";
import { CalendarPage } from "../pages/CalendarPage";
import { DashboardPage } from "../pages/DashboardPage";
import { LoginPage } from "../pages/LoginPage";
import { SettingsPage } from "../pages/SettingsPage";
import { SignupPage } from "../pages/SignupPage";
import { TaskDetailPage } from "../pages/TaskDetailPage";
import { TasksPage } from "../pages/TasksPage";
import { TimeLogsPage } from "../pages/TimeLogsPage";
import { GuestRoute } from "./GuestRoute";
import { ProtectedRoute } from "./ProtectedRoute";

const ROUTE_TITLES: Record<string, string> = {
  "/login": "TaskFlow - Sign In",
  "/signup": "TaskFlow - Sign Up",
  "/": "TaskFlow - Dashboard",
  "/tasks": "TaskFlow - Tasks",
  "/calendar": "TaskFlow - Calendar",
  "/time-logs": "TaskFlow - Time Logs",
  "/analytics": "TaskFlow - Analytics",
  "/settings": "TaskFlow - Settings",
};

function DocumentTitleSync() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname.startsWith("/tasks/")) return;
    document.title = ROUTE_TITLES[pathname] ?? "TaskFlow";
  }, [pathname]);

  return null;
}

function CatchAllRedirect() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  return <Navigate to={isAuthenticated ? "/" : "/login"} replace />;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <DocumentTitleSync />
      <Routes>
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/tasks/:id" element={<TaskDetailPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/time-logs" element={<TimeLogsPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/team" element={<Navigate to="/time-logs" replace />} />
        </Route>

        <Route path="*" element={<CatchAllRedirect />} />
      </Routes>
    </BrowserRouter>
  );
}
