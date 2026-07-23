"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { brands as staticBrands, type Brand } from "@/data/brands";
import { locations as staticLocations, type Location } from "@/data/locations";
import { categories as staticCategories, type Category } from "@/data/categories";

type CatalogFiltersContextValue = {
  brands: Brand[];
  locations: Location[];
  categories: Category[];
  loading: boolean;
  brandByName: Map<string, Brand>;
  locationByName: Map<string, Location>;
};

const CatalogFiltersContext = createContext<CatalogFiltersContextValue | null>(
  null,
);

export function CatalogFiltersProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [brands, setBrands] = useState<Brand[]>(staticBrands);
  const [locations, setLocations] = useState<Location[]>(staticLocations);
  const [categories, setCategories] = useState<Category[]>(staticCategories);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/brands").then((r) => r.json()),
      fetch("/api/locations").then((r) => r.json()),
      fetch("/api/categories").then((r) => r.json()),
    ])
      .then(([brandsJson, locationsJson, categoriesJson]) => {
        if (brandsJson?.data?.length) setBrands(brandsJson.data);
        if (locationsJson?.data?.length) setLocations(locationsJson.data);
        if (categoriesJson?.data?.length) setCategories(categoriesJson.data);
      })
      .catch(() => {
        /* fallback to static */
      })
      .finally(() => setLoading(false));
  }, []);

  const brandByName = useMemo(
    () => new Map(brands.map((b) => [b.name, b])),
    [brands],
  );

  const locationByName = useMemo(
    () => new Map(locations.map((l) => [l.name, l])),
    [locations],
  );

  const value = useMemo(
    () => ({
      brands,
      locations,
      categories,
      loading,
      brandByName,
      locationByName,
    }),
    [brands, locations, categories, loading, brandByName, locationByName],
  );

  return (
    <CatalogFiltersContext.Provider value={value}>
      {children}
    </CatalogFiltersContext.Provider>
  );
}

export function useCatalogFilters() {
  const ctx = useContext(CatalogFiltersContext);
  if (!ctx) {
    throw new Error(
      "useCatalogFilters must be used within CatalogFiltersProvider",
    );
  }
  return ctx;
}
