import { NextResponse } from "next/server";
import { verifySessionToken, SESSION_COOKIE, getAuthConfigError } from "./auth";
import { requireSameOrigin } from "./origin";

export function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

function getSessionToken(request: Request): string | undefined {
  const header = request.headers.get("cookie");
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name === SESSION_COOKIE) return rest.join("=");
  }
  return undefined;
}

/**
 * Requires a valid admin session. Mutating methods also need same-origin.
 */
export function requireAdmin(request: Request): NextResponse | null {
  if (getAuthConfigError()) {
    return NextResponse.json(
      { error: "Admin auth is misconfigured" },
      { status: 503 },
    );
  }

  const originDenied = requireSameOrigin(request);
  if (originDenied) return originDenied;

  const token = getSessionToken(request);
  if (!verifySessionToken(token)) return unauthorized();
  return null;
}
