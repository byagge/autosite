import { NextResponse } from "next/server";
import { readSettings } from "@/lib/db";
import { requireAdmin } from "@/lib/admin/guard";
import {
  hasTelegramCredentials,
  sendTelegramMessage,
} from "@/lib/telegram";

export async function POST(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const settings = await readSettings();
  if (!hasTelegramCredentials(settings)) {
    return NextResponse.json(
      {
        error:
          "Save a valid bot token and group chat ID first, then try again.",
      },
      { status: 400 },
    );
  }

  const result = await sendTelegramMessage(
    settings.telegram.botToken,
    settings.telegram.chatId,
    `<b>✅ ${settings.siteName}</b>\nTelegram connection works.\n<i>${new Date().toISOString()}</i>`,
  );

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
