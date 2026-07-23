import { NextResponse } from "next/server";
import {
  readSettings,
  updateSettings,
  toAdminSettingsView,
  type SettingsUpdateInput,
} from "@/lib/db";
import { requireAdmin } from "@/lib/admin/guard";

export async function GET(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const settings = await readSettings();
  return NextResponse.json({ data: toAdminSettingsView(settings) });
}

export async function PUT(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const raw = body as Record<string, unknown>;
  const input: SettingsUpdateInput = {};

  if (typeof raw.siteName === "string") input.siteName = raw.siteName;
  if (typeof raw.email === "string") input.email = raw.email;

  if (Array.isArray(raw.phones)) {
    input.phones = raw.phones as SettingsUpdateInput["phones"];
  }

  if (raw.telegram && typeof raw.telegram === "object" && !Array.isArray(raw.telegram)) {
    const tg = raw.telegram as Record<string, unknown>;
    input.telegram = {
      enabled: typeof tg.enabled === "boolean" ? tg.enabled : undefined,
      chatId: typeof tg.chatId === "string" ? tg.chatId : undefined,
      botToken: typeof tg.botToken === "string" ? tg.botToken : undefined,
    };
  }

  const settings = await updateSettings(input);
  return NextResponse.json({ data: toAdminSettingsView(settings) });
}
