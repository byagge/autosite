import Link from "next/link";
import {
  Car,
  Tag,
  MapPin,
  Layers,
  Building2,
  Star,
  Bell,
  FileText,
  Settings,
  ArrowRight,
} from "lucide-react";

const SECTIONS = [
  {
    title: "Catalog",
    items: [
      {
        href: "/admin/cars",
        label: "Cars",
        icon: Car,
        desc: "Listings, prices & photo gallery",
      },
      { href: "/admin/brands", label: "Brands", icon: Tag, desc: "Brand logos & names" },
      { href: "/admin/categories", label: "Categories", icon: Layers, desc: "Body types" },
      { href: "/admin/locations", label: "Locations", icon: MapPin, desc: "Lot countries" },
    ],
  },
  {
    title: "Site",
    items: [
      { href: "/admin/cities", label: "Cities", icon: Building2, desc: "City & currency picker" },
      { href: "/admin/reviews", label: "Reviews", icon: Star, desc: "Customer reviews" },
      {
        href: "/admin/notifications",
        label: "Messages",
        icon: Bell,
        desc: "Send alerts to visitors",
      },
      {
        href: "/admin/content",
        label: "Site Content",
        icon: FileText,
        desc: "All text & translations",
      },
      { href: "/admin/settings", label: "Settings", icon: Settings, desc: "Phone, email" },
    ],
  },
];

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="mb-2 text-xl font-extrabold text-gray-900 sm:text-2xl">
        Dashboard
      </h1>
      <p className="mb-6 text-sm text-gray-500 sm:mb-8">
        Manage all site data from one place. Changes are saved instantly to the
        database.
      </p>

      <div className="space-y-6 sm:space-y-8">
        {SECTIONS.map((section) => (
          <div key={section.title}>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400 sm:mb-4">
              {section.title}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
              {section.items.map(({ href, label, icon: Icon, desc }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex items-start gap-3 rounded-[18px] border border-gray-100 bg-white p-4 shadow-sm transition hover:border-brand/30 hover:shadow-md active:scale-[0.99] sm:gap-4 sm:rounded-[20px] sm:p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1 text-[15px] font-bold text-gray-900">
                      {label}
                      <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
                    </span>
                    <span className="mt-0.5 block text-sm text-gray-500">
                      {desc}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
