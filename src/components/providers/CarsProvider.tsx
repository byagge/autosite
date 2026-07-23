"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { cars as staticCars, type Car } from "@/data/cars";

type CarsContextValue = {
  cars: Car[];
  loading: boolean;
};

const CarsContext = createContext<CarsContextValue | null>(null);

export function CarsProvider({ children }: { children: React.ReactNode }) {
  const [cars, setCars] = useState<Car[]>(staticCars);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/cars")
      .then((r) => r.json())
      .then((json: { data: Car[] }) => {
        if (json?.data?.length) setCars(json.data);
      })
      .catch(() => {
        /* fallback to static */
      })
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo(() => ({ cars, loading }), [cars, loading]);

  return <CarsContext.Provider value={value}>{children}</CarsContext.Provider>;
}

export function useCars() {
  const ctx = useContext(CarsContext);
  if (!ctx) throw new Error("useCars must be used within CarsProvider");
  return ctx;
}
