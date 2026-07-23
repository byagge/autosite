"use client";

import { AdminCrudPage } from "@/components/admin/AdminCrudPage";
import type { Review } from "@/data/reviews";
import { Star } from "lucide-react";

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function formatDisplayDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("en", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function AdminReviewsPage() {
  return (
    <AdminCrudPage<Review>
      title="Reviews"
      description="Customer reviews shown on the homepage. Fill in the author, stars, date and the review text."
      collection="reviews"
      columns={[
        { key: "name", label: "Author" },
        {
          key: "rating",
          label: "Rating",
          render: (r) => (
            <span className="inline-flex items-center gap-0.5 text-[#F5B400]">
              {Array.from({ length: r.rating }, (_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
          ),
        },
        {
          key: "date",
          label: "Date",
          render: (r) => formatDisplayDate(r.date),
        },
        {
          key: "text",
          label: "Review",
          render: (r) => (
            <span className="line-clamp-2 max-w-md text-gray-600">{r.text}</span>
          ),
        },
      ]}
      fields={[
        { key: "id", label: "ID (automatic)", type: "text", readonly: true },
        { key: "name", label: "Author name", type: "text" },
        { key: "rating", label: "Rating", type: "stars" },
        { key: "date", label: "Date written", type: "date" },
        { key: "text", label: "Review text", type: "textarea" },
      ]}
      newItem={() => ({
        id: String(Date.now()),
        name: "",
        rating: 5,
        date: todayIso(),
        text: "",
      })}
    />
  );
}
