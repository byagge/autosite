"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { Heart, Sparkles } from "lucide-react";
import { useFavorites } from "@/components/providers/FavoritesProvider";
import { useCars } from "@/components/providers/CarsProvider";
import { useModal } from "@/components/providers/ModalProvider";
import { CarCard } from "@/components/sections/CarCard";
import { Button } from "./Button";

export function FavoritesModal() {
  const t = useTranslations("favorites");
  const { favorites } = useFavorites();
  const { cars } = useCars();
  const { close } = useModal();

  const favoriteCars = useMemo(
    () => cars.filter((c) => favorites.includes(c.id)),
    [cars, favorites],
  );

  if (favoriteCars.length === 0) {
    return (
      <div className="flex flex-col items-center px-4 py-10 text-center sm:py-14">
        <div className="relative mb-6">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-brand/15 to-brand/5">
            <Heart className="h-11 w-11 text-brand/35" strokeWidth={1.5} />
          </div>
          <span className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md ring-4 ring-white">
            <Sparkles className="h-4 w-4 text-brand" />
          </span>
        </div>
        <h3 className="mb-2 text-[18px] font-extrabold text-gray-900">
          {t("emptyTitle")}
        </h3>
        <p className="mb-8 max-w-sm text-[14px] leading-relaxed text-gray-400">
          {t("emptyDescription")}
        </p>
        <Button
          onClick={() => {
            close();
            document.querySelector("#catalog")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          {t("browseCatalog")}
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {favoriteCars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}
