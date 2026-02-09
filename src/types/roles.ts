export type Role = "superadmin" | "manager" | "developer";

export interface RolePermissions {
  [key: string]: string[];
}

export const ROLE_PERMISSIONS: RolePermissions = {
  superadmin: ["dashboard:isenable", "tasks:isenable", "usermanagement:isenable", "managerolepermission:isenable"],
  manager: ["dashboard:isenable", "tasks:isenable"],
  developer: ["dashboard:isenable", "tasks:isenable"],
};