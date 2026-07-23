/** Simulated DB table: cars (lots) available in the catalog */

export type CarCategory =
  | "suv"
  | "sedan"
  | "hatchback"
  | "sport"
  | "mpv"
  | "van"
  | "wagon";

export type Car = {
  id: string;
  brand: string;
  model: string;
  trim: string;
  price: number;
  /** Previous/market price in PLN — when set and higher than `price`, shown as a discount */
  oldPrice?: number;
  category: CarCategory;
  year: number;
  fuel: "petrol" | "diesel" | "hybrid" | "electric";
  mileage: number;
  location: string;
  /** Real photo of the car (or a closely matching model) — primary cover */
  image: string;
  /** Extra gallery photos (order preserved; primary is `image`) */
  gallery?: string[];
  featured?: boolean;
  isNew?: boolean;
  /** Whether this car is also offered as a short-term rental */
  forRent?: boolean;
  /** Daily rental rate, in PLN — only present when `forRent` is true */
  rentPricePerDay?: number;
};

export const cars: Car[] = [
  {
    id: "1",
    brand: "Toyota",
    model: "RAV-4",
    trim: "Selection",
    price: 96800,
    category: "suv",
    year: 2022,
    fuel: "hybrid",
    mileage: 42000,
    location: "Germany",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Toyota_RAV4_XA30_Shishi_01_2022-09-13.jpg/1280px-Toyota_RAV4_XA30_Shishi_01_2022-09-13.jpg",
    featured: true,
    forRent: true,
    rentPricePerDay: 390,
  },
  {
    id: "2",
    brand: "Hyundai",
    model: "Tucson",
    trim: "Prime",
    price: 86500,
    category: "suv",
    year: 2023,
    fuel: "petrol",
    mileage: 28000,
    location: "Netherlands",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Hyundai_Tucson_%28NX4%29_PHEV_IMG_4375.jpg/1280px-Hyundai_Tucson_%28NX4%29_PHEV_IMG_4375.jpg",
    featured: true,
    forRent: true,
    rentPricePerDay: 350,
  },
  {
    id: "3",
    brand: "Hyundai",
    model: "Tucson",
    trim: "Smart",
    price: 85000,
    category: "suv",
    year: 2022,
    fuel: "diesel",
    mileage: 51000,
    location: "Belgium",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Hyundai_Tucson_%28NX4%2C_SWB%29_PHEV_1X7A1858.jpg/1280px-Hyundai_Tucson_%28NX4%2C_SWB%29_PHEV_1X7A1858.jpg",
  },
  {
    id: "4",
    brand: "Volvo",
    model: "XC40",
    trim: "T4 Plus Dark",
    price: 81700,
    category: "suv",
    year: 2021,
    fuel: "petrol",
    mileage: 63000,
    location: "Germany",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Volvo_XC40_Recharge_Facelift_IMG_8127.jpg/1280px-Volvo_XC40_Recharge_Facelift_IMG_8127.jpg",
    forRent: true,
    rentPricePerDay: 330,
  },
  {
    id: "5",
    brand: "Volvo",
    model: "XC60",
    trim: "T8 Black Edition Plus",
    price: 122400,
    category: "suv",
    year: 2023,
    fuel: "hybrid",
    mileage: 19000,
    location: "Sweden",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Volvo_XC60_%28SPA%29_FL_1X7A6406.jpg/1280px-Volvo_XC60_%28SPA%29_FL_1X7A6406.jpg",
    featured: true,
    isNew: true,
    forRent: true,
    rentPricePerDay: 490,
  },
  {
    id: "6",
    brand: "Toyota",
    model: "Yaris Cross",
    trim: "GR Sport",
    price: 69000,
    category: "suv",
    year: 2022,
    fuel: "hybrid",
    mileage: 35000,
    location: "France",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Toyota_Yaris_Cross_Hybrid_%28XP210%29_1X7A1846.jpg/1280px-Toyota_Yaris_Cross_Hybrid_%28XP210%29_1X7A1846.jpg",
    forRent: true,
    rentPricePerDay: 280,
  },
  {
    id: "7",
    brand: "Volkswagen",
    model: "T-Roc",
    trim: "R-Line",
    price: 77550,
    category: "suv",
    year: 2022,
    fuel: "petrol",
    mileage: 44000,
    location: "Germany",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Volkswagen_T-Roc_%282021%29_1X7A0330.jpg/1280px-Volkswagen_T-Roc_%282021%29_1X7A0330.jpg",
  },
  {
    id: "8",
    brand: "Volkswagen",
    model: "Tiguan",
    trim: "Life Business",
    price: 80300,
    category: "suv",
    year: 2021,
    fuel: "diesel",
    mileage: 72000,
    location: "Austria",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Volkswagen_Tiguan_III_IMG_8388.jpg/1280px-Volkswagen_Tiguan_III_IMG_8388.jpg",
    forRent: true,
    rentPricePerDay: 320,
  },
  {
    id: "9",
    brand: "Ford",
    model: "Focus",
    trim: "EcoBoost Titanium",
    price: 63800,
    category: "hatchback",
    year: 2021,
    fuel: "petrol",
    mileage: 58000,
    location: "Germany",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Grey_2017_Ford_Focus_RS.jpg/1280px-Grey_2017_Ford_Focus_RS.jpg",
    forRent: true,
    rentPricePerDay: 260,
  },
  {
    id: "10",
    brand: "Lexus",
    model: "NX 300h",
    trim: "Executive",
    price: 97500,
    category: "suv",
    year: 2022,
    fuel: "hybrid",
    mileage: 31000,
    location: "Belgium",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/LEXUS_NX_300h_China.jpg/1280px-LEXUS_NX_300h_China.jpg",
  },
  {
    id: "11",
    brand: "Nissan",
    model: "Qashqai",
    trim: "N-Connecta",
    price: 86400,
    category: "suv",
    year: 2022,
    fuel: "petrol",
    mileage: 47000,
    location: "Spain",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Nissan_Qashqai_e-Power_Automesse_Ludwigsburg_2022_1X7A5924.jpg/1280px-Nissan_Qashqai_e-Power_Automesse_Ludwigsburg_2022_1X7A5924.jpg",
    forRent: true,
    rentPricePerDay: 350,
  },
  {
    id: "12",
    brand: "Audi",
    model: "Q3 Sportback",
    trim: "S line",
    price: 81100,
    category: "suv",
    year: 2022,
    fuel: "petrol",
    mileage: 39000,
    location: "Germany",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Audi_Q3_Sportback_IMG_3505.jpg/1280px-Audi_Q3_Sportback_IMG_3505.jpg",
  },
  {
    id: "13",
    brand: "Toyota",
    model: "Corolla",
    trim: "Touring Sport",
    price: 65900,
    category: "wagon",
    year: 2021,
    fuel: "hybrid",
    mileage: 55000,
    location: "Netherlands",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Suzuki_Swace_1X7A0433.jpg/1280px-Suzuki_Swace_1X7A0433.jpg",
    forRent: true,
    rentPricePerDay: 270,
  },
  {
    id: "14",
    brand: "Volvo",
    model: "XC90",
    trim: "B5",
    price: 134000,
    category: "suv",
    year: 2023,
    fuel: "hybrid",
    mileage: 22000,
    location: "Norway",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/2025_Volvo_XC90_II_DSC_7420.jpg/1280px-2025_Volvo_XC90_II_DSC_7420.jpg",
    isNew: true,
  },
  {
    id: "15",
    brand: "Audi",
    model: "Q5",
    trim: "S-line",
    price: 99800,
    category: "suv",
    year: 2022,
    fuel: "diesel",
    mileage: 48000,
    location: "Germany",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Audi_Q5_BW_1.jpg/1280px-Audi_Q5_BW_1.jpg",
    forRent: true,
    rentPricePerDay: 400,
  },
  {
    id: "16",
    brand: "Kia",
    model: "Sportage",
    trim: "GT-Line",
    price: 87800,
    category: "suv",
    year: 2023,
    fuel: "petrol",
    mileage: 15000,
    location: "Czech Republic",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/2023_Kia_Sportage_%28NQ5%29_in_White%2C_front_left.jpg/1280px-2023_Kia_Sportage_%28NQ5%29_in_White%2C_front_left.jpg",
    isNew: true,
  },
  {
    id: "17",
    brand: "Peugeot",
    model: "5008",
    trim: "Allure",
    price: 66900,
    category: "mpv",
    year: 2021,
    fuel: "diesel",
    mileage: 67000,
    location: "France",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Peugeot_5008_C_Automesse_Ludwigsburg_2024_IMG_1452.jpg/1280px-Peugeot_5008_C_Automesse_Ludwigsburg_2024_IMG_1452.jpg",
    forRent: true,
    rentPricePerDay: 270,
  },
  {
    id: "18",
    brand: "BMW",
    model: "i4",
    trim: "M Sport",
    price: 266500,
    category: "sport",
    year: 2024,
    fuel: "electric",
    mileage: 5000,
    location: "Germany",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/BMW_i4_IAA_2021_1X7A0307.jpg/1280px-BMW_i4_IAA_2021_1X7A0307.jpg",
    featured: true,
    isNew: true,
  },
  {
    id: "19",
    brand: "Toyota",
    model: "GR Supra",
    trim: "3.0",
    price: 189000,
    category: "sport",
    year: 2023,
    fuel: "petrol",
    mileage: 12000,
    location: "Germany",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/D%C3%BClmen%2C_Auto_Bertels%2C_Toyota_GR_Supra_--_2021_--_9552-4.jpg/1280px-D%C3%BClmen%2C_Auto_Bertels%2C_Toyota_GR_Supra_--_2021_--_9552-4.jpg",
    isNew: true,
    forRent: true,
    rentPricePerDay: 750,
  },
  {
    id: "20",
    brand: "Mercedes-Benz",
    model: "E-Class",
    trim: "AMG Line",
    price: 145000,
    category: "sedan",
    year: 2022,
    fuel: "diesel",
    mileage: 38000,
    location: "Germany",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/MERCEDES-BENZ_E-CLASS_%28W213%29_China.jpg/1280px-MERCEDES-BENZ_E-CLASS_%28W213%29_China.jpg",
    forRent: true,
    rentPricePerDay: 580,
  },
];

export function getCars() {
  return cars;
}
