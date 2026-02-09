// src/layouts/DashboardLayout.tsx
import React from "react";
import { Outlet } from "react-router-dom";
import AppSidebar from "@/components/sidebar/AppSidebar";

const DashboardLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-[#EAE0CF]">
      {/* Sidebar */}
      <AppSidebar />

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;