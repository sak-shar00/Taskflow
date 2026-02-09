// src/components/sidebar/AppSidebar.tsx
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { MENU_ITEMS } from "@/components/sidebar/menuItems";
import { useSelector, useDispatch } from "react-redux";
import { hasPermission } from "@/accessControl/hasPermission";
import type { RootState } from "@/app/store";
import { logout } from "@/redux/features/authSlice";

const AppSidebar: React.FC = () => {
  const role = useSelector((state: RootState) => state.auth.user?.role);
  const name = useSelector((state: RootState) => state.auth.user?.name);

  const allowedMenu = MENU_ITEMS.filter((item) =>
    item.permission ? hasPermission(role!, item.permission) : true
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <aside className="w-64 bg-[#213448] text-white min-h-screen p-6 flex flex-col">
      <h1 className="text-2xl font-bold mb-2">TaskFlow</h1>
      {name && (
        <p className="mb-6 text-sm">
          Welcome, <span className="font-semibold">{name}</span>
        </p>
      )}

      <nav className="flex flex-col gap-3">
        {allowedMenu.map((item) => (
          <NavLink
            key={item.url}
            to={item.url}
            className={({ isActive }) =>
              `p-3 rounded-lg transition-colors ${
                isActive ? "bg-[#547792]" : "hover:bg-[#547792]/70"
              }`
            }
          >
            {item.title}
          </NavLink>
        ))}
      </nav>

      {/* Logout button at the bottom */}
      <button
        onClick={handleLogout}
        className="mt-auto p-2 rounded-lg text-white "
      >
        Logout
      </button>
    </aside>
  );
};

export default AppSidebar;