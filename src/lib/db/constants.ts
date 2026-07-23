export type LocaleCode = "pl" | "cs" | "de" | "sk" | "en";

export const LOCALES: LocaleCode[] = ["pl", "cs", "de", "sk", "en"];

export type TelegramSettings = {
  /** When true and token+chatId set, leads are posted to the group. */
  enabled: boolean;
  /** Bot API token from @BotFather — never expose publicly. */
  botToken: string;
  /** Group/supergroup chat id (often negative, e.g. -100…). */
  chatId: string;
};

export type SiteSettings = {
  /** Public brand / site name shown in header, footer, titles, etc. */
  siteName: string;
  phones: { raw: string; display: string }[];
  email: string;
  telegram: TelegramSettings;
};

/** Safe subset returned by public `/api/settings`. */
export type PublicSiteSettings = {
  siteName: string;
  phones: { raw: string; display: string }[];
  email: string;
};

/** Admin UI view — never includes the raw bot token. */
export type AdminSettingsView = PublicSiteSettings & {
  telegram: {
    enabled: boolean;
    chatId: string;
    botTokenConfigured: boolean;
    /** Last 4 characters only, e.g. "…7xYz" */
    botTokenHint: string;
  };
};

export const DEFAULT_TELEGRAM: TelegramSettings = {
  enabled: false,
  botToken: "",
  chatId: "",
};

export const DEFAULT_SETTINGS: SiteSettings = {
  siteName: "Auto.Hunt",
  phones: [
    { raw: "+48732143733", display: "+48 732 143 733" },
    { raw: "+48732145099", display: "+48 732 145 099" },
  ],
  email: "biuro@trans-auto.pl",
  telegram: DEFAULT_TELEGRAM,
};

export type CollectionName =
  | "cars"
  | "brands"
  | "categories"
  | "locations"
  | "cities"
  | "reviews"
  | "notifications"
  | "sessions"
  | "settings";

export const ARRAY_COLLECTIONS: CollectionName[] = [
  "cars",
  "brands",
  "categories",
  "locations",
  "cities",
  "reviews",
];

/** Telegram bot tokens look like `123456:ABC-DEF...` */
export function looksLikeBotToken(value: string): boolean {
  return /^\d{6,}:[A-Za-z0-9_-]{20,}$/.test(value.trim());
}

export function toPublicSettings(settings: SiteSettings): PublicSiteSettings {
  return {
    siteName: settings.siteName,
    phones: settings.phones,
    email: settings.email,
  };
}

export function toAdminSettingsView(settings: SiteSettings): AdminSettingsView {
  const token = settings.telegram.botToken.trim();
  const hint =
    token.length >= 4 ? `…${token.slice(-4)}` : token ? "…" : "";

  return {
    siteName: settings.siteName,
    phones: settings.phones,
    email: settings.email,
    telegram: {
      enabled: settings.telegram.enabled,
      chatId: settings.telegram.chatId,
      botTokenConfigured: Boolean(token),
      botTokenHint: hint,
    },
  };
}
