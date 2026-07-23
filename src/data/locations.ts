/** Simulated DB table: car lot locations (countries) */

export type Location = {
  id: string;
  name: string;
  countryCode: string;
};

export const locations: Location[] = [
  { id: "germany", name: "Germany", countryCode: "de" },
  { id: "netherlands", name: "Netherlands", countryCode: "nl" },
  { id: "belgium", name: "Belgium", countryCode: "be" },
  { id: "france", name: "France", countryCode: "fr" },
  { id: "austria", name: "Austria", countryCode: "at" },
  { id: "sweden", name: "Sweden", countryCode: "se" },
  { id: "spain", name: "Spain", countryCode: "es" },
  { id: "norway", name: "Norway", countryCode: "no" },
  { id: "czech-republic", name: "Czech Republic", countryCode: "cz" },
];

export function getLocations() {
  return locations;
}

export function getLocationByName(name: string): Location | undefined {
  return locations.find((l) => l.name === name);
}
