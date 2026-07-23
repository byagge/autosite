/** Simulated DB table: car brands */

export type Brand = {
  id: string;
  name: string;
  logoUrl: string;
};

export const brands: Brand[] = [
  {
    id: "toyota",
    name: "Toyota",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Toyota.svg/120px-Toyota.svg.png",
  },
  {
    id: "hyundai",
    name: "Hyundai",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Hyundai_Motor_Company_logo.svg/120px-Hyundai_Motor_Company_logo.svg.png",
  },
  {
    id: "volvo",
    name: "Volvo",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Volvo_logo.svg/120px-Volvo_logo.svg.png",
  },
  {
    id: "volkswagen",
    name: "Volkswagen",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Volkswagen_logo_2019.svg/120px-Volkswagen_logo_2019.svg.png",
  },
  {
    id: "ford",
    name: "Ford",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ford_logo_flat.svg/120px-Ford_logo_flat.svg.png",
  },
  {
    id: "lexus",
    name: "Lexus",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Lexus_division_emblem.svg/120px-Lexus_division_emblem.svg.png",
  },
  {
    id: "nissan",
    name: "Nissan",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Nissan_logo.svg/120px-Nissan_logo.svg.png",
  },
  {
    id: "audi",
    name: "Audi",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Audi-Logo_2016.svg/120px-Audi-Logo_2016.svg.png",
  },
  {
    id: "kia",
    name: "Kia",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Kia-logo.svg/120px-Kia-logo.svg.png",
  },
  {
    id: "peugeot",
    name: "Peugeot",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Peugeot_logo.svg/120px-Peugeot_logo.svg.png",
  },
  {
    id: "bmw",
    name: "BMW",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/BMW_logo_%28gray%29.svg/120px-BMW_logo_%28gray%29.svg.png",
  },
  {
    id: "mercedes-benz",
    name: "Mercedes-Benz",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Logo.svg/120px-Mercedes-Logo.svg.png",
  },
];

export function getBrands() {
  return brands;
}

export function getBrandByName(name: string): Brand | undefined {
  return brands.find((b) => b.name === name);
}
