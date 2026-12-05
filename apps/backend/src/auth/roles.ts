import { SetMetadata } from "@nestjs/common";
import type { RoleName } from "@duct/shared-types";

export const ROLES_KEY = "roles";
export const Roles = (...roles: RoleName[]) => SetMetadata(ROLES_KEY, roles);
export const Public = () => SetMetadata("isPublic", true);

export interface AuthUser {
  id: string;
  email: string;
  role: RoleName;
}
