import { getMembership, type Role } from "./store";

const roleRank: Record<Role, number> = {
  OWNER: 4,
  ADMIN: 3,
  EDITOR: 2,
  VIEWER: 1,
};

export function hasRoleAtLeast(role: Role, required: Role) {
  return roleRank[role] >= roleRank[required];
}

export function getRoleForOrg(userId: string, organisationId: string) {
  const membership = getMembership(userId, organisationId);
  return membership?.role ?? null;
}
