import type { ReactNode } from "react";
import type { DailySummaryDto } from "@taskflow/shared";
import { RightSidebar } from "../components/RightSidebar";
import { Sidebar } from "../components/Sidebar";

interface DashboardLayoutProps {
  children: ReactNode;
  showRightSidebar?: boolean;
  customRightSidebar?: ReactNode;
  summary?: DailySummaryDto | null;
  onCreateTask?: () => void;
}

export function DashboardLayout({
  children,
  showRightSidebar = true,
  customRightSidebar,
  summary,
  onCreateTask,
}: DashboardLayoutProps) {
  return (
    <div
      className={
        showRightSidebar
          ? "min-h-screen w-full p-gutter-lg grid grid-cols-1 lg:grid-cols-[236px_1fr_316px] gap-gutter-lg"
          : "min-h-screen w-full p-gutter-lg grid grid-cols-1 lg:grid-cols-[236px_1fr] gap-gutter-lg"
      }
    >
      <Sidebar />
      <main className="flex flex-col gap-gutter-lg min-w-0">{children}</main>
      {showRightSidebar
        ? (customRightSidebar ?? (
            <RightSidebar summary={summary} onCreateTask={onCreateTask} />
          ))
        : null}
    </div>
  );
}
