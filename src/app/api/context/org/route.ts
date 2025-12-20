import { NextResponse } from "next/server";
import { getOrgCookieName, getCurrentUserId } from "@/lib/context";
import { listOrgsForUser } from "@/lib/store";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as unknown as {
    organisationId?: string;
  } | null;

  const userId = await getCurrentUserId();
  if (!userId) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const organisationId = body?.organisationId;
  const available = listOrgsForUser(userId);
  if (!organisationId || !available.some((o) => o.id === organisationId)) {
    return NextResponse.json({ error: "Invalid organisationId" }, { status: 400 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(getOrgCookieName(), organisationId, {
    path: "/",
    sameSite: "lax",
  });
  return res;
}
