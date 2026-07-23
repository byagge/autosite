"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  MapPin,
  Search,
  Bell,
  Menu,
  Car,
  ChevronDown,
  User,
  X,
  Check,
  ArrowRight,
  Phone,
  Sparkles,
  Heart,
} from "lucide-react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Button } from "@/components/ui/Button";
import { FlagIcon } from "@/components/ui/FlagIcon";
import { useModal } from "@/components/providers/ModalProvider";
import { useFavorites } from "@/components/providers/FavoritesProvider";
import { useLocation } from "@/components/providers/LocationProvider";
import { useCars } from "@/components/providers/CarsProvider";
import { useNotifications } from "@/components/providers/NotificationsProvider";
import { BrandName } from "@/components/providers/SiteBrandProvider";
import { formatPrice, cn } from "@/lib/utils";
import { formatRelativeTime } from "@/lib/device";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Locale } from "@/i18n/routing";

type Panel = "location" | "search" | "notifications" | "menu" | null;

export function Header() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const { openConsultation, openFavorites } = useModal();
  const { favorites } = useFavorites();
  const { cities, city, setCityId } = useLocation();
  const { cars } = useCars();
  const { notifications, unreadCount, markRead, markAllRead } =
    useNotifications();
  const [panel, setPanel] = useState<Panel>(null);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const mobileSearchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (panel === "search") {
      const id = requestAnimationFrame(() => searchRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
  }, [panel]);

  useEffect(() => {
    if (panel === "menu") {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [panel]);

  const toggle = (next: Panel) =>
    setPanel((prev) => (prev === next ? null : next));

  const close = () => {
    setPanel(null);
    setQuery("");
  };

  const navLinks = [
    { href: "#catalog", label: t("nav.catalog") },
    { href: "#about", label: t("nav.about") },
    { href: "#process", label: t("nav.process") },
    { href: "#reviews", label: t("nav.reviews") },
    { href: "#contact", label: t("nav.contact") },
  ];

  /** Sections that live in the bottom bar on mobile — still linked in desktop menu. */
  const mobileMenuLinks = [
    { href: "#about", label: t("nav.about") },
    { href: "#process", label: t("nav.process") },
    { href: "#reviews", label: t("nav.reviews") },
  ];

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 1) return [];
    return cars
      .filter((c) =>
        `${c.brand} ${c.model} ${c.trim} ${c.location} ${c.category}`
          .toLowerCase()
          .includes(q),
      )
      .slice(0, 6);
  }, [cars, query]);

  const unread = unreadCount;
  const cityLabel = `${city.name[locale]}, ${city.country[locale]}`;
  const searchOpen = panel === "search";

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
          scrolled || panel
            ? "border-b border-white/8 bg-dark/95 backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        {/* ——— Mobile: logo | language + hamburger ——— */}
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-3 md:hidden">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand">
              <Car className="h-[18px] w-[18px] text-white" strokeWidth={2.4} />
            </div>
            <span className="text-[20px] font-extrabold tracking-tight text-white">
              <BrandName />
            </span>
          </Link>

          <div className="flex items-center gap-0.5">
            <LanguageSwitcher dark />
            <button
              type="button"
              onClick={() => toggle("menu")}
              className={cn(
                "ml-0.5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-gradient-to-r from-[#2a2a2a] to-[#222] text-white shadow-lg shadow-black/20 transition hover:border-brand/40",
                panel === "menu" && "border-brand/50 from-brand/20 to-[#2a2a2a]",
              )}
              aria-label={t("header.menu")}
              aria-expanded={panel === "menu"}
            >
              {panel === "menu" ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* ——— Desktop header ——— */}
        <div className="mx-auto hidden max-w-[1280px] items-center gap-3 px-5 py-[16px] sm:px-8 md:flex">
          <div className="flex min-w-0 flex-1 items-center">
            <div
              className={cn(
                "transition-all duration-300 ease-out",
                searchOpen
                  ? "pointer-events-none w-0 overflow-hidden opacity-0"
                  : "w-auto opacity-100",
              )}
            >
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggle("location")}
                  className="flex max-w-[240px] items-center gap-2 rounded-full bg-[#2a2a2a] px-4 py-2.5 text-[13px] font-medium text-white/85 transition hover:bg-[#333]"
                  aria-expanded={panel === "location"}
                >
                  <MapPin
                    className="h-[15px] w-[15px] shrink-0 text-brand"
                    strokeWidth={2.2}
                  />
                  <FlagIcon
                    countryCode={city.countryCode}
                    width={16}
                    className="h-3 w-4 shrink-0"
                  />
                  <span className="truncate">{cityLabel}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 shrink-0 text-white/40 transition",
                      panel === "location" && "rotate-180",
                    )}
                  />
                </button>

                {panel === "location" && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={close} />
                    <div className="absolute left-0 top-full z-50 mt-3 w-[min(92vw,340px)] overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1a] shadow-2xl">
                      <div className="border-b border-white/8 px-4 py-3">
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/35">
                          {t("header.chooseCity")}
                        </p>
                      </div>
                      <ul className="max-h-[320px] overflow-y-auto py-1.5">
                        {cities.map((c) => {
                          const active = c.id === city.id;
                          return (
                            <li key={c.id}>
                              <button
                                type="button"
                                onClick={() => {
                                  setCityId(c.id);
                                  close();
                                }}
                                className={cn(
                                  "flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-white/5",
                                  active && "bg-brand/10",
                                )}
                              >
                                <FlagIcon
                                  countryCode={c.countryCode}
                                  width={24}
                                  className="h-[18px] w-6 shrink-0"
                                />
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[14px] font-semibold text-white">
                                    {c.name[locale]}
                                  </span>
                                  <span className="block text-[12px] text-white/40">
                                    {c.country[locale]}
                                  </span>
                                </span>
                                {active && (
                                  <Check className="h-4 w-4 text-brand" />
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          <Link
            href="/"
            className={cn(
              "flex shrink-0 items-center gap-2.5 transition-all duration-300",
              searchOpen &&
                "max-md:pointer-events-none max-md:scale-90 max-md:opacity-0",
            )}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand">
              <Car className="h-[18px] w-[18px] text-white" strokeWidth={2.4} />
            </div>
            <span className="text-[22px] font-extrabold tracking-tight text-white">
              <BrandName />
            </span>
          </Link>

          <div className="flex min-w-0 flex-1 items-center justify-end gap-0.5 sm:gap-1">
            <div
              className={cn(
                "relative",
                searchOpen ? "min-w-0 max-w-[380px] flex-1" : "shrink-0",
              )}
            >
              <div
                className={cn(
                  "flex w-full items-center overflow-hidden rounded-full transition-all duration-300 ease-out",
                  searchOpen
                    ? "gap-1 border border-white/15 bg-white/10 pl-4 backdrop-blur-md"
                    : "w-10 border border-transparent bg-transparent",
                )}
              >
                <input
                  ref={searchRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t("header.searchPlaceholder")}
                  tabIndex={searchOpen ? 0 : -1}
                  className={cn(
                    "min-w-0 flex-1 bg-transparent text-[14px] text-white placeholder:text-white/40 outline-none transition-opacity duration-200",
                    searchOpen
                      ? "opacity-100"
                      : "pointer-events-none opacity-0",
                  )}
                />
                <button
                  type="button"
                  onClick={() => toggle("search")}
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white",
                    searchOpen && "text-brand",
                  )}
                  aria-label={
                    searchOpen ? t("header.closeMenu") : t("header.search")
                  }
                  aria-expanded={searchOpen}
                >
                  {searchOpen ? (
                    <X className="h-4 w-4" />
                  ) : (
                    <Search className="h-5 w-5" strokeWidth={2} />
                  )}
                </button>
              </div>

              {searchOpen && query.trim().length > 0 && (
                <div className="absolute right-0 top-full z-50 mt-2 w-[min(88vw,380px)] overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1a] shadow-2xl">
                  {searchResults.length === 0 ? (
                    <p className="px-4 py-6 text-center text-sm text-white/40">
                      {t("header.searchNoResults")}
                    </p>
                  ) : (
                    <ul className="py-1.5">
                      {searchResults.map((car) => (
                        <li key={car.id}>
                          <a
                            href="#catalog"
                            onClick={close}
                            className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-white/5"
                          >
                            <span>
                              <span className="block text-[14px] font-semibold text-white">
                                {car.brand} {car.model}
                              </span>
                              <span className="text-[12px] text-white/40">
                                {car.trim} · {car.year}
                              </span>
                            </span>
                            <span className="text-[13px] font-bold text-brand">
                              {formatPrice(
                                car.price,
                                locale,
                                city.currency,
                                city.rateFromPln,
                              )}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            <div
              className={cn(
                "relative transition-all duration-300",
                searchOpen && "w-0 overflow-hidden opacity-0",
              )}
            >
              <button
                type="button"
                onClick={() => toggle("notifications")}
                className={cn(
                  "relative rounded-full p-2.5 text-white/75 transition hover:bg-white/10 hover:text-white",
                  panel === "notifications" && "bg-white/10 text-white",
                )}
                aria-label={t("header.notifications")}
                aria-expanded={panel === "notifications"}
              >
                <Bell className="h-5 w-5" strokeWidth={2} />
                {unread > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full bg-[#ff3b3b] px-1 text-[9px] font-bold text-white ring-2 ring-dark">
                    {unread}
                  </span>
                )}
              </button>

              {panel === "notifications" && (
                <>
                  <div className="fixed inset-0 z-40" onClick={close} />
                  <div className="absolute right-0 top-full z-50 mt-3 w-[min(92vw,360px)] overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1a] shadow-2xl">
                    <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
                      <p className="text-[13px] font-bold text-white">
                        {t("header.notifications")}
                      </p>
                      {unread > 0 && (
                        <button
                          type="button"
                          onClick={markAllRead}
                          className="text-[11px] font-semibold text-brand hover:underline"
                        >
                          {t("header.markAllRead")}
                        </button>
                      )}
                    </div>
                    {notifications.length === 0 ? (
                      <p className="px-4 py-8 text-center text-sm text-white/40">
                        {t("header.noNotifications")}
                      </p>
                    ) : (
                      <ul className="max-h-[340px] overflow-y-auto py-1">
                        {notifications.map((n) => (
                          <li key={n.id}>
                            <button
                              type="button"
                              onClick={() => markRead(n.id)}
                              className="flex w-full gap-3 px-4 py-3.5 text-left transition hover:bg-white/5"
                            >
                              <span
                                className={cn(
                                  "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                                  !n.read ? "bg-brand" : "bg-white/15",
                                )}
                              />
                              <span className="min-w-0 flex-1">
                                <span className="block text-[13px] font-semibold text-white">
                                  {n.title}
                                </span>
                                <span className="mt-0.5 block text-[12px] leading-snug text-white/45">
                                  {n.body}
                                </span>
                                <span className="mt-1 block text-[11px] text-white/30">
                                  {formatRelativeTime(n.createdAt, locale)}
                                </span>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </>
              )}
            </div>

            <div
              className={cn(
                "transition-all duration-300",
                searchOpen
                  ? "w-0 overflow-hidden opacity-0"
                  : "w-auto opacity-100",
              )}
            >
              <LanguageSwitcher dark />
            </div>

            <button
              type="button"
              onClick={() => toggle("menu")}
              className={cn(
                "ml-1 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-gradient-to-r from-[#2a2a2a] to-[#222] text-white shadow-lg shadow-black/20 transition hover:border-brand/40 hover:from-[#333] hover:to-[#2a2a2a]",
                panel === "menu" && "border-brand/50 from-brand/20 to-[#2a2a2a]",
              )}
              aria-label={t("header.menu")}
              aria-expanded={panel === "menu"}
            >
              {panel === "menu" ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                close();
                openFavorites();
              }}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand/20 text-brand transition hover:bg-brand/30"
              aria-label={t("favorites.modalTitle")}
            >
              <User className="h-4 w-4" />
              {favorites.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[9px] font-bold text-white ring-2 ring-dark">
                  {favorites.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Drawer — mobile gets search/city/notifications; desktop keeps mega menu */}
      <AnimatePresence>
        {panel === "menu" && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-sm"
              onClick={close}
            />
            <motion.aside
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-[420px] flex-col border-l border-white/10 bg-[#121212] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/8 px-6 py-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand">
                    <Car className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-[15px] font-extrabold text-white">
                      <BrandName />
                    </p>
                    <p className="text-[11px] text-white/40">
                      {t("header.menu")}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={close}
                  className="rounded-full p-2 text-white/60 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6">
                {/* Mobile-only: search + city + notifications */}
                <div className="mb-8 space-y-4 md:hidden">
                  <div>
                    <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white/30">
                      {t("header.search")}
                    </p>
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
                      <input
                        ref={mobileSearchRef}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={t("header.searchPlaceholder")}
                        className="w-full rounded-2xl border border-white/10 bg-white/[0.04] py-3 pl-10 pr-4 text-[14px] text-white placeholder:text-white/35 outline-none focus:border-brand/40"
                      />
                    </div>
                    {query.trim().length > 0 && (
                      <div className="mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1a]">
                        {searchResults.length === 0 ? (
                          <p className="px-4 py-5 text-center text-sm text-white/40">
                            {t("header.searchNoResults")}
                          </p>
                        ) : (
                          <ul className="py-1">
                            {searchResults.map((car) => (
                              <li key={car.id}>
                                <a
                                  href="#catalog"
                                  onClick={close}
                                  className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-white/5"
                                >
                                  <span>
                                    <span className="block text-[14px] font-semibold text-white">
                                      {car.brand} {car.model}
                                    </span>
                                    <span className="text-[12px] text-white/40">
                                      {car.trim} · {car.year}
                                    </span>
                                  </span>
                                  <span className="text-[13px] font-bold text-brand">
                                    {formatPrice(
                                      car.price,
                                      locale,
                                      city.currency,
                                      city.rateFromPln,
                                    )}
                                  </span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white/30">
                      {t("header.chooseCity")}
                    </p>
                    <ul className="max-h-[200px] overflow-y-auto rounded-2xl border border-white/10 bg-white/[0.03] py-1">
                      {cities.map((c) => {
                        const active = c.id === city.id;
                        return (
                          <li key={c.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setCityId(c.id);
                              }}
                              className={cn(
                                "flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-white/5",
                                active && "bg-brand/10",
                              )}
                            >
                              <FlagIcon
                                countryCode={c.countryCode}
                                width={22}
                                className="h-4 w-5 shrink-0"
                              />
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-[14px] font-semibold text-white">
                                  {c.name[locale]}
                                </span>
                                <span className="block text-[12px] text-white/40">
                                  {c.country[locale]}
                                </span>
                              </span>
                              {active && (
                                <Check className="h-4 w-4 text-brand" />
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between px-1">
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/30">
                        {t("header.notifications")}
                      </p>
                      {unread > 0 && (
                        <button
                          type="button"
                          onClick={markAllRead}
                          className="text-[11px] font-semibold text-brand"
                        >
                          {t("header.markAllRead")}
                        </button>
                      )}
                    </div>
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
                      {notifications.length === 0 ? (
                        <p className="px-4 py-6 text-center text-sm text-white/40">
                          {t("header.noNotifications")}
                        </p>
                      ) : (
                        <ul className="max-h-[220px] overflow-y-auto py-1">
                          {notifications.map((n) => (
                            <li key={n.id}>
                              <button
                                type="button"
                                onClick={() => markRead(n.id)}
                                className="flex w-full gap-3 px-4 py-3 text-left transition hover:bg-white/5"
                              >
                                <span
                                  className={cn(
                                    "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                                    !n.read ? "bg-brand" : "bg-white/15",
                                  )}
                                />
                                <span className="min-w-0 flex-1">
                                  <span className="block text-[13px] font-semibold text-white">
                                    {n.title}
                                  </span>
                                  <span className="mt-0.5 block text-[12px] text-white/45">
                                    {n.body}
                                  </span>
                                  <span className="mt-1 block text-[11px] text-white/30">
                                    {formatRelativeTime(n.createdAt, locale)}
                                  </span>
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>

                <p className="mb-3 px-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white/30">
                  {t("header.navLabel")}
                </p>
                <nav className="space-y-1.5">
                  {mobileMenuLinks.map((link) => (
                    <a
                      key={`m-${link.href}`}
                      href={link.href}
                      onClick={close}
                      className="group flex items-center gap-4 rounded-2xl border border-transparent bg-white/[0.03] px-4 py-3.5 transition hover:border-brand/30 hover:bg-brand/10 md:hidden"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-brand transition group-hover:bg-brand group-hover:text-white">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                      <span className="block text-[15px] font-bold text-white">
                        {link.label}
                      </span>
                    </a>
                  ))}
                  {navLinks.map((link) => (
                    <a
                      key={`d-${link.href}`}
                      href={link.href}
                      onClick={close}
                      className="group hidden items-center gap-4 rounded-2xl border border-transparent bg-white/[0.03] px-4 py-3.5 transition hover:border-brand/30 hover:bg-brand/10 md:flex"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-brand transition group-hover:bg-brand group-hover:text-white">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                      <span className="block text-[15px] font-bold text-white">
                        {link.label}
                      </span>
                    </a>
                  ))}
                </nav>

                <p className="mb-3 mt-8 px-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white/30">
                  {t("header.quickActions")}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      close();
                      openConsultation();
                    }}
                    className="flex flex-col items-start gap-2 rounded-2xl border border-brand/30 bg-brand/15 p-4 text-left transition hover:bg-brand/25"
                  >
                    <Phone className="h-5 w-5 text-brand" />
                    <span className="text-[13px] font-bold text-white">
                      {t("nav.consultation")}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      close();
                      openFavorites();
                    }}
                    className="flex flex-col items-start gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left transition hover:bg-white/[0.08] md:hidden"
                  >
                    <Heart className="h-5 w-5 text-brand" />
                    <span className="text-[13px] font-bold text-white">
                      {t("nav.saved")}
                      {favorites.length > 0 ? ` (${favorites.length})` : ""}
                    </span>
                  </button>
                  <a
                    href="#catalog"
                    onClick={close}
                    className="hidden flex-col items-start gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:bg-white/[0.08] md:flex"
                  >
                    <Sparkles className="h-5 w-5 text-brand" />
                    <span className="text-[13px] font-bold text-white">
                      {t("nav.catalog")}
                    </span>
                  </a>
                </div>
              </div>

              <div
                className="border-t border-white/8 p-5 md:pb-5"
                style={{
                  paddingBottom:
                    "max(1.25rem, env(safe-area-inset-bottom, 0px))",
                }}
              >
                <Button
                  className="w-full"
                  onClick={() => {
                    close();
                    openConsultation();
                  }}
                >
                  {t("nav.consultation")}
                </Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
