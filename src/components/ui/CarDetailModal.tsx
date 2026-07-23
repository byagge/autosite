"use client";

import { useMemo } from "react";
import { useTranslations, useLocale } from "next-intl";
import {
  X,
  Heart,
  Globe2,
  Calendar,
  Gauge,
  Zap,
  Fuel,
  Settings2,
  Compass,
  Tag,
} from "lucide-react";
import type { Car } from "@/data/cars";
import { CarGallery } from "./CarGallery";
import { FlagIcon } from "./FlagIcon";
import { Button } from "./Button";
import { formatPrice, cn } from "@/lib/utils";
import { getCarDetails, getCarDiscount } from "@/lib/carDetails";
import { getCarImages } from "@/lib/carGallery";
import { useCatalogFilters } from "@/components/providers/CatalogFiltersProvider";
import { useFavorites } from "@/components/providers/FavoritesProvider";
import { useLocation } from "@/components/providers/LocationProvider";
import type { Locale } from "@/i18n/routing";

type CarDetailModalProps = {
  car: Car;
  mode: "buy" | "rent";
  onClose: () => void;
  onGetQuote: () => void;
};

export function CarDetailModal({ car, mode, onClose, onGetQuote }: CarDetailModalProps) {
  const t = useTranslations("carDetail");
  const tCatalog = useTranslations("catalog");
  const tCat = useTranslations("categories");
  const tFuel = useTranslations("fuel");
  const locale = useLocale() as Locale;
  const { city } = useLocation();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { locationByName } = useCatalogFilters();

  const details = getCarDetails(car);
  const images = useMemo(() => getCarImages(car), [car]);
  const favorite = isFavorite(car.id);
  const isRent = mode === "rent";
  const discount = !isRent ? getCarDiscount(car) : null;
  const price = isRent ? car.rentPricePerDay ?? 0 : car.price;
  const countryCode = locationByName.get(car.location)?.countryCode;

  const specs: {
    icon: typeof Globe2;
    label: string;
    value: string;
    flag?: React.ReactNode;
  }[] = [
    {
      icon: Globe2,
      label: t("originCountry"),
      value: car.location,
      flag: countryCode ? (
        <FlagIcon countryCode={countryCode} width={22} className="h-3.5 w-[22px] shrink-0" />
      ) : undefined,
    },
    { icon: Calendar, label: t("year"), value: String(car.year) },
    {
      icon: Gauge,
      label: t("mileage"),
      value: `${car.mileage.toLocaleString(locale)} km`,
    },
    {
      icon: Zap,
      label: t("engine"),
      value:
        car.fuel === "electric"
          ? `${details.horsePower} KM`
          : `${details.engineCcm.toLocaleString(locale)} cm³ (${details.horsePower} KM)`,
    },
    { icon: Fuel, label: t("fuelType"), value: tFuel(car.fuel) },
    { icon: Settings2, label: t("gearbox"), value: t(details.gearbox) },
    { icon: Compass, label: t("drivetrain"), value: t(details.drivetrain) },
  ];

  return (
    <div className="grid lg:grid-cols-[1.15fr_1fr] lg:items-start">
      {/* Gallery */}
      <div className="relative border-b border-gray-100 p-5 sm:p-6 lg:border-b-0 lg:border-r lg:pr-6">
        <CarGallery car={car} images={images} />

        {car.isNew && (
          <span className="absolute left-8 top-8 rounded-full bg-brand px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white shadow-sm">
            {tCatalog("newBadge")}
          </span>
        )}

        <button
          onClick={() => toggleFavorite(car.id, `${car.brand} ${car.model}`)}
          aria-label="Favorite"
          className={cn(
            "absolute right-8 top-8 flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition",
            favorite ? "bg-brand text-white" : "bg-white/95 text-gray-400 hover:text-brand",
          )}
        >
          <Heart className="h-4 w-4" fill={favorite ? "currentColor" : "none"} />
        </button>
      </div>

      {/* Details */}
      <div className="relative flex flex-col p-5 sm:p-6 lg:max-h-[min(88vh,720px)] lg:overflow-y-auto lg:pl-6 modal-scroll">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-gray-200 hover:text-gray-900 sm:right-6 sm:top-6"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.1em] text-brand">
          {tCat(car.category)}
        </p>
        <h2 className="mb-5 pr-12 text-[22px] font-extrabold leading-tight text-gray-900 sm:text-[26px]">
          {car.brand} {car.model}
          <span className="mt-0.5 block text-[15px] font-semibold text-gray-400 sm:inline sm:ml-1.5">
            {car.trim}
          </span>
        </h2>

        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {specs.map((spec) => (
            <div
              key={spec.label}
              className="flex items-start gap-2.5 rounded-2xl bg-[#f7f8fa] px-3.5 py-3"
            >
              <spec.icon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                  {spec.label}
                </p>
                <p className="mt-0.5 flex items-center gap-2 text-[13px] font-bold leading-snug text-gray-900">
                  {spec.flag}
                  <span className="break-words">{spec.value}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-auto rounded-2xl bg-gradient-to-br from-brand/[0.07] to-brand/[0.02] p-5 ring-1 ring-brand/10">
          {isRent ? (
            <>
              <p className="mb-1 text-[11px] font-bold uppercase tracking-wide text-gray-400">
                {tCatalog("pricePerDay")}
              </p>
              <p className="text-[28px] font-extrabold text-gray-900">
                {formatPrice(price, locale, city.currency, city.rateFromPln)}
                <span className="ml-1.5 text-[14px] font-semibold text-gray-400">
                  {tCatalog("perDay")}
                </span>
              </p>
            </>
          ) : discount ? (
            <>
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
                  {t("marketPrice")}
                </p>
                <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-extrabold text-white">
                  -{discount.discountPercent}%
                </span>
              </div>
              <p className="mb-2 text-[14px] font-semibold text-gray-400 line-through">
                {formatPrice(
                  discount.oldPrice,
                  locale,
                  city.currency,
                  city.rateFromPln,
                )}
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wide text-brand">
                {t("ourPrice")}
              </p>
              <p className="text-[28px] font-extrabold text-gray-900">
                {formatPrice(car.price, locale, city.currency, city.rateFromPln)}
              </p>
            </>
          ) : (
            <>
              <p className="mb-1 text-[11px] font-bold uppercase tracking-wide text-gray-400">
                {t("ourPrice")}
              </p>
              <p className="text-[28px] font-extrabold text-gray-900">
                {formatPrice(car.price, locale, city.currency, city.rateFromPln)}
              </p>
            </>
          )}
        </div>

        <Button onClick={onGetQuote} size="lg" className="mt-4 w-full shrink-0">
          <Tag className="h-4 w-4" />
          {isRent ? tCatalog("rentThisCar") : tCatalog("getQuote")}
        </Button>

        <p className="mt-4 shrink-0 break-all text-center text-[11px] font-medium tracking-wide text-gray-300">
          {t("vin")}: {details.vin}
        </p>
      </div>
    </div>
  );
}
