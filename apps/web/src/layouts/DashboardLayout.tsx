import type { ReactNode } from "react";
import { Sidebar } from "../components/Sidebar";
import { RightSidebar } from "../components/RightSidebar";

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen w-full p-gutter-lg grid grid-cols-1 lg:grid-cols-[236px_1fr_316px] gap-gutter-lg">
      <Sidebar />
      <main className="flex flex-col gap-gutter-lg min-w-0">{children}</main>
      <RightSidebar />
    </div>
  );
}
