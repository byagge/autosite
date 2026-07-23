import { NextResponse } from "next/server";
import { readCollection, writeCollection } from "@/lib/db";
import type { NotificationMessage } from "@/data/notifications";
import { requireAdmin } from "@/lib/admin/guard";

/** Admin: list messages (optional ?sessionId=). */
export async function GET(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const sessionId = new URL(request.url).searchParams.get("sessionId");
  const all = await readCollection<NotificationMessage[]>("notifications");
  const data = (sessionId
    ? all.filter((n) => n.sessionId === sessionId)
    : all
  ).sort((a, b) => a.createdAt.localeCompare(b.createdAt));

  return NextResponse.json({ data });
}

/** Admin: send a notification to a visitor session. */
export async function POST(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const body = (await request.json().catch(() => ({}))) as {
    sessionId?: string;
    title?: string;
    body?: string;
  };

  const title = body.title?.trim() ?? "";
  const text = body.body?.trim() ?? "";
  if (!body.sessionId || !title || !text) {
    return NextResponse.json(
      { error: "sessionId, title and body are required" },
      { status: 400 },
    );
  }

  const message: NotificationMessage = {
    id: String(Date.now()),
    sessionId: body.sessionId,
    title,
    body: text,
    createdAt: new Date().toISOString(),
    read: false,
  };

  const all = await readCollection<NotificationMessage[]>("notifications");
  all.push(message);
  await writeCollection("notifications", all);

  return NextResponse.json({ data: message }, { status: 201 });
}
