import type { Car } from "@/data/cars";

export type Gearbox = "automatic" | "manual";
export type Drivetrain = "fwd" | "rwd" | "awd";

export type CarDetails = {
  engineCcm: number;
  horsePower: number;
  gearbox: Gearbox;
  drivetrain: Drivetrain;
  vin: string;
};

/** Small deterministic hash so the same car always renders the same "extra" specs. */
function seedFromString(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) >>> 0;
  }
  return h;
}

function nextRand(seed: number): number {
  // xorshift-ish step — deterministic, no external deps
  let s = seed ^ 0x9e3779b9;
  s ^= s << 13;
  s ^= s >>> 17;
  s ^= s << 5;
  return s >>> 0;
}

// VIN alphabet per ISO 3779 (excludes I, O, Q to avoid confusion with 1/0).
const VIN_CHARS = "ABCDEFGHJKLMNPRSTUVWXYZ0123456789";

function buildVin(car: Car, seed: number): string {
  const brandCode = car.brand.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase().padEnd(3, "X");
  let vin = brandCode;
  let s = seed;
  while (vin.length < 17) {
    s = nextRand(s);
    vin += VIN_CHARS[s % VIN_CHARS.length];
  }
  return vin.slice(0, 17);
}

const ENGINE_BY_FUEL: Record<Car["fuel"], { ccm: [number, number]; hp: [number, number] }> = {
  electric: { ccm: [0, 0], hp: [150, 400] },
  hybrid: { ccm: [1600, 2500], hp: [140, 260] },
  petrol: { ccm: [1200, 3000], hp: [110, 340] },
  diesel: { ccm: [1600, 3000], hp: [120, 286] },
};

/**
 * Derives presentation-only spec fields (engine, gearbox, drivetrain, VIN)
 * that the cars table doesn't always carry. Pure function of car identity.
 */
export function getCarDetails(car: Car): CarDetails {
  const seed = seedFromString(`${car.id}:${car.brand}:${car.model}:${car.trim}`);
  const r1 = nextRand(seed);
  const r2 = nextRand(r1);
  const r3 = nextRand(r2);
  const r4 = nextRand(r3);

  const range = ENGINE_BY_FUEL[car.fuel];
  const ccmSpan = range.ccm[1] - range.ccm[0];
  const hpSpan = range.hp[1] - range.hp[0];
  const engineCcm =
    ccmSpan === 0 ? 0 : range.ccm[0] + Math.round(((r1 % 100) / 100) * (ccmSpan / 100)) * 100;
  const horsePower = range.hp[0] + Math.round(((r2 % 100) / 100) * (hpSpan / 5)) * 5;

  const gearbox: Gearbox =
    car.fuel === "electric" || car.fuel === "hybrid" || car.price > 75000
      ? "automatic"
      : r3 % 4 === 0
        ? "manual"
        : "automatic";

  const drivetrain: Drivetrain =
    car.category === "sport"
      ? r4 % 2 === 0
        ? "awd"
        : "rwd"
      : car.category === "suv" || car.category === "van"
        ? "awd"
        : "fwd";

  return {
    engineCcm,
    horsePower,
    gearbox,
    drivetrain,
    vin: buildVin(car, seed),
  };
}

/** Discount from optional `oldPrice` — only when old price is higher than current. */
export function getCarDiscount(car: Car): {
  oldPrice: number;
  discountPercent: number;
} | null {
  const old = car.oldPrice;
  if (typeof old !== "number" || !Number.isFinite(old) || old <= car.price) {
    return null;
  }
  return {
    oldPrice: old,
    discountPercent: Math.max(1, Math.round((1 - car.price / old) * 100)),
  };
}
