"use client";

import { AdminCrudPage } from "@/components/admin/AdminCrudPage";
import type { City } from "@/data/cities";

export default function AdminCitiesPage() {
  return (
    <AdminCrudPage<City>
      title="Cities"
      description="City picker with currency rates for price conversion."
      collection="cities"
      columns={[
        { key: "id", label: "ID" },
        {
          key: "name",
          label: "Name (PL)",
          render: (c) => c.name.pl,
        },
        { key: "currency", label: "Currency" },
        { key: "rateFromPln", label: "Rate from PLN" },
      ]}
      fields={[
        { key: "id", label: "ID", type: "text" },
        { key: "slug", label: "Slug", type: "text" },
        { key: "name", label: "Names (all locales)", type: "json" },
        { key: "country", label: "Countries (all locales)", type: "json" },
        {
          key: "currency",
          label: "Currency",
          type: "select",
          options: [
            { value: "PLN", label: "PLN" },
            { value: "CZK", label: "CZK" },
            { value: "EUR", label: "EUR" },
            { value: "USD", label: "USD" },
          ],
        },
        { key: "rateFromPln", label: "Rate from PLN", type: "number" },
        { key: "countryCode", label: "Flag country code", type: "text" },
      ]}
      newItem={() => ({
        id: "",
        slug: "",
        name: { pl: "", cs: "", de: "", sk: "", en: "" },
        country: { pl: "", cs: "", de: "", sk: "", en: "" },
        currency: "PLN",
        rateFromPln: 1,
        countryCode: "pl",
      })}
    />
  );
}
