import { NextResponse } from "next/server";
import { z } from "zod";
import { isValidPhoneNumber } from "libphonenumber-js";
import { readSettings } from "@/lib/db";
import { sendLeadToTelegram, isTelegramConfigured } from "@/lib/telegram";
import { getClientIp, rateLimit } from "@/lib/rateLimit";

const leadSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine((v) => isValidPhoneNumber(v), { message: "Invalid phone" }),
  email: z.string().trim().email().max(120),
  carModel: z.string().trim().max(80).optional(),
  budget: z.string().trim().max(60).optional(),
  message: z.string().trim().max(2000).optional(),
  locale: z.string().trim().max(10).optional(),
  source: z.string().trim().max(40).optional(),
  /** Honeypot — bots fill this; humans leave empty. */
  website: z.string().max(200).optional(),
});

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limited = rateLimit(`leads:${ip}`, 5, 15 * 60 * 1000);
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many requests" },
      {
        status: 429,
        headers: { "Retry-After": String(limited.retryAfterSec) },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const data = parsed.data;

  // Honeypot filled → pretend success (don't tip off bots / don't hit Telegram).
  if (data.website?.trim()) {
    return NextResponse.json({ ok: true });
  }

  const settings = await readSettings();

  if (!isTelegramConfigured(settings)) {
    // Don't reveal misconfiguration details to the public.
    console.error("[leads] Telegram is not configured or disabled");
    return NextResponse.json(
      { error: "Unable to submit right now. Please try again later." },
      { status: 503 },
    );
  }

  const result = await sendLeadToTelegram(settings, {
    name: data.name,
    phone: data.phone,
    email: data.email,
    carModel: data.carModel || undefined,
    budget: data.budget || undefined,
    message: data.message || undefined,
    locale: data.locale,
    source: data.source || "contact-form",
  });

  if (!result.ok) {
    console.error("[leads] Telegram send failed:", result.error);
    return NextResponse.json(
      { error: "Unable to submit right now. Please try again later." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
