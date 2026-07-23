/** Simulated DB table: cities with bound currencies */

export type CurrencyCode = "PLN" | "CZK" | "EUR" | "USD";

export type SupportedLocale = "pl" | "cs" | "de" | "sk" | "en";

export type City = {
  id: string;
  slug: string;
  /** Display names per locale */
  name: Record<SupportedLocale, string>;
  country: Record<SupportedLocale, string>;
  currency: CurrencyCode;
  /** Multiply PLN base price by this to get local currency amount */
  rateFromPln: number;
  /** ISO 3166-1 alpha-2 country code, used to render the flag via CDN */
  countryCode: string;
};

/** Base prices in catalog are stored in PLN */
export const cities: City[] = [
  {
    id: "wroclaw",
    slug: "wroclaw",
    name: {
      pl: "Wrocław",
      cs: "Vratislav",
      de: "Breslau",
      sk: "Vroclav",
      en: "Wrocław",
    },
    country: {
      pl: "Polska",
      cs: "Polsko",
      de: "Polen",
      sk: "Poľsko",
      en: "Poland",
    },
    currency: "PLN",
    rateFromPln: 1,
    countryCode: "pl",
  },
  {
    id: "warsaw",
    slug: "warsaw",
    name: {
      pl: "Warszawa",
      cs: "Varšava",
      de: "Warschau",
      sk: "Varšava",
      en: "Warsaw",
    },
    country: {
      pl: "Polska",
      cs: "Polsko",
      de: "Polen",
      sk: "Poľsko",
      en: "Poland",
    },
    currency: "PLN",
    rateFromPln: 1,
    countryCode: "pl",
  },
  {
    id: "krakow",
    slug: "krakow",
    name: {
      pl: "Kraków",
      cs: "Krakov",
      de: "Krakau",
      sk: "Krakov",
      en: "Krakow",
    },
    country: {
      pl: "Polska",
      cs: "Polsko",
      de: "Polen",
      sk: "Poľsko",
      en: "Poland",
    },
    currency: "PLN",
    rateFromPln: 1,
    countryCode: "pl",
  },
  {
    id: "prague",
    slug: "prague",
    name: {
      pl: "Praga",
      cs: "Praha",
      de: "Prag",
      sk: "Praha",
      en: "Prague",
    },
    country: {
      pl: "Czechy",
      cs: "Česko",
      de: "Tschechien",
      sk: "Česko",
      en: "Czech Republic",
    },
    currency: "CZK",
    rateFromPln: 5.85,
    countryCode: "cz",
  },
  {
    id: "brno",
    slug: "brno",
    name: {
      pl: "Brno",
      cs: "Brno",
      de: "Brünn",
      sk: "Brno",
      en: "Brno",
    },
    country: {
      pl: "Czechy",
      cs: "Česko",
      de: "Tschechien",
      sk: "Česko",
      en: "Czech Republic",
    },
    currency: "CZK",
    rateFromPln: 5.85,
    countryCode: "cz",
  },
  {
    id: "berlin",
    slug: "berlin",
    name: {
      pl: "Berlin",
      cs: "Berlín",
      de: "Berlin",
      sk: "Berlín",
      en: "Berlin",
    },
    country: {
      pl: "Niemcy",
      cs: "Německo",
      de: "Deutschland",
      sk: "Nemecko",
      en: "Germany",
    },
    currency: "EUR",
    rateFromPln: 0.233,
    countryCode: "de",
  },
  {
    id: "munich",
    slug: "munich",
    name: {
      pl: "Monachium",
      cs: "Mnichov",
      de: "München",
      sk: "Mníchov",
      en: "Munich",
    },
    country: {
      pl: "Niemcy",
      cs: "Německo",
      de: "Deutschland",
      sk: "Nemecko",
      en: "Germany",
    },
    currency: "EUR",
    rateFromPln: 0.233,
    countryCode: "de",
  },
  {
    id: "hamburg",
    slug: "hamburg",
    name: {
      pl: "Hamburg",
      cs: "Hamburk",
      de: "Hamburg",
      sk: "Hamburg",
      en: "Hamburg",
    },
    country: {
      pl: "Niemcy",
      cs: "Německo",
      de: "Deutschland",
      sk: "Nemecko",
      en: "Germany",
    },
    currency: "EUR",
    rateFromPln: 0.233,
    countryCode: "de",
  },
  {
    id: "bratislava",
    slug: "bratislava",
    name: {
      pl: "Bratysława",
      cs: "Bratislava",
      de: "Pressburg",
      sk: "Bratislava",
      en: "Bratislava",
    },
    country: {
      pl: "Słowacja",
      cs: "Slovensko",
      de: "Slowakei",
      sk: "Slovensko",
      en: "Slovakia",
    },
    currency: "EUR",
    rateFromPln: 0.233,
    countryCode: "sk",
  },
  {
    id: "kosice",
    slug: "kosice",
    name: {
      pl: "Koszyce",
      cs: "Košice",
      de: "Kaschau",
      sk: "Košice",
      en: "Košice",
    },
    country: {
      pl: "Słowacja",
      cs: "Slovensko",
      de: "Slowakei",
      sk: "Slovensko",
      en: "Slovakia",
    },
    currency: "EUR",
    rateFromPln: 0.233,
    countryCode: "sk",
  },
];

export const DEFAULT_CITY_ID = "wroclaw";

export function getCities() {
  return cities;
}

export function getCityById(id: string) {
  return cities.find((c) => c.id === id) ?? cities[0];
}
