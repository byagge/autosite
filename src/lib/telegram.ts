import type { SiteSettings } from "@/lib/db/constants";

const TELEGRAM_API = "https://api.telegram.org";

export type LeadPayload = {
  name: string;
  phone: string;
  email: string;
  carModel?: string;
  budget?: string;
  message?: string;
  locale?: string;
  source?: string;
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function formatLeadMessage(
  lead: LeadPayload,
  siteName: string,
): string {
  const lines = [
    `<b>🆕 New lead — ${escapeHtml(siteName)}</b>`,
    "",
    `<b>Name:</b> ${escapeHtml(lead.name)}`,
    `<b>Phone:</b> ${escapeHtml(lead.phone)}`,
    `<b>Email:</b> ${escapeHtml(lead.email)}`,
  ];

  if (lead.carModel?.trim()) {
    lines.push(`<b>Car:</b> ${escapeHtml(lead.carModel.trim())}`);
  }
  if (lead.budget?.trim()) {
    lines.push(`<b>Budget:</b> ${escapeHtml(lead.budget.trim())}`);
  }
  if (lead.message?.trim()) {
    lines.push(`<b>Message:</b> ${escapeHtml(lead.message.trim())}`);
  }
  if (lead.locale) {
    lines.push(`<b>Locale:</b> ${escapeHtml(lead.locale)}`);
  }
  if (lead.source) {
    lines.push(`<b>Source:</b> ${escapeHtml(lead.source)}`);
  }

  lines.push("", `<i>${new Date().toISOString()}</i>`);
  return lines.join("\n");
}

export async function sendTelegramMessage(
  botToken: string,
  chatId: string,
  text: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const url = `${TELEGRAM_API}/bot${encodeURIComponent(botToken)}/sendMessage`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(12_000),
    });

    const json = (await res.json()) as {
      ok?: boolean;
      description?: string;
    };

    if (!res.ok || !json.ok) {
      return {
        ok: false,
        error: json.description || `Telegram HTTP ${res.status}`,
      };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Telegram request failed",
    };
  }
}

export function hasTelegramCredentials(settings: SiteSettings): boolean {
  const tg = settings.telegram;
  return Boolean(tg?.botToken?.trim() && tg?.chatId?.trim());
}

export function isTelegramConfigured(settings: SiteSettings): boolean {
  return Boolean(settings.telegram?.enabled && hasTelegramCredentials(settings));
}

export async function sendLeadToTelegram(
  settings: SiteSettings,
  lead: LeadPayload,
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!isTelegramConfigured(settings)) {
    return { ok: false, error: "Telegram is not configured" };
  }

  const text = formatLeadMessage(lead, settings.siteName);
  return sendTelegramMessage(
    settings.telegram.botToken,
    settings.telegram.chatId,
    text,
  );
}
