"use client";

import { AdminCrudPage } from "@/components/admin/AdminCrudPage";
import type { Car } from "@/data/cars";

const FUEL = ["petrol", "diesel", "hybrid", "electric"].map((v) => ({
  value: v,
  label: v,
}));

const CATEGORIES = [
  "suv",
  "sedan",
  "hatchback",
  "sport",
  "mpv",
  "van",
  "wagon",
].map((v) => ({ value: v, label: v }));

export default function AdminCarsPage() {
  return (
    <AdminCrudPage<Car>
      title="Cars"
      description="Manage listings, prices and photo galleries."
      collection="cars"
      columns={[
        {
          key: "image",
          label: "Photo",
          render: (c) =>
            c.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={c.image}
                alt=""
                className="h-12 w-16 rounded-lg object-cover"
              />
            ) : (
              "—"
            ),
        },
        {
          key: "brand",
          label: "Car",
          render: (c) => `${c.brand} ${c.model}`,
        },
        { key: "price", label: "Price (PLN)" },
        {
          key: "oldPrice",
          label: "Old price",
          render: (c) => (c.oldPrice ? String(c.oldPrice) : "—"),
        },
        {
          key: "gallery",
          label: "Photos",
          render: (c) => String(1 + (c.gallery?.length ?? 0)),
        },
        { key: "location", label: "Location" },
      ]}
      fields={[
        { key: "id", label: "ID", type: "text", readonly: true },
        { key: "brand", label: "Brand", type: "text" },
        { key: "model", label: "Model", type: "text" },
        { key: "trim", label: "Trim", type: "text" },
        { key: "photos", label: "Photos", type: "photos" },
        { key: "price", label: "Price (PLN)", type: "number" },
        {
          key: "oldPrice",
          label: "Old price (PLN, optional — shows as discount)",
          type: "number",
          optional: true,
        },
        {
          key: "category",
          label: "Category",
          type: "select",
          options: CATEGORIES,
        },
        { key: "year", label: "Year", type: "number" },
        { key: "fuel", label: "Fuel", type: "select", options: FUEL },
        { key: "mileage", label: "Mileage (km)", type: "number" },
        { key: "location", label: "Location", type: "text" },
        { key: "featured", label: "Featured on hero", type: "boolean" },
        { key: "isNew", label: "New badge", type: "boolean" },
        { key: "forRent", label: "Available for rent", type: "boolean" },
        {
          key: "rentPricePerDay",
          label: "Rent price/day (PLN)",
          type: "number",
          optional: true,
          visibleWhen: (item) => Boolean(item.forRent),
        },
      ]}
      newItem={() => ({
        id: String(Date.now()),
        brand: "",
        model: "",
        trim: "",
        price: 0,
        category: "suv",
        year: 2024,
        fuel: "petrol",
        mileage: 0,
        location: "Germany",
        image: "",
        gallery: [],
        forRent: false,
      })}
    />
  );
}
