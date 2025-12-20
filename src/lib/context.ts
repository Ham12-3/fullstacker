import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME } from "./auth";
import { getSession, getUserById, listOrgsForUser } from "./store";

const ORG_COOKIE = "fs_org_id";

export async function getCurrentUserId() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!sessionId) return null;
  const session = getSession(sessionId);
  if (!session) return null;
  if (Date.parse(session.expiresAt) <= Date.now()) return null;
  return session.userId;
}

export async function getCurrentUser() {
  const userId = await getCurrentUserId();
  if (!userId) return null;
  return getUserById(userId);
}

export async function getCurrentOrgId() {
  const cookieStore = await cookies();
  const userId = await getCurrentUserId();
  if (!userId) return null;
  const available = listOrgsForUser(userId);
  const cookieOrgId = cookieStore.get(ORG_COOKIE)?.value;
  if (cookieOrgId && available.some((o) => o.id === cookieOrgId)) return cookieOrgId;
  return available[0]?.id ?? null;
}

export function getOrgCookieName() {
  return ORG_COOKIE;
}
