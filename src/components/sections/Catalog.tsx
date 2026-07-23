"use client";

import { useState, useMemo } from "react";
import { useTranslations, useLocale } from "next-intl";
import type { CarCategory } from "@/data/cars";
import { useCars } from "@/components/providers/CarsProvider";
import { useCatalogFilters } from "@/components/providers/CatalogFiltersProvider";
import { useModal } from "@/components/providers/ModalProvider";
import { useLocation } from "@/components/providers/LocationProvider";
import { CarCard } from "./CarCard";
import { CustomSelect } from "@/components/ui/Select";
import { PriceRangeSelect } from "@/components/ui/PriceRangeSelect";
import {
  ModelBrandSelect,
  type ModelFilterValue,
} from "@/components/ui/ModelBrandSelect";
import { FlagIcon } from "@/components/ui/FlagIcon";
import { formatPrice, cn } from "@/lib/utils";
import { SlidersHorizontal } from "lucide-react";
import type { Locale } from "@/i18n/routing";

export function Catalog() {
  const t = useTranslations("catalog");
  const tCat = useTranslations("categories");
  const locale = useLocale() as Locale;
  const { cars } = useCars();
  const { locations, categories, brandByName } = useCatalogFilters();
  const { openConsultation } = useModal();
  const { city } = useLocation();
  const [dealType, setDealType] = useState<"buy" | "rent">("buy");
  const [category, setCategory] = useState<CarCategory | "all">("all");
  const [location, setLocation] = useState("all");
  const [modelFilter, setModelFilter] = useState<ModelFilterValue>({
    brand: null,
    model: null,
  });
  const [userPriceRange, setUserPriceRange] = useState<{
    min: number;
    max: number;
  } | null>(null);
  const [visible, setVisible] = useState(9);

  const selectDealType = (type: "buy" | "rent") => {
    if (type === dealType) return;
    setDealType(type);
    setCategory("all");
    setLocation("all");
    setModelFilter({ brand: null, model: null });
    setUserPriceRange(null);
    setVisible(9);
  };

  const modeCars = useMemo(
    () => (dealType === "rent" ? cars.filter((c) => c.forRent) : cars),
    [cars, dealType],
  );

  const priceBounds = useMemo(() => {
    const prices = modeCars.map((c) =>
      dealType === "rent" ? c.rentPricePerDay ?? 0 : c.price,
    );
    if (prices.length === 0) return { min: 0, max: 300000 };
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, [modeCars, dealType]);

  const priceMin = userPriceRange?.min ?? priceBounds.min;
  const priceMax = userPriceRange?.max ?? priceBounds.max;

  const modelEntries = useMemo(
    () =>
      modeCars.map((c) => ({
        brand: c.brand,
        model: c.model,
      })),
    [modeCars],
  );

  const filtered = useMemo(() => {
    return modeCars.filter((car) => {
      if (category !== "all" && car.category !== category) return false;
      if (location !== "all" && car.location !== location) return false;
      if (modelFilter.brand && car.brand !== modelFilter.brand) return false;
      if (modelFilter.model && car.model !== modelFilter.model) return false;
      const price =
        dealType === "rent" ? car.rentPricePerDay ?? 0 : car.price;
      if (price < priceMin || price > priceMax) return false;
      return true;
    });
  }, [
    modeCars,
    category,
    location,
    modelFilter,
    priceMin,
    priceMax,
    dealType,
  ]);

  const displayed = filtered.slice(0, visible);

  const formatSliderPrice = (value: number) =>
    formatPrice(value, locale, city.currency, city.rateFromPln);

  const locationOptions = [
    { value: "all", label: t("allLocations") },
    ...locations.map((loc) => ({
      value: loc.name,
      label: loc.name,
      icon: (
        <FlagIcon
          countryCode={loc.countryCode}
          width={20}
          className="h-3.5 w-5 shrink-0"
        />
      ),
    })),
  ];

  return (
    <section id="catalog" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-[28px] font-extrabold tracking-[-0.02em] text-gray-900 sm:text-[36px]">
            {t("title")}
          </h2>
          <p className="mx-auto max-w-xl text-[14px] text-gray-400 sm:text-[15px]">
            {t("subtitle")}
          </p>
        </div>

        <div className="mb-4 flex items-center justify-between border-b border-gray-200">
          <div className="flex gap-6">
            {(["buy", "rent"] as const).map((type) => (
              <button
                key={type}
                onClick={() => selectDealType(type)}
                className={cn(
                  "relative pb-3 text-[14px] font-bold transition",
                  dealType === type
                    ? "text-brand"
                    : "text-gray-400 hover:text-gray-600",
                )}
              >
                {type === "buy" ? t("buyTab") : t("rentTab")}
                {dealType === type && (
                  <span className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-brand" />
                )}
              </button>
            ))}
          </div>
          <button
            onClick={openConsultation}
            className="mb-2 hidden items-center gap-1.5 text-[13px] font-semibold text-gray-500 transition hover:text-brand sm:flex"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {t("advancedSearch")}
          </button>
        </div>

        <div className="mb-8 flex flex-col rounded-[18px] bg-white shadow-[0_10px_40px_rgba(15,23,42,0.06)] lg:flex-row lg:items-stretch">
          <ModelBrandSelect
            label={t("model")}
            value={modelFilter}
            onChange={setModelFilter}
            models={modelEntries}
            brandByName={brandByName}
          />
          <div className="hidden w-px bg-gray-100 lg:block" />
          <CustomSelect
            label={t("location")}
            value={location}
            onChange={setLocation}
            options={locationOptions}
          />
          <div className="hidden w-px bg-gray-100 lg:block" />
          <PriceRangeSelect
            label={t("priceRange")}
            min={priceBounds.min}
            max={priceBounds.max}
            valueMin={priceMin}
            valueMax={priceMax}
            onChange={(min, max) => setUserPriceRange({ min, max })}
            formatValue={formatSliderPrice}
          />
          <button
            onClick={() => setVisible(9)}
            className="m-2 rounded-[14px] bg-brand px-7 py-4 text-[13px] font-extrabold uppercase tracking-[0.04em] text-white transition hover:bg-brand-dark lg:ml-auto lg:min-w-[220px]"
          >
            {t("showCars", { count: filtered.length })}
          </button>
        </div>

        <div className="mb-8 flex gap-1 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id === category ? "all" : cat.id)}
              className={cn(
                "shrink-0 px-3 py-2 text-[14px] font-semibold transition",
                category === cat.id
                  ? "text-brand"
                  : "text-gray-400 hover:text-gray-700",
              )}
            >
              {tCat(cat.id)}
            </button>
          ))}
        </div>

        {displayed.length === 0 ? (
          <p className="py-16 text-center text-gray-500">{t("noResults")}</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {displayed.map((car) => (
              <CarCard key={car.id} car={car} mode={dealType} />
            ))}
          </div>
        )}

        {visible < filtered.length && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setVisible((v) => v + 9)}
              className="rounded-full bg-brand px-10 py-4 text-[13px] font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_12px_30px_rgba(52,120,246,0.3)] transition hover:bg-brand-dark"
            >
              {t("viewMore")}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
