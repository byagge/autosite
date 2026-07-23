import { NextResponse } from "next/server";
import { readCollection, writeCollection } from "@/lib/db";
import type { VisitorSession } from "@/data/sessions";
import { deviceLabel, getClientIp } from "@/lib/device";

/** Register / heartbeat a visitor session (public). */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { id?: string };
  if (!body.id || typeof body.id !== "string") {
    return NextResponse.json({ error: "id required" }, { status: 400 });
  }

  const now = new Date().toISOString();
  const ip = getClientIp(request);
  const userAgent = request.headers.get("user-agent") ?? "";
  const device = deviceLabel(userAgent);

  const sessions = await readCollection<VisitorSession[]>("sessions");
  const idx = sessions.findIndex((s) => s.id === body.id);

  if (idx === -1) {
    const session: VisitorSession = {
      id: body.id,
      ip,
      device,
      userAgent,
      lastSeen: now,
      createdAt: now,
    };
    sessions.unshift(session);
  } else {
    sessions[idx] = {
      ...sessions[idx],
      ip,
      device,
      userAgent,
      lastSeen: now,
    };
  }

  // Keep last 200 sessions
  const trimmed = sessions
    .sort((a, b) => b.lastSeen.localeCompare(a.lastSeen))
    .slice(0, 200);
  await writeCollection("sessions", trimmed);

  const session = trimmed.find((s) => s.id === body.id)!;
  return NextResponse.json({ data: session });
}
