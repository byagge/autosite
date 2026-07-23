"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Monitor,
  Smartphone,
  Send,
  MessageSquare,
  RefreshCw,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { formatRelativeTime } from "@/lib/device";
import type { VisitorSession } from "@/data/sessions";
import type { NotificationMessage } from "@/data/notifications";

function DeviceIcon({ device }: { device: string }) {
  const mobile = /iPhone|iPad|Android/i.test(device);
  const Icon = mobile ? Smartphone : Monitor;
  return <Icon className="h-4 w-4" />;
}

function isOnline(lastSeen: string) {
  return Date.now() - new Date(lastSeen).getTime() < 2 * 60_000;
}

export default function AdminNotificationsPage() {
  const [sessions, setSessions] = useState<VisitorSession[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<NotificationMessage[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  const loadSessions = useCallback(async () => {
    const res = await fetch("/api/admin/sessions");
    const json = await res.json();
    setSessions(json.data ?? []);
    setLoading(false);
  }, []);

  const loadMessages = useCallback(async (sessionId: string) => {
    const res = await fetch(
      `/api/admin/notifications?sessionId=${encodeURIComponent(sessionId)}`,
    );
    const json = await res.json();
    setMessages(json.data ?? []);
  }, []);

  useEffect(() => {
    loadSessions();
    const timer = setInterval(loadSessions, 10_000);
    return () => clearInterval(timer);
  }, [loadSessions]);

  useEffect(() => {
    if (!selectedId) {
      setMessages([]);
      return;
    }
    loadMessages(selectedId);
    const timer = setInterval(() => loadMessages(selectedId), 8_000);
    return () => clearInterval(timer);
  }, [selectedId, loadMessages]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const selected = sessions.find((s) => s.id === selectedId) ?? null;

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId || !title.trim() || !body.trim()) return;
    setSending(true);
    setError("");

    const res = await fetch("/api/admin/notifications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId: selectedId,
        title: title.trim(),
        body: body.trim(),
      }),
    });

    setSending(false);
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      setError(json.error ?? "Failed to send");
      return;
    }

    setTitle("");
    setBody("");
    await loadMessages(selectedId);
  };

  return (
    <div className="flex h-[calc(100dvh-5.5rem)] flex-col lg:h-[calc(100vh-4rem)]">
      <div className="mb-4 flex items-start justify-between gap-3 sm:mb-5 sm:gap-4">
        <div className="min-w-0">
          <h1 className="text-xl font-extrabold text-gray-900 sm:text-2xl">
            Messages
          </h1>
          <p className="mt-1 hidden text-sm text-gray-500 sm:block">
            Visitors on the site appear here. Select someone and send a
            notification to their browser.
          </p>
        </div>
        <button
          type="button"
          onClick={() => loadSessions()}
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-600 transition hover:border-brand/30 hover:text-brand sm:px-4"
        >
          <RefreshCw className="h-4 w-4" />
          <span className="hidden sm:inline">Refresh</span>
        </button>
      </div>

      <div className="flex min-h-0 flex-1 overflow-hidden rounded-[20px] border border-gray-100 bg-white shadow-sm sm:rounded-[24px]">
        <aside
          className={cn(
            "flex w-full flex-col border-gray-100 bg-[#fafafa] lg:max-w-[320px] lg:border-r",
            selectedId ? "hidden lg:flex" : "flex",
          )}
        >
          <div className="border-b border-gray-100 px-4 py-3">
            <p className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
              Visitors online / recent
            </p>
            <p className="mt-0.5 text-sm font-semibold text-gray-700">
              {sessions.length} device{sessions.length === 1 ? "" : "s"}
            </p>
          </div>

          <div className="modal-scroll flex-1 overflow-y-auto">
            {loading ? (
              <p className="p-6 text-sm text-gray-400">Loading…</p>
            ) : sessions.length === 0 ? (
              <div className="p-6 text-center">
                <MessageSquare className="mx-auto mb-3 h-10 w-10 text-gray-300" />
                <p className="text-sm font-semibold text-gray-600">
                  No visitors yet
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Open the website in another tab — they will show up here
                  automatically.
                </p>
              </div>
            ) : (
              sessions.map((s) => {
                const online = isOnline(s.lastSeen);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedId(s.id)}
                    className={cn(
                      "flex w-full items-start gap-3 border-b border-gray-100 px-4 py-3.5 text-left transition",
                      selectedId === s.id
                        ? "bg-brand/10"
                        : "hover:bg-white active:bg-white",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                        selectedId === s.id
                          ? "bg-brand text-white"
                          : "bg-gray-200 text-gray-600",
                      )}
                    >
                      <DeviceIcon device={s.device} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate text-[14px] font-bold text-gray-900">
                          {s.device}
                        </span>
                        <span
                          className={cn(
                            "h-2 w-2 shrink-0 rounded-full",
                            online ? "bg-emerald-500" : "bg-gray-300",
                          )}
                          title={online ? "Online" : "Offline"}
                        />
                      </span>
                      <span className="mt-0.5 block truncate text-[12px] text-gray-500">
                        IP: {s.ip}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-gray-400">
                        {formatRelativeTime(s.lastSeen)}
                      </span>
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        <section
          className={cn(
            "min-w-0 flex-1 flex-col",
            selectedId ? "flex" : "hidden lg:flex",
          )}
        >
          {!selected ? (
            <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <Send className="h-7 w-7" />
              </div>
              <p className="text-lg font-bold text-gray-900">
                Select a visitor
              </p>
              <p className="mt-1 max-w-sm text-sm text-gray-500">
                Choose a device on the left, then write a title and message.
                They will see it in the bell icon on the website.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 border-b border-gray-100 px-3 py-3 sm:gap-3 sm:px-5 sm:py-4">
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-gray-500 transition hover:bg-gray-100 lg:hidden"
                  aria-label="Back to visitors"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white sm:h-11 sm:w-11">
                  <DeviceIcon device={selected.device} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-bold text-gray-900 sm:text-[15px]">
                    {selected.device}
                    {isOnline(selected.lastSeen) && (
                      <span className="ml-2 text-[12px] font-semibold text-emerald-600">
                        Online
                      </span>
                    )}
                  </p>
                  <p className="truncate text-[11px] text-gray-500 sm:text-[12px]">
                    IP {selected.ip} · last seen{" "}
                    {formatRelativeTime(selected.lastSeen)}
                  </p>
                </div>
              </div>

              <div className="modal-scroll flex-1 space-y-3 overflow-y-auto bg-[#f7f8fa] px-3 py-4 sm:px-5 sm:py-5">
                {messages.length === 0 ? (
                  <p className="py-10 text-center text-sm text-gray-400">
                    No messages yet. Send the first one below.
                  </p>
                ) : (
                  messages.map((m) => (
                    <div
                      key={m.id}
                      className="ml-auto max-w-[90%] rounded-2xl rounded-br-md bg-brand px-4 py-3 text-white shadow-sm sm:max-w-[85%]"
                    >
                      <p className="text-[13px] font-bold">{m.title}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-white/90">
                        {m.body}
                      </p>
                      <p className="mt-2 text-right text-[10px] text-white/60">
                        {formatRelativeTime(m.createdAt)}
                        {m.read ? " · Read" : " · Sent"}
                      </p>
                    </div>
                  ))
                )}
                <div ref={chatEndRef} />
              </div>

              <form
                onSubmit={send}
                className="border-t border-gray-100 bg-white px-3 py-3 sm:px-5 sm:py-4"
                style={{
                  paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
                }}
              >
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Title (e.g. New offer for you)"
                  className="mb-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
                  required
                />
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Write your message…"
                  rows={3}
                  className="mb-3 w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
                  required
                />
                {error && (
                  <p className="mb-2 text-sm font-semibold text-red-500">
                    {error}
                  </p>
                )}
                <div className="flex justify-stretch sm:justify-end">
                  <Button
                    type="submit"
                    disabled={sending}
                    className="w-full gap-2 sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    {sending ? "Sending…" : "Send notification"}
                  </Button>
                </div>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
