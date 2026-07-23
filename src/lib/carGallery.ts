import type { Car } from "@/data/cars";

/** All photos for a lot: primary cover + ordered gallery extras. */
export function getCarImages(car: Car): string[] {
  const extras = car.gallery ?? [];
  const merged = [car.image, ...extras].filter(Boolean);
  return [...new Set(merged)];
}

/** Flatten primary + gallery for the visual editor. */
export function getEditablePhotoList(car: {
  image?: string;
  gallery?: string[];
}): string[] {
  return getCarImages({
    image: car.image ?? "",
    gallery: car.gallery,
  } as Car);
}

/** Split ordered list back into primary image + gallery extras. */
export function splitPhotoList(urls: string[]): {
  image: string;
  gallery: string[];
} {
  const unique = [...new Set(urls.filter(Boolean))];
  return {
    image: unique[0] ?? "",
    gallery: unique.slice(1),
  };
}
