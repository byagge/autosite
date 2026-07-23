"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Car,
  Tag,
  MapPin,
  Layers,
  Building2,
  Star,
  Bell,
  FileText,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { BrandName } from "@/components/providers/SiteBrandProvider";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/cars", label: "Cars", icon: Car },
  { href: "/admin/brands", label: "Brands", icon: Tag },
  { href: "/admin/categories", label: "Categories", icon: Layers },
  { href: "/admin/locations", label: "Locations", icon: MapPin },
  { href: "/admin/cities", label: "Cities", icon: Building2 },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/notifications", label: "Messages", icon: Bell },
  { href: "/admin/content", label: "Site Content", icon: FileText },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

function NavLinks({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      {NAV.map(({ href, label, icon: Icon, exact }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-3 text-[14px] font-semibold transition lg:py-2.5 lg:text-[13px]",
              active
                ? "bg-brand/20 text-brand"
                : "text-white/70 hover:bg-white/5 hover:text-white",
            )}
          >
            <Icon className="h-5 w-5 shrink-0 lg:h-4 lg:w-4" />
            {label}
          </Link>
        );
      })}
    </>
  );
}

function SideFooter({
  onLogout,
  onNavigate,
}: {
  onLogout: () => void;
  onNavigate?: () => void;
}) {
  return (
    <div className="space-y-1 border-t border-white/10 p-3">
      <Link
        href="/"
        target="_blank"
        onClick={onNavigate}
        className="flex items-center gap-3 rounded-xl px-3 py-3 text-[14px] font-semibold text-white/70 transition hover:bg-white/5 hover:text-white lg:py-2.5 lg:text-[13px]"
      >
        <ExternalLink className="h-5 w-5 lg:h-4 lg:w-4" />
        View site
      </Link>
      <button
        type="button"
        onClick={onLogout}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[14px] font-semibold text-white/70 transition hover:bg-white/5 hover:text-white lg:py-2.5 lg:text-[13px]"
      >
        <LogOut className="h-5 w-5 lg:h-4 lg:w-4" />
        Log out
      </button>
    </div>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const logout = async () => {
    setMenuOpen(false);
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const current = NAV.find((n) =>
    n.exact ? pathname === n.href : pathname.startsWith(n.href),
  );

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar — unchanged layout at lg+ */}
      <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col bg-dark text-white lg:flex">
        <div className="border-b border-white/10 px-6 py-6">
          <Link
            href="/admin"
            className="flex items-center gap-2 text-lg font-extrabold"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand">
              <Car className="h-4 w-4 text-white" />
            </span>
            <BrandName />
          </Link>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-white/40">
            Admin Panel
          </p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <NavLinks pathname={pathname} />
        </nav>

        <SideFooter onLogout={logout} />
      </aside>

      {/* Mobile top bar */}
      <div className="fixed inset-x-0 top-0 z-40 border-b border-gray-200/80 bg-white/95 backdrop-blur-md lg:hidden">
        <div
          className="flex items-center justify-between gap-3 px-4 py-3"
          style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
        >
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-dark text-white"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1 text-center">
            <p className="truncate text-[15px] font-extrabold text-gray-900">
              {current?.label ?? "Admin"}
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
              <BrandName className="font-semibold text-gray-500" />
            </p>
          </div>
          <Link
            href="/admin"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white"
            aria-label="Dashboard"
          >
            <Car className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
          <aside
            className="absolute left-0 top-0 flex h-full w-[min(100%,300px)] flex-col bg-dark text-white shadow-2xl"
            style={{ paddingTop: "env(safe-area-inset-top)" }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
              <Link
                href="/admin"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 text-base font-extrabold"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand">
                  <Car className="h-4 w-4 text-white" />
                </span>
                <BrandName />
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="rounded-full p-2 text-white/60 hover:bg-white/10 hover:text-white"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
              <NavLinks
                pathname={pathname}
                onNavigate={() => setMenuOpen(false)}
              />
            </nav>
            <SideFooter
              onLogout={logout}
              onNavigate={() => setMenuOpen(false)}
            />
          </aside>
        </div>
      )}

      <main className="min-w-0 flex-1 px-4 pb-8 pt-[4.75rem] sm:px-6 lg:px-10 lg:py-8">
        {children}
      </main>
    </div>
  );
}
