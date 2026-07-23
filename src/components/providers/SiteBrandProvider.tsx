"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DEFAULT_SETTINGS } from "@/lib/db/constants";

type SiteBrandContextValue = {
  siteName: string;
  setSiteNameLocal: (name: string) => void;
  refresh: () => Promise<void>;
  loading: boolean;
};

const SiteBrandContext = createContext<SiteBrandContextValue | null>(null);

export function SiteBrandProvider({ children }: { children: React.ReactNode }) {
  const [siteName, setSiteName] = useState(DEFAULT_SETTINGS.siteName);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/settings");
      const json = await res.json();
      if (json?.data?.siteName) setSiteName(json.data.siteName);
    } catch {
      /* keep default */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const value = useMemo(
    () => ({
      siteName,
      setSiteNameLocal: setSiteName,
      refresh,
      loading,
    }),
    [siteName, refresh, loading],
  );

  return (
    <SiteBrandContext.Provider value={value}>
      {children}
    </SiteBrandContext.Provider>
  );
}

export function useSiteBrand() {
  const ctx = useContext(SiteBrandContext);
  if (!ctx) {
    return {
      siteName: DEFAULT_SETTINGS.siteName,
      setSiteNameLocal: () => {},
      refresh: async () => {},
      loading: false,
    };
  }
  return ctx;
}

/** Renders site name; styles the first "." in brand color when present. */
export function BrandName({
  className,
  dotClassName = "text-brand",
}: {
  className?: string;
  dotClassName?: string;
}) {
  const { siteName } = useSiteBrand();
  const dot = siteName.indexOf(".");

  if (dot === -1) {
    return <span className={className}>{siteName}</span>;
  }

  return (
    <span className={className}>
      {siteName.slice(0, dot)}
      <span className={dotClassName}>.</span>
      {siteName.slice(dot + 1)}
    </span>
  );
}
