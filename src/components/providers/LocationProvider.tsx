"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  cities as staticCities,
  DEFAULT_CITY_ID,
  getCityById,
  type City,
} from "@/data/cities";

type LocationContextValue = {
  cities: City[];
  city: City;
  setCityId: (id: string) => void;
  loading: boolean;
};

const LocationContext = createContext<LocationContextValue | null>(null);

const STORAGE_KEY = "autohunt_city";

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [cities, setCities] = useState<City[]>(staticCities);
  const [cityId, setCityIdState] = useState(DEFAULT_CITY_ID);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved =
      typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;

    fetch("/api/cities")
      .then((r) => r.json())
      .then((json: { data: City[] }) => {
        if (json?.data?.length) setCities(json.data);
      })
      .catch(() => {
        /* fallback to static */
      })
      .finally(() => {
        if (saved && getCityById(saved)) setCityIdState(saved);
        setLoading(false);
      });
  }, []);

  const setCityId = useCallback((id: string) => {
    setCityIdState(id);
    localStorage.setItem(STORAGE_KEY, id);
  }, []);

  const city = useMemo(
    () => cities.find((c) => c.id === cityId) ?? cities[0] ?? staticCities[0],
    [cities, cityId],
  );

  const value = useMemo(
    () => ({ cities, city, setCityId, loading }),
    [cities, city, setCityId, loading],
  );

  return (
    <LocationContext.Provider value={value}>{children}</LocationContext.Provider>
  );
}

export function useLocation() {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error("useLocation must be used within LocationProvider");
  return ctx;
}
