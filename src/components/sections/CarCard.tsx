"use client";

import { useTranslations, useLocale } from "next-intl";
import { Heart, Tag } from "lucide-react";
import { Car } from "@/data/cars";
import { formatPrice, cn } from "@/lib/utils";
import { CarImage } from "@/components/ui/CarImage";
import { useModal } from "@/components/providers/ModalProvider";
import { useLocation } from "@/components/providers/LocationProvider";
import { useFavorites } from "@/components/providers/FavoritesProvider";
import type { Locale } from "@/i18n/routing";

type CarCardProps = {
  car: Car;
  mode?: "buy" | "rent";
};

export function CarCard({ car, mode = "buy" }: CarCardProps) {
  const t = useTranslations("catalog");
  const tCat = useTranslations("categories");
  const locale = useLocale() as Locale;
  const { openQuote, openCarDetail } = useModal();
  const { city } = useLocation();
  const { isFavorite, toggleFavorite } = useFavorites();

  const isRent = mode === "rent";
  const price = isRent ? car.rentPricePerDay ?? 0 : car.price;
  const favorite = isFavorite(car.id);

  const openDetail = () => openCarDetail(car, mode);

  return (
    <article
      onClick={openDetail}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openDetail();
        }
      }}
      role="button"
      tabIndex={0}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.1)]"
    >
      <div className="relative aspect-[16/11] overflow-hidden bg-[#f4f6f8]">
        <CarImage
          car={car}
          className="transition duration-500 group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {car.isNew && (
          <span className="absolute left-3 top-3 rounded-full bg-brand px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white shadow-sm">
            {t("newBadge")}
          </span>
        )}
        <button
          aria-label="Favorite"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(car.id, `${car.brand} ${car.model}`);
          }}
          className={cn(
            "absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition",
            favorite ? "bg-brand text-white" : "bg-white/95 text-gray-400 hover:text-brand",
          )}
        >
          <Heart className="h-3.5 w-3.5" fill={favorite ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-0.5 truncate text-[16px] font-bold tracking-tight text-gray-900">
          {car.brand} {car.model}
        </h3>
        <p className="mb-4 text-[12px] font-medium text-gray-400">
          {tCat(car.category)}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-2.5 py-1 text-[11px] font-bold text-brand">
            <Tag className="h-3 w-3" />
            {isRent ? t("pricePerDay") : t("priceFrom")}
          </span>
          <p className="text-[17px] font-extrabold text-gray-900">
            {formatPrice(price, locale, city.currency, city.rateFromPln)}
            {isRent && (
              <span className="ml-1 text-[12px] font-semibold text-gray-400">
                {t("perDay")}
              </span>
            )}
          </p>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            openQuote(
              isRent
                ? `${car.brand} ${car.model} (${t("rentTab")})`
                : `${car.brand} ${car.model} ${car.trim}`,
            );
          }}
          className="mt-4 w-full rounded-[12px] bg-gray-50 py-3 text-[13px] font-bold text-gray-700 transition hover:bg-brand hover:text-white"
        >
          {isRent ? t("rentThisCar") : t("getQuote")}
        </button>
      </div>
    </article>
  );
}
