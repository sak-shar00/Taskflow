import { LayoutGrid, Box, Users, ShieldCheck, Building } from "lucide-react";

export interface MenuItem {
  title: string;
  url: string;
  icon?: any;
  permission?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  { title: "Dashboard", url: "/app/dashboard", icon: LayoutGrid, permission: "dashboard:isenable" },
  { title: "Tasks", url: "/app/tasks", icon: Box, permission: "tasks:isenable" },
  { title: "Users", url: "/app/users", icon: Users, permission: "usermanagement:isenable" },

];