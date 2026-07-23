"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import {
  BrandName,
  useSiteBrand,
} from "@/components/providers/SiteBrandProvider";
import { DEFAULT_SETTINGS } from "@/lib/db/constants";
import { Sparkles } from "lucide-react";

const LOCALES = ["pl", "cs", "de", "sk", "en"] as const;

function flattenObject(
  obj: Record<string, unknown>,
  prefix = "",
): { key: string; value: string }[] {
  const rows: { key: string; value: string }[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v !== null && typeof v === "object" && !Array.isArray(v)) {
      rows.push(...flattenObject(v as Record<string, unknown>, path));
    } else {
      rows.push({ key: path, value: String(v ?? "") });
    }
  }
  return rows;
}

function setNestedValue(
  obj: Record<string, unknown>,
  path: string,
  value: string,
): Record<string, unknown> {
  const clone = structuredClone(obj);
  const parts = path.split(".");
  let cur: Record<string, unknown> = clone;
  for (let i = 0; i < parts.length - 1; i++) {
    cur = cur[parts[i]] as Record<string, unknown>;
  }
  cur[parts[parts.length - 1]] = value;
  return clone;
}

function SiteNameEditor() {
  const { siteName, setSiteNameLocal, refresh } = useSiteBrand();
  const [draft, setDraft] = useState(siteName);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setDraft(siteName);
  }, [siteName]);

  const save = async () => {
    const next = draft.trim() || DEFAULT_SETTINGS.siteName;
    setSaving(true);
    setMessage("");

    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ siteName: next }),
    });

    setSaving(false);
    if (!res.ok) {
      setMessage("Could not save site name");
      return;
    }

    setSiteNameLocal(next);
    await refresh();
    setMessage("Site name updated everywhere");
  };

  return (
    <div className="mb-8 overflow-hidden rounded-[24px] border border-brand/20 bg-gradient-to-br from-brand/[0.08] to-white p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand text-white">
          <Sparkles className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-extrabold text-gray-900">Site name</h2>
          <p className="mt-0.5 text-sm text-gray-500">
            Change it once — header, footer, page titles and texts update
            automatically.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
        <div className="min-w-0 flex-1">
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-400">
            Brand name
          </label>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="e.g. Auto.Hunt"
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-lg font-extrabold outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
          <p className="mt-2 text-[12px] text-gray-400">
            Tip: use a dot (like Auto.Hunt) — the first dot is highlighted in
            brand blue.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-dark px-5 py-4 text-white lg:min-w-[200px]">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-white/40">
            Preview
          </p>
          <p className="text-[22px] font-extrabold tracking-tight">
            {draft.includes(".") ? (
              <>
                {draft.slice(0, draft.indexOf("."))}
                <span className="text-brand">.</span>
                {draft.slice(draft.indexOf(".") + 1)}
              </>
            ) : (
              draft || "…"
            )}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button onClick={save} disabled={saving || !draft.trim()}>
          {saving ? "Saving…" : "Save site name"}
        </Button>
        {message && (
          <p className="text-sm font-semibold text-brand">{message}</p>
        )}
        <p className="text-sm text-gray-400">
          Current: <BrandName className="font-bold text-gray-700" />
        </p>
      </div>
    </div>
  );
}

export default function AdminContentPage() {
  const [locale, setLocale] = useState<(typeof LOCALES)[number]>("pl");
  const [namespace, setNamespace] = useState("");
  const [data, setData] = useState<Record<string, unknown>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const res = await fetch(`/api/admin/messages/${locale}`);
      const json = await res.json();
      const messages = json.data ?? {};
      if (!cancelled) {
        setData(messages);
        setNamespace((prev) =>
          prev && messages[prev] ? prev : Object.keys(messages)[0] ?? "",
        );
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [locale]);

  const namespaces = Object.keys(data);
  const section = namespace ? (data[namespace] as Record<string, unknown>) : {};
  const rows = section ? flattenObject(section) : [];

  const save = async () => {
    setSaving(true);
    setMessage("");
    const res = await fetch(`/api/admin/messages/${locale}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setSaving(false);
    setMessage(res.ok ? "Saved — site will use updated text" : "Save failed");
  };

  const updateField = (path: string, value: string) => {
    if (!namespace) return;
    const updatedSection = setNestedValue(section, path, value);
    setData({ ...data, [namespace]: updatedSection });
  };

  return (
    <div>
      <h1 className="mb-2 text-xl font-extrabold text-gray-900 sm:text-2xl">
        Site Content
      </h1>
      <p className="mb-6 text-sm text-gray-500">
        Manage the brand name and all marketing copy for each language.
      </p>

      <SiteNameEditor />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400">
          Texts by language
        </h2>
        <p className="text-[11px] text-gray-400">
          Use <code className="rounded bg-gray-100 px-1">{"{siteName}"}</code>{" "}
          in texts to insert the brand name
        </p>
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:gap-3">
        {LOCALES.map((loc) => (
          <button
            key={loc}
            type="button"
            onClick={() => {
              setLocale(loc);
              setNamespace("");
            }}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-sm font-bold uppercase transition",
              locale === loc
                ? "bg-brand text-white"
                : "bg-white text-gray-600 ring-1 ring-gray-200 hover:ring-brand/30",
            )}
          >
            {loc}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-sm text-gray-500">Loading…</p>
      ) : (
        <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
          <aside className="flex gap-2 overflow-x-auto pb-1 lg:w-52 lg:shrink-0 lg:flex-col lg:space-y-1 lg:overflow-visible lg:pb-0">
            {namespaces.map((ns) => (
              <button
                key={ns}
                type="button"
                onClick={() => setNamespace(ns)}
                className={cn(
                  "shrink-0 rounded-xl px-3 py-2 text-left text-sm font-semibold transition lg:block lg:w-full",
                  namespace === ns
                    ? "bg-brand/10 text-brand"
                    : "bg-white text-gray-600 ring-1 ring-gray-100 hover:bg-gray-100 lg:bg-transparent lg:ring-0",
                )}
              >
                {ns}
              </button>
            ))}
          </aside>

          <div className="min-w-0 flex-1 rounded-[20px] border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
            <h2 className="mb-4 text-lg font-bold capitalize text-gray-900">
              {namespace}
            </h2>
            <div className="modal-scroll max-h-[min(60vh,520px)] space-y-4 overflow-y-auto">
              {rows.map(({ key, value }) => (
                <div key={key}>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-gray-400">
                    {key}
                  </label>
                  {value.length > 80 ? (
                    <textarea
                      value={value}
                      onChange={(e) => updateField(key, e.target.value)}
                      rows={3}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
                    />
                  ) : (
                    <input
                      value={value}
                      onChange={(e) => updateField(key, e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
                    />
                  )}
                </div>
              ))}
            </div>
            {message && (
              <p className="mt-4 text-sm font-semibold text-brand">{message}</p>
            )}
            <Button onClick={save} disabled={saving} className="mt-6 w-full sm:w-auto">
              {saving ? "Saving…" : `Save ${locale.toUpperCase()} content`}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
