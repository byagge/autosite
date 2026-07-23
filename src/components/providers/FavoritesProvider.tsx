"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";

const STORAGE_KEY = "autocars:favorites";
const EMPTY_LIST: string[] = [];

/**
 * A tiny module-level store backed by `localStorage`, so favorites are tied
 * to this browser/device only (no accounts). Implemented with
 * `useSyncExternalStore` — the correct primitive for reading/subscribing to
 * an external system like `localStorage`, and safe across SSR/hydration
 * (the server snapshot is always the stable empty list).
 */
let memoryFavorites: string[] = EMPTY_LIST;
let hydratedFromStorage = false;
const listeners = new Set<() => void>();

function readFromStorage(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // corrupt storage / private mode — fall back to an empty in-memory list
  }
  return EMPTY_LIST;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): string[] {
  if (!hydratedFromStorage) {
    hydratedFromStorage = true;
    memoryFavorites = readFromStorage();
  }
  return memoryFavorites;
}

function getServerSnapshot(): string[] {
  return EMPTY_LIST;
}

function writeFavorites(next: string[]) {
  memoryFavorites = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // storage unavailable — keep the in-memory list only
  }
  listeners.forEach((listener) => listener());
}

type FavoritesContextType = {
  favorites: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string, label?: string) => void;
};

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}

type ToastItem = { id: number; label: string };

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const t = useTranslations("favorites");
  const favorites = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextToastId = useRef(0);

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  const toggleFavorite = useCallback(
    (id: string, label?: string) => {
      const isAdding = !memoryFavorites.includes(id);
      const next = isAdding
        ? [...memoryFavorites, id]
        : memoryFavorites.filter((f) => f !== id);
      writeFavorites(next);

      if (isAdding) {
        const toastId = ++nextToastId.current;
        setToasts((ts) => [...ts, { id: toastId, label: label ?? "" }]);
        setTimeout(() => {
          setToasts((ts) => ts.filter((toast) => toast.id !== toastId));
        }, 3200);
      }
    },
    [],
  );

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}

      <div className="pointer-events-none fixed right-4 top-24 z-[200] flex flex-col items-end gap-2 sm:right-6">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 60, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.94 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-2xl ring-1 ring-black/5"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Heart className="h-4 w-4" fill="currentColor" />
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-bold leading-tight text-gray-900">
                  {t("toastTitle")}
                </p>
                {toast.label && (
                  <p className="max-w-[220px] truncate text-[12px] text-gray-400">
                    {toast.label}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </FavoritesContext.Provider>
  );
}
