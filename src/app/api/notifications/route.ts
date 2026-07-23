import { NextResponse } from "next/server";
import { readCollection, writeCollection } from "@/lib/db";
import type { NotificationMessage } from "@/data/notifications";

/** Public: notifications for a visitor session. */
export async function GET(request: Request) {
  const sessionId = new URL(request.url).searchParams.get("sessionId");
  if (!sessionId) {
    return NextResponse.json({ error: "sessionId required" }, { status: 400 });
  }

  const all = await readCollection<NotificationMessage[]>("notifications");
  const data = all
    .filter((n) => n.sessionId === sessionId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return NextResponse.json({ data });
}

/** Public: mark notifications as read for a session. */
export async function PATCH(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    sessionId?: string;
    ids?: string[];
    all?: boolean;
  };

  if (!body.sessionId) {
    return NextResponse.json({ error: "sessionId required" }, { status: 400 });
  }

  const all = await readCollection<NotificationMessage[]>("notifications");
  let changed = false;

  const next = all.map((n) => {
    if (n.sessionId !== body.sessionId) return n;
    if (n.read) return n;
    if (body.all || (body.ids && body.ids.includes(n.id))) {
      changed = true;
      return { ...n, read: true };
    }
    return n;
  });

  if (changed) await writeCollection("notifications", next);
  return NextResponse.json({ ok: true });
}
