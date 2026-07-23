"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { NotificationMessage } from "@/data/notifications";

const SESSION_KEY = "autohunt_session_id";

type NotificationsContextValue = {
  sessionId: string | null;
  notifications: NotificationMessage[];
  unreadCount: number;
  markRead: (id: string) => void;
  markAllRead: () => void;
};

const NotificationsContext =
  createContext<NotificationsContextValue | null>(null);

function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `s_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

export function NotificationsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<NotificationMessage[]>(
    [],
  );

  const refresh = useCallback(async (id: string) => {
    try {
      const res = await fetch(
        `/api/notifications?sessionId=${encodeURIComponent(id)}`,
      );
      const json = await res.json();
      if (Array.isArray(json.data)) setNotifications(json.data);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const id = getOrCreateSessionId();
    setSessionId(id);

    const heartbeat = () => {
      fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      }).catch(() => {});
    };

    heartbeat();
    refresh(id);

    const heartbeatTimer = setInterval(heartbeat, 60_000);
    const pollTimer = setInterval(() => refresh(id), 12_000);

    return () => {
      clearInterval(heartbeatTimer);
      clearInterval(pollTimer);
    };
  }, [refresh]);

  const markRead = useCallback(
    async (notifId: string) => {
      if (!sessionId) return;
      setNotifications((prev) =>
        prev.map((n) => (n.id === notifId ? { ...n, read: true } : n)),
      );
      await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, ids: [notifId] }),
      }).catch(() => {});
    },
    [sessionId],
  );

  const markAllRead = useCallback(async () => {
    if (!sessionId) return;
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    await fetch("/api/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, all: true }),
    }).catch(() => {});
  }, [sessionId]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const value = useMemo(
    () => ({
      sessionId,
      notifications,
      unreadCount,
      markRead,
      markAllRead,
    }),
    [sessionId, notifications, unreadCount, markRead, markAllRead],
  );

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) {
    throw new Error(
      "useNotifications must be used within NotificationsProvider",
    );
  }
  return ctx;
}
