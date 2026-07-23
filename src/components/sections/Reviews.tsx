"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Star } from "lucide-react";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 5000;
const TRANSITION_MS = 600;
const CLONE_COUNT = 3;

function formatRelativeDate(iso: string, locale: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.round(
    (startOfToday.getTime() - startOfDay.getTime()) / 86_400_000,
  );

  try {
    const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
    if (Math.abs(diffDays) < 7) return rtf.format(-diffDays, "day");
    if (Math.abs(diffDays) < 30) {
      return rtf.format(-Math.round(diffDays / 7), "week");
    }
    if (Math.abs(diffDays) < 365) {
      return rtf.format(-Math.round(diffDays / 30), "month");
    }
    return rtf.format(-Math.round(diffDays / 365), "year");
  } catch {
    return new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(date);
  }
}

export function Reviews() {
  const t = useTranslations("reviews");
  const locale = useLocale();
  const { reviews } = useSiteContent();
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [instant, setInstant] = useState(false);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const slides =
    reviews.length > 0
      ? [...reviews, ...reviews.slice(0, CLONE_COUNT)]
      : [];

  const measure = useCallback((i: number) => {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    if (!track || !first) return;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0");
    const step = first.getBoundingClientRect().width + gap;
    setOffset(i * step);
  }, []);

  useEffect(() => {
    measure(index);
    const onResize = () => measure(index);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((i) => i + 1);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    if (index < reviews.length) return;
    const id = setTimeout(() => {
      setInstant(true);
      setIndex((i) => i - reviews.length);
    }, TRANSITION_MS);
    return () => clearTimeout(id);
  }, [index, reviews.length]);

  useEffect(() => {
    if (!instant) return;
    const id = requestAnimationFrame(() => setInstant(false));
    return () => cancelAnimationFrame(id);
  }, [instant]);

  const activeDot =
    reviews.length > 0
      ? ((index % reviews.length) + reviews.length) % reviews.length
      : 0;

  return (
    <section
      id="reviews"
      className="bg-white py-16 lg:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-[32px] font-extrabold leading-tight tracking-[-0.02em] text-gray-900 sm:text-[40px]">
            {t("storiesTitle")}
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#F5B400] text-[#F5B400]" />
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-500">
              {t("rating")} · {t("count")}
            </span>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div
            ref={trackRef}
            className="flex gap-5"
            style={{
              transform: `translateX(-${offset}px)`,
              transition: instant ? "none" : `transform ${TRANSITION_MS}ms ease`,
            }}
          >
            {slides.map((review, i) => (
              <div
                key={`${review.id}-${i}`}
                className="flex shrink-0 basis-full flex-col rounded-[24px] bg-[#f7f8fa] p-6 sm:basis-1/2 sm:p-7 lg:basis-1/3"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-lg font-extrabold text-white shadow-lg shadow-brand/30">
                    {review.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-bold text-gray-900">{review.name}</p>
                    <p className="text-sm text-gray-400">
                      {formatRelativeDate(review.date, locale)}
                    </p>
                  </div>
                </div>

                <div className="mb-3 flex gap-0.5">
                  {[...Array(review.rating)].map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-[#F5B400] text-[#F5B400]" />
                  ))}
                </div>

                <blockquote className="text-[14px] leading-relaxed text-gray-600">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Review ${i + 1}`}
              className={cn(
                "h-2 rounded-full transition-all",
                i === activeDot ? "w-6 bg-brand" : "w-2 bg-gray-200 hover:bg-gray-300",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
