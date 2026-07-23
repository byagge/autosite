import { getCountries, getCountryCallingCode, type CountryCode } from "libphonenumber-js";

export type CountryOption = {
  code: CountryCode;
  dialCode: string;
  name: string;
};

/** Countries most relevant to this business, pinned to the top of the list. */
const PRIORITY: CountryCode[] = ["PL", "DE", "CZ", "SK", "GB", "UA"];

let cache: { locale: string; options: CountryOption[] } | null = null;

/** Builds the full dial-code country list, localized via the built-in Intl API (no extra dataset needed). */
export function getCountryOptions(locale: string): CountryOption[] {
  if (cache && cache.locale === locale) return cache.options;

  let displayNames: Intl.DisplayNames;
  try {
    displayNames = new Intl.DisplayNames([locale, "en"], { type: "region" });
  } catch {
    displayNames = new Intl.DisplayNames(["en"], { type: "region" });
  }

  const all: CountryOption[] = getCountries().map((code) => ({
    code,
    dialCode: `+${getCountryCallingCode(code)}`,
    name: displayNames.of(code) ?? code,
  }));
  all.sort((a, b) => a.name.localeCompare(b.name, locale));

  const priority = PRIORITY.map((code) => all.find((c) => c.code === code)).filter(
    (c): c is CountryOption => Boolean(c),
  );
  const rest = all.filter((c) => !PRIORITY.includes(c.code));

  const options = [...priority, ...rest];
  cache = { locale, options };
  return options;
}
