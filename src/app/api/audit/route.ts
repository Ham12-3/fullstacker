import { NextResponse } from "next/server";
import { getCurrentOrgId, getCurrentUserId } from "@/lib/context";
import { listAuditEvents } from "@/lib/store";
import { getRoleForOrg } from "@/lib/rbac";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const orgId = url.searchParams.get("orgId") ?? (await getCurrentOrgId());
  const q = url.searchParams.get("q") ?? undefined;
  if (!orgId) return NextResponse.json({ events: [] });
  const userId = await getCurrentUserId();
  if (!userId) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  const role = getRoleForOrg(userId, orgId);
  if (!role) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  return NextResponse.json({ events: listAuditEvents(orgId, q) });
}
