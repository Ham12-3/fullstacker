import { NextResponse } from "next/server";
import { getCurrentOrgId, getCurrentUserId, getCurrentUser } from "@/lib/context";
import { getRoleForOrg, hasRoleAtLeast } from "@/lib/rbac";
import {
  getMembership,
  getOrganisation,
  inviteMember,
  listMembersForOrg,
  setMemberRole,
  type Role,
} from "@/lib/store";

function isRole(value: unknown): value is Role {
  return value === "OWNER" || value === "ADMIN" || value === "EDITOR" || value === "VIEWER";
}

export async function GET() {
  const orgId = await getCurrentOrgId();
  if (!orgId) return NextResponse.json({ organisation: null, members: [] });

  const userId = await getCurrentUserId();
  if (!userId) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const organisation = getOrganisation(orgId);
  const membership = getMembership(userId, orgId);

  return NextResponse.json({
    organisation,
    membership,
    members: listMembersForOrg(orgId),
  });
}

export async function POST(request: Request) {
  const orgId = await getCurrentOrgId();
  if (!orgId) return NextResponse.json({ error: "No organisation selected" }, { status: 400 });

  const userId = await getCurrentUserId();
  const user = await getCurrentUser();
  if (!userId || !user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const role = getRoleForOrg(userId, orgId);
  if (!role || !hasRoleAtLeast(role, "ADMIN")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json().catch(() => null)) as unknown as {
    email?: string;
    role?: Role;
  } | null;

  const email = body?.email?.trim();
  const inviteRole = body?.role;
  if (!email) return NextResponse.json({ error: "Email is required" }, { status: 400 });
  if (!isRole(inviteRole)) return NextResponse.json({ error: "Invalid role" }, { status: 400 });
  if (inviteRole === "OWNER" && role !== "OWNER") {
    return NextResponse.json({ error: "Only Owners can invite Owners" }, { status: 403 });
  }

  const invitedUser = inviteMember({
    organisationId: orgId,
    email,
    role: inviteRole,
    actorEmail: user.email,
  });
  if (!invitedUser) return NextResponse.json({ error: "Invite failed" }, { status: 400 });

  return NextResponse.json({ ok: true, user: invitedUser });
}

export async function PATCH(request: Request) {
  const orgId = await getCurrentOrgId();
  if (!orgId) return NextResponse.json({ error: "No organisation selected" }, { status: 400 });

  const actorId = await getCurrentUserId();
  const actorUser = await getCurrentUser();
  if (!actorId || !actorUser) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const role = getRoleForOrg(actorId, orgId);
  if (!role || !hasRoleAtLeast(role, "ADMIN")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json().catch(() => null)) as unknown as {
    userId?: string;
    role?: Role;
  } | null;

  const userId = body?.userId;
  const nextRole = body?.role;
  if (!userId) return NextResponse.json({ error: "userId is required" }, { status: 400 });
  if (!isRole(nextRole)) return NextResponse.json({ error: "Invalid role" }, { status: 400 });
  if (nextRole === "OWNER" && role !== "OWNER") {
    return NextResponse.json({ error: "Only Owners can assign Owner" }, { status: 403 });
  }

  const actorMembership = getMembership(actorId, orgId);
  if (actorMembership?.role === "OWNER" && userId === actorId && nextRole !== "OWNER") {
    return NextResponse.json({ error: "Cannot remove your own Owner role" }, { status: 400 });
  }

  const membership = setMemberRole({
    organisationId: orgId,
    userId,
    role: nextRole,
    actorEmail: actorUser.email,
  });
  if (!membership) return NextResponse.json({ error: "Membership not found" }, { status: 404 });

  return NextResponse.json({ ok: true, membership });
}

