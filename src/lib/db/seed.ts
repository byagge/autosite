import fs from "fs/promises";
import path from "path";
import { cars } from "@/data/cars";
import { brands } from "@/data/brands";
import { categories } from "@/data/categories";
import { locations } from "@/data/locations";
import { cities } from "@/data/cities";
import { reviews } from "@/data/reviews";
import { notifications } from "@/data/notifications";
import { sessions } from "@/data/sessions";
import { carGalleryExtras } from "@/data/carGalleries";
import { DEFAULT_SETTINGS, LOCALES, type LocaleCode } from "./constants";

const DB_DIR = path.join(process.cwd(), "data", "db");
const MESSAGES_DIR = path.join(DB_DIR, "messages");
const ROOT_MESSAGES = path.join(process.cwd(), "messages");

let seeded = false;

export async function seedDatabaseIfEmpty(): Promise<void> {
  if (seeded) return;

  await fs.mkdir(DB_DIR, { recursive: true });
  await fs.mkdir(MESSAGES_DIR, { recursive: true });

  const marker = path.join(DB_DIR, "cars.json");
  try {
    await fs.access(marker);
    seeded = true;
    return;
  } catch {
    /* seed below */
  }

  const carsWithGallery = cars.map((car) => ({
    ...car,
    gallery: carGalleryExtras[car.id] ?? [],
  }));

  await fs.writeFile(
    path.join(DB_DIR, "cars.json"),
    `${JSON.stringify(carsWithGallery, null, 2)}\n`,
  );
  await fs.writeFile(
    path.join(DB_DIR, "brands.json"),
    `${JSON.stringify(brands, null, 2)}\n`,
  );
  await fs.writeFile(
    path.join(DB_DIR, "categories.json"),
    `${JSON.stringify(categories, null, 2)}\n`,
  );
  await fs.writeFile(
    path.join(DB_DIR, "locations.json"),
    `${JSON.stringify(locations, null, 2)}\n`,
  );
  await fs.writeFile(
    path.join(DB_DIR, "cities.json"),
    `${JSON.stringify(cities, null, 2)}\n`,
  );
  await fs.writeFile(
    path.join(DB_DIR, "reviews.json"),
    `${JSON.stringify(reviews, null, 2)}\n`,
  );
  await fs.writeFile(
    path.join(DB_DIR, "notifications.json"),
    `${JSON.stringify(notifications, null, 2)}\n`,
  );
  await fs.writeFile(
    path.join(DB_DIR, "sessions.json"),
    `${JSON.stringify(sessions, null, 2)}\n`,
  );
  await fs.writeFile(
    path.join(DB_DIR, "settings.json"),
    `${JSON.stringify(DEFAULT_SETTINGS, null, 2)}\n`,
  );

  for (const locale of LOCALES) {
    const src = path.join(ROOT_MESSAGES, `${locale}.json`);
    const dest = path.join(MESSAGES_DIR, `${locale}.json`);
    try {
      const raw = await fs.readFile(src, "utf-8");
      await fs.writeFile(dest, raw);
    } catch {
      /* skip missing locale */
    }
  }

  seeded = true;
}

export async function copyMessagesToRoot(locale: LocaleCode): Promise<void> {
  const src = path.join(MESSAGES_DIR, `${locale}.json`);
  const dest = path.join(ROOT_MESSAGES, `${locale}.json`);
  const raw = await fs.readFile(src, "utf-8");
  await fs.writeFile(dest, raw);
}

export async function syncAllMessagesToRoot(): Promise<void> {
  for (const locale of LOCALES) {
    try {
      await copyMessagesToRoot(locale);
    } catch {
      /* skip */
    }
  }
}
