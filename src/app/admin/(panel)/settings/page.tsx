"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { AdminSettingsView } from "@/lib/db/constants";
import { DEFAULT_SETTINGS, toAdminSettingsView } from "@/lib/db/constants";

const emptyAdminView = toAdminSettingsView(DEFAULT_SETTINGS);

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<AdminSettingsView>(emptyAdminView);
  const [botTokenDraft, setBotTokenDraft] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const res = await fetch("/api/admin/settings");
      const json = await res.json();
      if (!cancelled) {
        if (json.data) setSettings(json.data);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const save = async () => {
    setSaving(true);
    setMessage("");
    setError("");

    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        siteName: settings.siteName,
        email: settings.email,
        phones: settings.phones,
        telegram: {
          enabled: settings.telegram.enabled,
          chatId: settings.telegram.chatId,
          ...(botTokenDraft.trim()
            ? { botToken: botTokenDraft.trim() }
            : {}),
        },
      }),
    });

    const json = await res.json().catch(() => ({}));
    setSaving(false);

    if (!res.ok) {
      setError(json.error || "Save failed");
      return;
    }

    if (json.data) setSettings(json.data);
    setBotTokenDraft("");
    setMessage("Settings saved");
  };

  const testTelegram = async () => {
    setTesting(true);
    setMessage("");
    setError("");
    const res = await fetch("/api/admin/telegram/test", { method: "POST" });
    const json = await res.json().catch(() => ({}));
    setTesting(false);
    if (!res.ok) {
      setError(json.error || "Test failed");
      return;
    }
    setMessage("Test message sent to the group");
  };

  const updatePhone = (
    index: number,
    field: "raw" | "display",
    value: string,
  ) => {
    const phones = [...settings.phones];
    phones[index] = { ...phones[index], [field]: value };
    setSettings({ ...settings, phones });
  };

  const addPhone = () => {
    setSettings({
      ...settings,
      phones: [...settings.phones, { raw: "", display: "" }],
    });
  };

  const removePhone = (index: number) => {
    setSettings({
      ...settings,
      phones: settings.phones.filter((_, i) => i !== index),
    });
  };

  if (loading) return <p className="text-sm text-gray-500">Loading…</p>;

  return (
    <div>
      <h1 className="mb-2 text-xl font-extrabold text-gray-900 sm:text-2xl">
        Settings
      </h1>
      <p className="mb-6 text-sm text-gray-500 sm:mb-8">
        Contact details and Telegram lead delivery. The bot token never leaves
        the server in responses.
      </p>

      <div className="max-w-xl space-y-6 sm:space-y-8">
        <section className="space-y-5 rounded-[20px] border border-gray-100 bg-white p-4 shadow-sm sm:space-y-6 sm:p-6">
          <h2 className="text-base font-extrabold text-gray-900">Site</h2>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-400">
              Site name
            </label>
            <input
              value={settings.siteName ?? ""}
              onChange={(e) =>
                setSettings({ ...settings, siteName: e.target.value })
              }
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
            />
            <p className="mt-1.5 text-[12px] text-gray-400">
              Also editable in Site Content (main place).
            </p>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-400">
              Email
            </label>
            <input
              value={settings.email}
              onChange={(e) =>
                setSettings({ ...settings, email: e.target.value })
              }
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
            />
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wide text-gray-400">
                Phone numbers
              </span>
              <button
                type="button"
                onClick={addPhone}
                className="text-sm font-semibold text-brand hover:underline"
              >
                + Add phone
              </button>
            </div>
            <div className="space-y-3">
              {settings.phones.map((phone, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-2 rounded-2xl border border-gray-100 bg-gray-50/80 p-3 sm:flex-row sm:items-center sm:border-0 sm:bg-transparent sm:p-0"
                >
                  <input
                    placeholder="Raw (+48732143733)"
                    value={phone.raw}
                    onChange={(e) => updatePhone(i, "raw", e.target.value)}
                    className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand sm:bg-gray-50"
                  />
                  <input
                    placeholder="Display"
                    value={phone.display}
                    onChange={(e) => updatePhone(i, "display", e.target.value)}
                    className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand sm:bg-gray-50"
                  />
                  <button
                    type="button"
                    onClick={() => removePhone(i)}
                    className="rounded-lg px-2 py-2 text-gray-400 hover:bg-red-50 hover:text-red-500 sm:self-auto"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-5 rounded-[20px] border border-brand/15 bg-white p-4 shadow-sm sm:space-y-6 sm:p-6">
          <div>
            <h2 className="text-base font-extrabold text-gray-900">
              Telegram leads
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Contact form submissions are posted to your group by the bot.
            </p>
          </div>

          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={settings.telegram.enabled}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  telegram: {
                    ...settings.telegram,
                    enabled: e.target.checked,
                  },
                })
              }
              className="h-5 w-5 rounded border-gray-300 text-brand focus:ring-brand sm:h-4 sm:w-4"
            />
            <span className="text-sm font-semibold text-gray-800">
              Send leads to Telegram
            </span>
          </label>
          <p className="text-[12px] text-gray-400">
            Turn this on after a successful test — otherwise the site form will
            not deliver leads.
          </p>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-400">
              Bot token
            </label>
            <input
              type="password"
              autoComplete="new-password"
              value={botTokenDraft}
              onChange={(e) => setBotTokenDraft(e.target.value)}
              placeholder={
                settings.telegram.botTokenConfigured
                  ? `Saved ${settings.telegram.botTokenHint} — enter new to replace`
                  : "123456789:AAH…"
              }
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 font-mono text-sm outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
            />
            <p className="mt-1.5 text-[12px] text-gray-400">
              From @BotFather. Leave blank to keep the current token.
            </p>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-400">
              Group chat ID
            </label>
            <input
              value={settings.telegram.chatId}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  telegram: {
                    ...settings.telegram,
                    chatId: e.target.value,
                  },
                })
              }
              placeholder="-1001234567890"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 font-mono text-sm outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
            />
            <p className="mt-1.5 text-[12px] text-gray-400">
              Add the bot to the group, then use a tool like @userinfobot or the
              getUpdates API to copy the group id (usually starts with -100).
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-3">
            <Button
              type="button"
              onClick={save}
              disabled={saving}
              className="w-full sm:w-auto"
            >
              {saving ? "Saving…" : "Save settings"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="w-full border border-gray-200 shadow-none sm:w-auto"
              onClick={testTelegram}
              disabled={
                testing ||
                !settings.telegram.botTokenConfigured ||
                !settings.telegram.chatId.trim()
              }
            >
              {testing ? "Sending…" : "Send test message"}
            </Button>
          </div>
        </section>

        {(message || error) && (
          <p
            className={`text-sm font-semibold ${error ? "text-red-600" : "text-brand"}`}
          >
            {error || message}
          </p>
        )}
      </div>
    </div>
  );
}
