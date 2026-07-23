import fs from "fs/promises";
import path from "path";
import { seedDatabaseIfEmpty } from "./seed";
import type {
  CollectionName,
  LocaleCode,
  SiteSettings,
  TelegramSettings,
  PublicSiteSettings,
  AdminSettingsView,
} from "./constants";
import {
  DEFAULT_SETTINGS,
  DEFAULT_TELEGRAM,
  looksLikeBotToken,
} from "./constants";

export type {
  CollectionName,
  LocaleCode,
  SiteSettings,
  PublicSiteSettings,
  AdminSettingsView,
  TelegramSettings,
};
export {
  LOCALES,
  ARRAY_COLLECTIONS,
  DEFAULT_SETTINGS,
  DEFAULT_TELEGRAM,
  looksLikeBotToken,
  toPublicSettings,
  toAdminSettingsView,
} from "./constants";

const DB_DIR = path.join(process.cwd(), "data", "db");
const MESSAGES_DIR = path.join(DB_DIR, "messages");

function collectionPath(name: CollectionName): string {
  return path.join(DB_DIR, `${name}.json`);
}

export async function readCollection<T>(name: CollectionName): Promise<T> {
  await seedDatabaseIfEmpty();
  const raw = await fs.readFile(collectionPath(name), "utf-8");
  return JSON.parse(raw) as T;
}

export async function writeCollection<T>(
  name: CollectionName,
  data: T,
): Promise<void> {
  await fs.mkdir(DB_DIR, { recursive: true });
  await fs.writeFile(
    collectionPath(name),
    `${JSON.stringify(data, null, 2)}\n`,
    "utf-8",
  );
}

export async function readMessages(
  locale: LocaleCode,
): Promise<Record<string, unknown>> {
  await seedDatabaseIfEmpty();
  const filePath = path.join(MESSAGES_DIR, `${locale}.json`);
  const raw = await fs.readFile(filePath, "utf-8");
  return JSON.parse(raw) as Record<string, unknown>;
}

export async function writeMessages(
  locale: LocaleCode,
  data: Record<string, unknown>,
): Promise<void> {
  await fs.mkdir(MESSAGES_DIR, { recursive: true });
  await fs.writeFile(
    path.join(MESSAGES_DIR, `${locale}.json`),
    `${JSON.stringify(data, null, 2)}\n`,
    "utf-8",
  );
}

function normalizeTelegram(
  raw: Partial<TelegramSettings> | undefined,
  fallback: TelegramSettings = DEFAULT_TELEGRAM,
): TelegramSettings {
  return {
    enabled: Boolean(raw?.enabled ?? fallback.enabled),
    botToken:
      typeof raw?.botToken === "string" ? raw.botToken.trim() : fallback.botToken,
    chatId:
      typeof raw?.chatId === "string" ? raw.chatId.trim() : fallback.chatId,
  };
}

export async function readSettings(): Promise<SiteSettings> {
  await seedDatabaseIfEmpty();
  try {
    const data = await readCollection<Partial<SiteSettings>>("settings");
    return {
      ...DEFAULT_SETTINGS,
      ...data,
      siteName: data.siteName?.trim() || DEFAULT_SETTINGS.siteName,
      phones: data.phones?.length ? data.phones : DEFAULT_SETTINGS.phones,
      email: data.email?.trim() || DEFAULT_SETTINGS.email,
      telegram: normalizeTelegram(data.telegram, DEFAULT_TELEGRAM),
    };
  } catch {
    return structuredClone(DEFAULT_SETTINGS);
  }
}

export type SettingsUpdateInput = {
  siteName?: string;
  email?: string;
  phones?: { raw: string; display: string }[];
  telegram?: {
    enabled?: boolean;
    chatId?: string;
    /** Only applied when it looks like a real BotFather token. Empty = keep. */
    botToken?: string;
  };
};

/**
 * Merges a partial update into stored settings.
 * Never clears the bot token unless a new valid token is provided.
 */
export async function updateSettings(
  input: SettingsUpdateInput,
): Promise<SiteSettings> {
  const current = await readSettings();

  const nextPhones =
    Array.isArray(input.phones) && input.phones.length > 0
      ? input.phones
          .filter((p) => p && typeof p.raw === "string")
          .map((p) => ({
            raw: String(p.raw).trim().slice(0, 40),
            display: String(p.display ?? "").trim().slice(0, 60),
          }))
          .filter((p) => p.raw || p.display)
      : current.phones;

  const incomingToken =
    typeof input.telegram?.botToken === "string"
      ? input.telegram.botToken.trim()
      : "";

  const nextTelegram: TelegramSettings = {
    enabled:
      typeof input.telegram?.enabled === "boolean"
        ? input.telegram.enabled
        : current.telegram.enabled,
    chatId:
      typeof input.telegram?.chatId === "string"
        ? input.telegram.chatId.trim().slice(0, 64)
        : current.telegram.chatId,
    botToken: looksLikeBotToken(incomingToken)
      ? incomingToken
      : current.telegram.botToken,
  };

  const next: SiteSettings = {
    siteName:
      typeof input.siteName === "string" && input.siteName.trim()
        ? input.siteName.trim().slice(0, 80)
        : current.siteName,
    email:
      typeof input.email === "string" && input.email.trim()
        ? input.email.trim().slice(0, 120)
        : current.email,
    phones: nextPhones.slice(0, 10),
    telegram: nextTelegram,
  };

  await writeCollection("settings", next);
  return next;
}

/** @deprecated Prefer updateSettings — kept for seed/migration. */
export async function writeSettings(data: SiteSettings): Promise<void> {
  await writeCollection("settings", {
    ...DEFAULT_SETTINGS,
    ...data,
    telegram: normalizeTelegram(data.telegram, DEFAULT_TELEGRAM),
  });
}
