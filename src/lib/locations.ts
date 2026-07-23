import { getLocationByName } from "@/data/locations";

/** @deprecated Use Location.countryCode from the DB instead */
export function getLocationCountryCode(location: string): string | undefined {
  return getLocationByName(location)?.countryCode;
}
