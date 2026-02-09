// src/pages/Dashboard
import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";

const Dashboard: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  const roleMessage = () => {
    switch (user?.role) {
      case "superadmin":
        return "You have full access to the system.";
      case "manager":
        return "You can manage tasks and your team.";
      case "developer":
        return "You can see your tasks and update progress.";
      default:
        return "";
    }
  };

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow p-6 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-[#213448]">
          Welcome, {user?.name}!
        </h1>
        <p className="text-gray-600 mb-4">
          Role: <strong>{user?.role}</strong>
        </p>
        <p className="text-gray-700">{roleMessage()}</p>
      </div>
    </div>
  );
};

export default Dashboard;