import { cookies } from "next/headers";
import crypto from "crypto";

export const SESSION_COOKIE = "autohunt_admin_session";

/** 24 hours — shorter than before to limit stolen-cookie window. */
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

const WEAK_PASSWORDS = new Set(["admin", "password", "123456", "changeme"]);

function isProduction(): boolean {
  return process.env.NODE_ENV === "production";
}

function getSecret(): string {
  const secret = process.env.ADMIN_SECRET?.trim();
  if (secret) return secret;
  if (isProduction()) {
    throw new Error(
      "ADMIN_SECRET must be set to a long random value in production",
    );
  }
  return "autohunt-dev-secret-change-in-production";
}

export function getAdminPassword(): string {
  const password = process.env.ADMIN_PASSWORD?.trim();
  if (password) return password;
  if (isProduction()) {
    throw new Error("ADMIN_PASSWORD must be set in production");
  }
  return "admin";
}

/**
 * Returns a human-readable config problem, or null if OK to accept logins.
 * In production, weak/default credentials are rejected.
 */
export function getAuthConfigError(): string | null {
  if (!isProduction()) return null;

  const password = process.env.ADMIN_PASSWORD?.trim();
  const secret = process.env.ADMIN_SECRET?.trim();

  if (!password) return "ADMIN_PASSWORD is not configured";
  if (password.length < 12) return "ADMIN_PASSWORD must be at least 12 characters";
  if (WEAK_PASSWORDS.has(password.toLowerCase())) {
    return "ADMIN_PASSWORD is too weak";
  }

  if (!secret) return "ADMIN_SECRET is not configured";
  if (secret.length < 32) {
    return "ADMIN_SECRET must be at least 32 characters";
  }
  if (
    secret === "change-this-secret-in-production" ||
    secret === "autohunt-dev-secret-change-in-production"
  ) {
    return "ADMIN_SECRET must be changed from the example value";
  }

  return null;
}

/** Constant-time password check (no length oracle). */
export function verifyPassword(password: string): boolean {
  try {
    const expected = getAdminPassword();
    const a = crypto.createHash("sha256").update(password, "utf8").digest();
    const b = crypto.createHash("sha256").update(expected, "utf8").digest();
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export function createSessionToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      exp: Date.now() + SESSION_TTL_MS,
      n: crypto.randomBytes(8).toString("hex"),
    }),
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;

  let expected: string;
  try {
    expected = crypto
      .createHmac("sha256", getSecret())
      .update(payload)
      .digest("base64url");
  } catch {
    return false;
  }

  if (sig.length !== expected.length) return false;
  try {
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
      return false;
    }
  } catch {
    return false;
  }

  try {
    const data = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf-8"),
    ) as { exp?: number };
    return typeof data.exp === "number" && data.exp > Date.now();
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  if (getAuthConfigError()) return false;
  const jar = await cookies();
  return verifySessionToken(jar.get(SESSION_COOKIE)?.value);
}

export function sessionCookieOptions(token: string) {
  return {
    name: SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "strict" as const,
    secure: isProduction(),
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  };
}

export function clearSessionCookieOptions() {
  return {
    name: SESSION_COOKIE,
    value: "",
    httpOnly: true,
    sameSite: "strict" as const,
    secure: isProduction(),
    path: "/",
    maxAge: 0,
  };
}
