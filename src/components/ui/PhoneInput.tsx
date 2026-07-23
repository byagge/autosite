"use client";

import { useMemo, useState } from "react";
import { useLocale } from "next-intl";
import {
  AsYouType,
  getCountryCallingCode,
  parsePhoneNumberFromString,
  validatePhoneNumberLength,
  type CountryCode,
} from "libphonenumber-js";
import { ChevronDown, Search } from "lucide-react";
import { FlagIcon } from "./FlagIcon";
import { getCountryOptions } from "@/lib/countries";
import { cn } from "@/lib/utils";

type PhoneInputProps = {
  value: string;
  onChange: (value: string) => void;
  defaultCountry?: CountryCode;
  error?: boolean;
  id?: string;
  searchPlaceholder?: string;
};

/**
 * Phone number field with a searchable country-code selector (flag + dial code).
 * Formatting, per-country max length and E.164 normalization are handled by
 * libphonenumber-js — the de-facto standard implementation of Google's
 * libphonenumber, so numbers always follow the real numbering plan of the
 * selected country instead of an arbitrary length cap.
 */
export function PhoneInput({
  value,
  onChange,
  defaultCountry = "PL",
  error,
  id,
  searchPlaceholder = "Search country…",
}: PhoneInputProps) {
  const locale = useLocale();
  const options = useMemo(() => getCountryOptions(locale), [locale]);
  // Lazily hydrate from an incoming E.164 value (e.g. a pre-filled form) once,
  // without needing an effect.
  const initial = useMemo(() => {
    if (value) {
      const parsed = parsePhoneNumberFromString(value);
      if (parsed?.country) {
        return { country: parsed.country, raw: parsed.nationalNumber };
      }
    }
    return { country: defaultCountry, raw: "" };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [country, setCountry] = useState<CountryCode>(initial.country);
  const [raw, setRaw] = useState(initial.raw);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const formatted = useMemo(() => {
    if (!raw) return "";
    return new AsYouType(country).input(raw);
  }, [raw, country]);

  const emit = (nextCountry: CountryCode, nextRaw: string) => {
    if (!nextRaw) {
      onChange("");
      return;
    }
    const parsed = parsePhoneNumberFromString(nextRaw, nextCountry);
    onChange(parsed ? parsed.number : `+${getCountryCallingCode(nextCountry)}${nextRaw}`);
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "");
    // Reject extra keystrokes once the number is already as long as the
    // selected country's numbering plan allows.
    if (digits.length > raw.length && validatePhoneNumberLength(digits, country) === "TOO_LONG") {
      return;
    }
    setRaw(digits);
    emit(country, digits);
  };

  const handleCountrySelect = (code: CountryCode) => {
    setCountry(code);
    setOpen(false);
    setSearch("");
    emit(code, raw);
  };

  const filteredOptions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) => o.name.toLowerCase().includes(q) || o.dialCode.includes(q),
    );
  }, [options, search]);

  const selected = options.find((o) => o.code === country);

  return (
    <div className="flex gap-2">
      <div className="relative shrink-0">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className={cn(
            "flex h-full items-center gap-1.5 rounded-xl border bg-gray-50 px-3 text-[14px] font-semibold text-gray-900 outline-none transition focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20",
            error ? "border-red-300" : "border-gray-200",
          )}
        >
          <FlagIcon countryCode={country.toLowerCase()} width={20} className="h-3.5 w-5 shrink-0" />
          <span>{selected?.dialCode}</span>
          <ChevronDown
            className={cn("h-3.5 w-3.5 text-gray-400 transition", open && "rotate-180")}
          />
        </button>

        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <div className="absolute left-0 top-full z-50 mt-2 w-[280px] overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl">
              <div className="border-b border-gray-100 p-2">
                <div className="flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2">
                  <Search className="h-4 w-4 shrink-0 text-gray-400" />
                  <input
                    autoFocus
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={searchPlaceholder}
                    className="w-full bg-transparent text-[13px] text-gray-900 outline-none placeholder:text-gray-400"
                  />
                </div>
              </div>
              <ul className="max-h-[260px] overflow-y-auto py-1">
                {filteredOptions.map((o) => (
                  <li key={o.code}>
                    <button
                      type="button"
                      onClick={() => handleCountrySelect(o.code)}
                      className={cn(
                        "flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-[13px] transition hover:bg-gray-50",
                        o.code === country ? "bg-brand/5 font-semibold text-brand" : "text-gray-700",
                      )}
                    >
                      <FlagIcon countryCode={o.code.toLowerCase()} width={20} className="h-3.5 w-5 shrink-0" />
                      <span className="min-w-0 flex-1 truncate">{o.name}</span>
                      <span className="shrink-0 text-gray-400">{o.dialCode}</span>
                    </button>
                  </li>
                ))}
                {filteredOptions.length === 0 && (
                  <li className="px-3.5 py-4 text-center text-[13px] text-gray-400">
                    —
                  </li>
                )}
              </ul>
            </div>
          </>
        )}
      </div>

      <input
        id={id}
        type="tel"
        inputMode="tel"
        value={formatted}
        onChange={handleNumberChange}
        placeholder="600 123 456"
        className={cn(
          "min-w-0 flex-1 rounded-xl border bg-gray-50 px-4 py-3 text-[14px] text-gray-900 outline-none transition focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20",
          error ? "border-red-300" : "border-gray-200",
        )}
      />
    </div>
  );
}
