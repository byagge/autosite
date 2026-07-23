import { NextResponse } from "next/server";
import { readSettings, toPublicSettings } from "@/lib/db";

/** Public settings only — never includes Telegram secrets. */
export async function GET() {
  const settings = await readSettings();
  return NextResponse.json({ data: toPublicSettings(settings) });
}
