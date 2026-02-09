// src/routes/RoutesAll.tsx
import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import DashboardLayout from "@/layouts/DashboardLayout";
import { hasPermission } from "@/accessControl/hasPermission";

// Pages
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Tasks from "@/pages/Tasks/index";
import TaskForm from "@/pages/Tasks/TaskForm";
import Users from "@/pages/Users/index";
import UserForm from "@/pages/Users/UserForm";

interface UserType {
  role: "superadmin" | "manager" | "developer";
}

interface ProtectedRouteProps {
  user: UserType;
  permission: string;
  element: JSX.Element;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ user, permission, element }) => {
  return hasPermission(user.role, permission) ? element : <Navigate to="/app/dashboard" />;
};

const RoutesAll: React.FC = () => {
  const role = useSelector((state: RootState) => state.auth.user?.role);
  const isAuthenticated = !!role;

  const [user, setUser] = useState<UserType>({ role: role || "developer" });

  useEffect(() => {
    if (role) setUser({ role });
  }, [role]);

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={isAuthenticated ? <Navigate to="/app/dashboard" /> : <Login />} />
      <Route path="/forgotpassword" element={<div>Forgot Password</div>} />

      {/* Protected Routes */}
      {isAuthenticated && (
        <Route element={<DashboardLayout />}>
          {/* Dashboard */}
          <Route
            path="/app/dashboard"
            element={<ProtectedRoute user={user} permission="dashboard:isenable" element={<Dashboard />} />}
          />

          {/* Tasks */}
          <Route
            path="/app/tasks"
            element={<ProtectedRoute user={user} permission="tasks:isenable" element={<Tasks />} />}
          />
          <Route
            path="/app/tasks/new"
            element={<ProtectedRoute user={user} permission="tasks:isenable" element={<TaskForm />} />}
          />

          {/* Users */}
          <Route
            path="/app/users"
            element={<ProtectedRoute user={user} permission="usermanagement:isenable" element={<Users />} />}
          />
          <Route
            path="/app/users/new"
            element={<ProtectedRoute user={user} permission="usermanagement:isenable" element={<UserForm />} />}
          />
        </Route>
      )}

      {/* Catch-all */}
      <Route path="*" element={isAuthenticated ? <Navigate to="/app/dashboard" /> : <Navigate to="/login" />} />
    </Routes>
  );
};

export default RoutesAll;