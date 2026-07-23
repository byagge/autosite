"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { Modal } from "@/components/ui/Modal";
import { ContactForm } from "@/components/ui/ContactForm";
import { CarDetailModal } from "@/components/ui/CarDetailModal";
import { FavoritesModal } from "@/components/ui/FavoritesModal";
import { useFavorites } from "@/components/providers/FavoritesProvider";
import type { Car } from "@/data/cars";

type ModalType = "consultation" | "quote" | "carDetail" | "favorites" | null;

type ModalContextType = {
  openConsultation: () => void;
  openQuote: (carModel?: string) => void;
  openCarDetail: (car: Car, mode?: "buy" | "rent") => void;
  openFavorites: () => void;
  close: () => void;
};

const ModalContext = createContext<ModalContextType | null>(null);

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used within ModalProvider");
  return ctx;
}

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const t = useTranslations("modal");
  const tCatalog = useTranslations("catalog");
  const tFav = useTranslations("favorites");
  const { favorites } = useFavorites();
  const [type, setType] = useState<ModalType>(null);
  const [carModel, setCarModel] = useState<string>("");
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [selectedMode, setSelectedMode] = useState<"buy" | "rent">("buy");

  const openConsultation = useCallback(() => {
    setCarModel("");
    setType("consultation");
  }, []);

  const openQuote = useCallback((model?: string) => {
    setCarModel(model ?? "");
    setType("quote");
  }, []);

  const openCarDetail = useCallback((car: Car, mode: "buy" | "rent" = "buy") => {
    setSelectedCar(car);
    setSelectedMode(mode);
    setType("carDetail");
  }, []);

  const openFavorites = useCallback(() => setType("favorites"), []);

  const close = useCallback(() => setType(null), []);

  const isCarDetail = type === "carDetail";
  const isFavorites = type === "favorites";

  const title =
    type === "consultation"
      ? t("consultationTitle")
      : type === "quote"
        ? t("quoteTitle")
        : type === "favorites"
          ? tFav("modalTitle")
          : "";

  const subtitle =
    type === "consultation"
      ? t("consultationSubtitle")
      : type === "quote"
        ? t("quoteSubtitle")
        : type === "favorites"
          ? favorites.length > 0
            ? tFav("modalSubtitle", { count: favorites.length })
            : tFav("modalSubtitleEmpty")
          : undefined;

  const handleGetQuoteFromDetail = () => {
    if (!selectedCar) return;
    const label =
      selectedMode === "rent"
        ? `${selectedCar.brand} ${selectedCar.model} (${tCatalog("rentTab")})`
        : `${selectedCar.brand} ${selectedCar.model} ${selectedCar.trim}`;
    openQuote(label);
  };

  return (
    <ModalContext.Provider
      value={{ openConsultation, openQuote, openCarDetail, openFavorites, close }}
    >
      {children}
      <Modal
        isOpen={type !== null}
        onClose={close}
        title={title}
        subtitle={subtitle}
        bare={isCarDetail}
        hideScrollbar={isCarDetail}
        className={
          isCarDetail
            ? "max-w-[min(96vw,1120px)]"
            : isFavorites
              ? "max-w-[960px]"
              : undefined
        }
      >
        {isCarDetail && selectedCar ? (
          <CarDetailModal
            car={selectedCar}
            mode={selectedMode}
            onClose={close}
            onGetQuote={handleGetQuoteFromDetail}
          />
        ) : isFavorites ? (
          <FavoritesModal />
        ) : (
          <ContactForm carModel={carModel} onSuccess={() => setTimeout(close, 2000)} />
        )}
      </Modal>
    </ModalContext.Provider>
  );
}
