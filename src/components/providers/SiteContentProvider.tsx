"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Review } from "@/data/reviews";
import { reviews as staticReviews } from "@/data/reviews";
import type { PublicSiteSettings } from "@/lib/db/constants";
import { DEFAULT_SETTINGS, toPublicSettings } from "@/lib/db/constants";

type SiteContentContextValue = {
  reviews: Review[];
  settings: PublicSiteSettings;
  loading: boolean;
};

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [reviews, setReviews] = useState<Review[]>(staticReviews);
  const [settings, setSettings] = useState<PublicSiteSettings>(
    toPublicSettings(DEFAULT_SETTINGS),
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/reviews").then((r) => r.json()),
      fetch("/api/settings").then((r) => r.json()),
    ])
      .then(([reviewsJson, settingsJson]) => {
        if (reviewsJson?.data?.length) setReviews(reviewsJson.data);
        if (settingsJson?.data) setSettings(settingsJson.data);
      })
      .catch(() => {
        /* fallback */
      })
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo(
    () => ({ reviews, settings, loading }),
    [reviews, settings, loading],
  );

  return (
    <SiteContentContext.Provider value={value}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error("useSiteContent must be used within SiteContentProvider");
  }
  return ctx;
}
