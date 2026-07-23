"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { FlagIcon } from "@/components/ui/FlagIcon";

const localeMeta: Record<Locale, { code: string; label: string; countryCode: string }> = {
  pl: { code: "PL", label: "Polski", countryCode: "pl" },
  cs: { code: "CS", label: "Čeština", countryCode: "cz" },
  de: { code: "DE", label: "Deutsch", countryCode: "de" },
  sk: { code: "SK", label: "Slovenčina", countryCode: "sk" },
  en: { code: "EN", label: "English", countryCode: "gb" },
};

export function LanguageSwitcher({ dark = false }: { dark?: boolean }) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const switchLocale = (next: Locale) => {
    setOpen(false);
    router.replace(pathname, { locale: next });
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[13px] font-semibold transition",
          dark
            ? "text-white/80 hover:bg-white/10 hover:text-white"
            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
        )}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <FlagIcon countryCode={localeMeta[locale].countryCode} width={20} className="h-3.5 w-5" />
        <span>{localeMeta[locale].code}</span>
        <ChevronDown className={cn("h-3.5 w-3.5 opacity-50 transition", open && "rotate-180")} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div
            role="listbox"
            className="absolute right-0 top-full z-50 mt-2 min-w-[180px] overflow-hidden rounded-2xl border border-gray-100 bg-white py-1.5 shadow-2xl"
          >
            {routing.locales.map((loc) => (
              <button
                key={loc}
                role="option"
                aria-selected={loc === locale}
                onClick={() => switchLocale(loc)}
                className={cn(
                  "flex w-full items-center gap-3 px-3.5 py-2.5 text-left text-sm transition hover:bg-gray-50",
                  loc === locale ? "font-semibold text-brand" : "text-gray-700",
                )}
              >
                <FlagIcon countryCode={localeMeta[loc].countryCode} width={20} className="h-4 w-[22px]" />
                <span className="flex-1">{localeMeta[loc].label}</span>
                {loc === locale && <Check className="h-4 w-4 text-brand" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
