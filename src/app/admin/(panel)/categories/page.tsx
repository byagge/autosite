"use client";

import { AdminCrudPage } from "@/components/admin/AdminCrudPage";
import type { Category } from "@/data/categories";

export default function AdminCategoriesPage() {
  return (
    <AdminCrudPage<Category>
      title="Categories"
      description="Body type filters in the catalog."
      collection="categories"
      columns={[
        { key: "id", label: "ID" },
        { key: "sortOrder", label: "Sort order" },
      ]}
      fields={[
        { key: "id", label: "ID", type: "text" },
        { key: "sortOrder", label: "Sort order", type: "number" },
      ]}
      newItem={() => ({ id: "suv", sortOrder: 1 })}
    />
  );
}
