import { NextResponse } from "next/server";
import {
  LOCALES,
  readMessages,
  writeMessages,
  type LocaleCode,
} from "@/lib/db";
import { copyMessagesToRoot } from "@/lib/db/seed";
import { requireAdmin } from "@/lib/admin/guard";

function isLocale(v: string): v is LocaleCode {
  return (LOCALES as string[]).includes(v);
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const denied = requireAdmin(_request);
  if (denied) return denied;

  const { locale } = await params;
  if (!isLocale(locale)) {
    return NextResponse.json({ error: "Unknown locale" }, { status: 404 });
  }

  const data = await readMessages(locale);
  return NextResponse.json({ data });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const { locale } = await params;
  if (!isLocale(locale)) {
    return NextResponse.json({ error: "Unknown locale" }, { status: 404 });
  }

  const data = (await request.json()) as Record<string, unknown>;
  await writeMessages(locale, data);
  await copyMessagesToRoot(locale);
  return NextResponse.json({ data });
}
