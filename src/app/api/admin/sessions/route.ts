import { NextResponse } from "next/server";
import { readCollection } from "@/lib/db";
import type { VisitorSession } from "@/data/sessions";
import { requireAdmin } from "@/lib/admin/guard";

/** List visitor sessions for admin messenger. */
export async function GET(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const sessions = await readCollection<VisitorSession[]>("sessions");
  const sorted = [...sessions].sort((a, b) =>
    b.lastSeen.localeCompare(a.lastSeen),
  );
  return NextResponse.json({ data: sorted });
}
