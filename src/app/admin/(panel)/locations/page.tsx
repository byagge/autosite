"use client";

import { AdminCrudPage } from "@/components/admin/AdminCrudPage";
import type { Location } from "@/data/locations";

export default function AdminLocationsPage() {
  return (
    <AdminCrudPage<Location>
      title="Locations"
      description="Countries where car lots are located."
      collection="locations"
      columns={[
        { key: "id", label: "ID" },
        { key: "name", label: "Name" },
        { key: "countryCode", label: "Country code" },
      ]}
      fields={[
        { key: "id", label: "ID (slug)", type: "text" },
        { key: "name", label: "Name", type: "text" },
        { key: "countryCode", label: "ISO country code", type: "text" },
      ]}
      newItem={() => ({ id: "", name: "", countryCode: "de" })}
    />
  );
}
