import { NextResponse } from "next/server";

/**
 * Blocks cross-site mutating requests in production (CSRF mitigation).
 * Same-origin fetch usually sends Origin; Referer is a fallback.
 */
export function requireSameOrigin(request: Request): NextResponse | null {
  if (process.env.NODE_ENV !== "production") return null;

  const method = request.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    return null;
  }

  const host = request.headers.get("host");
  if (!host) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host === host) return null;
    } catch {
      /* invalid */
    }
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      if (new URL(referer).host === host) return null;
    } catch {
      /* invalid */
    }
  }

  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}
