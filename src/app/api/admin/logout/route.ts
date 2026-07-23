import { NextResponse } from "next/server";
import { clearSessionCookieOptions } from "@/lib/admin/auth";
import { requireSameOrigin } from "@/lib/admin/origin";

export async function POST(request: Request) {
  const originDenied = requireSameOrigin(request);
  if (originDenied) return originDenied;

  const response = NextResponse.json({ ok: true });
  response.cookies.set(clearSessionCookieOptions());
  return response;
}
