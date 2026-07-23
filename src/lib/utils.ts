import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { CurrencyCode } from "@/data/cities";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** `pricePln` is always the catalog base price in PLN */
export function formatPrice(
  pricePln: number,
  locale: string,
  currency: CurrencyCode = "PLN",
  rateFromPln = 1,
) {
  const amount = Math.round(pricePln * rateFromPln);
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
