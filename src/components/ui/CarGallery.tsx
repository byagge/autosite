"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { carImageDataUri } from "@/lib/carImage";
import type { Car } from "@/data/cars";

type CarGalleryProps = {
  car: Car;
  images: string[];
  className?: string;
};

export function CarGallery({ car, images, className }: CarGalleryProps) {
  const [active, setActive] = useState(0);
  const [broken, setBroken] = useState<Set<string>>(() => new Set());
  const [lightbox, setLightbox] = useState(false);

  const validImages = useMemo(
    () => images.filter((src) => !broken.has(src)),
    [images, broken],
  );

  const safeActive = Math.min(active, Math.max(0, validImages.length - 1));
  const current = validImages[safeActive] ?? carImageDataUri(car);
  const alt = `${car.brand} ${car.model} ${car.trim}`;

  const markBroken = useCallback((src: string) => {
    setBroken((prev) => new Set(prev).add(src));
  }, []);

  const go = useCallback(
    (dir: -1 | 1) => {
      if (validImages.length < 2) return;
      setActive((i) => (i + dir + validImages.length) % validImages.length);
    },
    [validImages.length],
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        setLightbox(false);
        return;
      }
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [lightbox, go]);

  return (
    <>
      <div className={cn("flex flex-col", className)}>
        {/* Main viewer — object-contain so the full photo is visible */}
        <button
          type="button"
          onClick={() => setLightbox(true)}
          className="group relative flex min-h-[280px] w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-2xl bg-[#eef1f5] sm:min-h-[360px] lg:min-h-[420px]"
          aria-label="Open full-size photo"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={current}
            src={current}
            alt={alt}
            onError={() => markBroken(current)}
            className="max-h-[420px] w-full object-contain p-3 transition duration-300 group-hover:scale-[1.01] sm:p-4"
          />
          <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/45 px-3 py-1.5 text-[11px] font-semibold text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
            <Expand className="h-3.5 w-3.5" />
            {safeActive + 1} / {validImages.length}
          </span>
          {validImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-md opacity-0 transition hover:bg-white group-hover:opacity-100"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-md opacity-0 transition hover:bg-white group-hover:opacity-100"
                aria-label="Next photo"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </button>

        {/* Thumbnails */}
        {validImages.length > 1 && (
          <div className="dropdown-scroll mt-3 flex gap-2 overflow-x-auto pb-1">
            {validImages.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "relative h-[68px] w-[92px] shrink-0 overflow-hidden rounded-xl bg-[#eef1f5] ring-2 transition",
                  i === safeActive ? "ring-brand" : "ring-transparent hover:ring-brand/30",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt=""
                  onError={() => markBroken(src)}
                  className="h-full w-full object-contain p-1"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Full-size lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            onClick={() => setLightbox(false)}
          >
            <button
              type="button"
              onClick={() => setLightbox(false)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6 sm:top-6"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            {validImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="relative flex max-h-[90vh] max-w-[min(96vw,1200px)] items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={current}
                alt={alt}
                width={1200}
                height={800}
                unoptimized
                className="max-h-[90vh] w-auto max-w-full object-contain"
                onError={() => markBroken(current)}
              />
            </motion.div>

            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[13px] font-medium text-white/60">
              {safeActive + 1} / {validImages.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
