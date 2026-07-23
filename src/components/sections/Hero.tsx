"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Gauge,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { CarImage } from "@/components/ui/CarImage";
import { useModal } from "@/components/providers/ModalProvider";
import { useLocation } from "@/components/providers/LocationProvider";
import { useCars } from "@/components/providers/CarsProvider";
import type { Locale } from "@/i18n/routing";

export function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale() as Locale;
  const { openQuote } = useModal();
  const { city } = useLocation();
  const { cars } = useCars();
  const featured = cars.filter((c) => c.featured);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % featured.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [featured.length]);

  if (featured.length === 0) return null;

  const car = featured[current];
  const next = () => setCurrent((prev) => (prev + 1) % featured.length);
  const prev = () =>
    setCurrent((p) => (p - 1 + featured.length) % featured.length);

  return (
    <section className="relative overflow-hidden bg-dark pt-[108px] pb-20 lg:min-h-[920px] lg:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_75%_15%,rgba(52,120,246,0.14),transparent)]" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.42fr)] lg:gap-6 xl:gap-10">
          {/* Left copy + reviews */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-[480px]"
          >
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F5B400]">
              {t("eyebrow")}
            </p>
            <h1 className="mb-5 text-[40px] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-[48px] xl:text-[54px]">
              {t("title")}
            </h1>
            <p className="mb-10 max-w-[360px] text-[15px] leading-[1.7] text-white/45">
              {t("subtitle")}
            </p>

            {/* Reviews block — stars above, 12K+ + label below */}
            <div>
              <div className="mb-2.5 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-[#F5B400] text-[#F5B400]"
                  />
                ))}
              </div>
              <div className="flex items-baseline gap-2.5">
                <span className="text-[36px] font-extrabold leading-none tracking-tight text-white sm:text-[40px]">
                  {t("reviewsCount")}
                </span>
                <span className="text-[15px] font-medium text-white/55">
                  {t("reviewsLabel")}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: slider image + white detail card */}
          <div className="relative min-h-[420px] lg:min-h-[520px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={car.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45 }}
                className="relative"
              >
                {/* Main large image + floating card */}
                <div className="relative">
                  <div className="relative aspect-[4/3.2] w-full max-w-[620px] overflow-hidden rounded-[28px] lg:aspect-[5/4] lg:max-w-none xl:w-[88%]">
                    <CarImage
                      car={car}
                      priority
                      sizes="(max-width: 1024px) 100vw, 55vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <a
                      href="#catalog"
                      className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-[#2a2a2a]/85 px-5 py-3 text-[12px] font-bold uppercase tracking-[0.05em] text-white backdrop-blur-md transition hover:bg-black"
                    >
                      {t("viewCatalog")}
                      <ArrowRight
                        className="h-4 w-4 text-brand"
                        strokeWidth={2.5}
                      />
                    </a>
                  </div>

                  {/* White floating product card — over lower-right of photo */}
                  <div className="relative z-10 mt-4 w-full rounded-[22px] bg-white p-5 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:absolute sm:bottom-6 sm:right-0 sm:mt-0 sm:w-[280px] lg:bottom-8 lg:w-[300px]">
                    <div className="mb-3 flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-[16px] font-extrabold leading-snug text-gray-900">
                          {car.brand} {car.model} {car.trim}
                        </h3>
                        <p className="mt-0.5 text-[12px] text-gray-400">
                          {t("electric")}
                        </p>
                      </div>
                      {car.isNew && (
                        <span className="shrink-0 rounded-md bg-dark px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white">
                          {t("new")}
                        </span>
                      )}
                    </div>

                    <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-xl bg-gray-100">
                      <CarImage car={car} sizes="300px" />
                    </div>

                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-gray-500">
                        <Gauge className="h-3.5 w-3.5 text-brand" />
                        {t("freeInspection")}
                      </span>
                      <span className="text-[18px] font-extrabold text-gray-900">
                        {formatPrice(
                          car.price,
                          locale,
                          city.currency,
                          city.rateFromPln,
                        )}
                      </span>
                    </div>

                    <button
                      onClick={() =>
                        openQuote(`${car.brand} ${car.model} ${car.trim}`)
                      }
                      className="flex w-full items-center justify-center rounded-full bg-brand py-3.5 text-[12px] font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_10px_28px_rgba(52,120,246,0.35)] transition hover:bg-brand-dark"
                    >
                      {t("makeOffer")}
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Counter below photo; arrows bottom-right of the block */}
            <div className="mt-5 flex items-center justify-between xl:w-[88%]">
              <span className="text-[14px] font-semibold tabular-nums text-white/55">
                {String(current + 1).padStart(2, "0")}
                <span className="text-white/25">
                  /{String(featured.length).padStart(2, "0")}
                </span>
              </span>
              <div className="flex gap-2.5">
                <button
                  onClick={prev}
                  aria-label="Previous"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2a2a2a] text-white transition hover:bg-brand"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={next}
                  aria-label="Next"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2a2a2a] text-white transition hover:bg-brand"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
