/** Simulated DB table: car body categories */

import type { CarCategory } from "./cars";

export type Category = {
  id: CarCategory;
  sortOrder: number;
};

export const categories: Category[] = [
  { id: "hatchback", sortOrder: 1 },
  { id: "sport", sortOrder: 2 },
  { id: "mpv", sortOrder: 3 },
  { id: "suv", sortOrder: 4 },
  { id: "sedan", sortOrder: 5 },
  { id: "van", sortOrder: 6 },
  { id: "wagon", sortOrder: 7 },
];

export function getCategories() {
  return categories;
}
