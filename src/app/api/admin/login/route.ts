import { NextResponse } from "next/server";
import {
  createSessionToken,
  sessionCookieOptions,
  verifyPassword,
  getAuthConfigError,
} from "@/lib/admin/auth";
import { requireSameOrigin } from "@/lib/admin/origin";
import { getClientIp, rateLimit } from "@/lib/rateLimit";

export async function POST(request: Request) {
  const originDenied = requireSameOrigin(request);
  if (originDenied) return originDenied;

  const configError = getAuthConfigError();
  if (configError) {
    return NextResponse.json(
      { error: "Admin login is disabled until server secrets are configured" },
      { status: 503 },
    );
  }

  const ip = getClientIp(request);
  const limited = rateLimit(`admin-login:${ip}`, 5, 15 * 60 * 1000);
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many attempts. Try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(limited.retryAfterSec) },
      },
    );
  }

  let body: { password?: string };
  try {
    body = (await request.json()) as { password?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.password || typeof body.password !== "string") {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  if (body.password.length > 200) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  if (!verifyPassword(body.password)) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  const token = createSessionToken();
  const response = NextResponse.json({ ok: true });
  response.cookies.set(sessionCookieOptions(token));
  return response;
}
