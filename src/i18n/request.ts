import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";
import { readMessages, readSettings, type LocaleCode } from "@/lib/db";
import { DEFAULT_SETTINGS } from "@/lib/db/constants";

/** Replace {siteName} and legacy "Auto.Hunt" literals in all message strings. */
function applySiteName(
  value: unknown,
  siteName: string,
): unknown {
  if (typeof value === "string") {
    return value
      .replaceAll("{siteName}", siteName)
      .replaceAll("Auto.Hunt", siteName);
  }
  if (Array.isArray(value)) {
    return value.map((v) => applySiteName(v, siteName));
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = applySiteName(v, siteName);
    }
    return out;
  }
  return value;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  let messages: Record<string, unknown>;
  try {
    messages = await readMessages(locale as LocaleCode);
  } catch {
    messages = (await import(`../../messages/${locale}.json`)).default;
  }

  let siteName = DEFAULT_SETTINGS.siteName;
  try {
    const settings = await readSettings();
    if (settings.siteName?.trim()) siteName = settings.siteName.trim();
  } catch {
    /* default */
  }

  return {
    locale,
    messages: applySiteName(messages, siteName) as typeof messages,
  };
});
