import { ROLE_PERMISSIONS, Role } from "@/types/roles";

export const hasPermission = (role: Role, permission: string) => {
  return ROLE_PERMISSIONS[role]?.includes(permission);
};