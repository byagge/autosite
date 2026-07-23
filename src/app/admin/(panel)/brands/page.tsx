"use client";

import { AdminCrudPage } from "@/components/admin/AdminCrudPage";
import type { Brand } from "@/data/brands";

export default function AdminBrandsPage() {
  return (
    <AdminCrudPage<Brand>
      title="Brands"
      description="Car brands and logo URLs shown in catalog filters."
      collection="brands"
      columns={[
        { key: "id", label: "ID" },
        { key: "name", label: "Name" },
        {
          key: "logoUrl",
          label: "Logo",
          render: (b) =>
            b.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={b.logoUrl} alt="" className="h-6 w-6 object-contain" />
            ) : (
              "—"
            ),
        },
      ]}
      fields={[
        { key: "id", label: "ID (slug)", type: "text" },
        { key: "name", label: "Name", type: "text" },
        { key: "logoUrl", label: "Logo URL", type: "textarea" },
      ]}
      newItem={() => ({ id: "", name: "", logoUrl: "" })}
    />
  );
}
