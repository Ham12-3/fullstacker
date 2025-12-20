import { NextResponse } from "next/server";
import { getCurrentOrgId, getCurrentUserId } from "@/lib/context";
import { listOrgsForUser } from "@/lib/store";

export async function GET() {
  const userId = await getCurrentUserId();
  if (!userId) return NextResponse.json({ orgs: [], currentOrgId: null });
  const orgs = listOrgsForUser(userId);
  return NextResponse.json({ orgs, currentOrgId: await getCurrentOrgId() });
}
