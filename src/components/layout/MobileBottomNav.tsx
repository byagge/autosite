"use client";

import { useTranslations } from "next-intl";
import { Grid2x2, Heart, Phone } from "lucide-react";
import { useModal } from "@/components/providers/ModalProvider";
import { useFavorites } from "@/components/providers/FavoritesProvider";
import { cn } from "@/lib/utils";

type Tab = "catalog" | "saved" | "contact";

export function MobileBottomNav() {
  const t = useTranslations("nav");
  const { openFavorites } = useModal();
  const { favorites } = useFavorites();

  const go = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.hash = href;
    }
  };

  const items: {
    id: Tab;
    label: string;
    icon: typeof Grid2x2;
    onClick: () => void;
    badge?: number;
  }[] = [
    {
      id: "catalog",
      label: t("catalog"),
      icon: Grid2x2,
      onClick: () => go("#catalog"),
    },
    {
      id: "saved",
      label: t("saved"),
      icon: Heart,
      onClick: () => openFavorites(),
      badge: favorites.length,
    },
    {
      id: "contact",
      label: t("contact"),
      icon: Phone,
      onClick: () => go("#contact"),
    },
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-dark/95 backdrop-blur-xl md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      aria-label="Bottom navigation"
    >
      <ul className="mx-auto flex max-w-lg items-stretch justify-around px-2 pt-1.5 pb-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.id} className="flex-1">
              <button
                type="button"
                onClick={item.onClick}
                className={cn(
                  "relative flex w-full flex-col items-center gap-1 rounded-2xl px-2 py-2 text-white/55 transition active:bg-white/5 active:text-white",
                )}
              >
                <span className="relative">
                  <Icon
                    className={cn(
                      "h-[22px] w-[22px]",
                      item.id === "saved" && favorites.length > 0 && "text-brand",
                    )}
                    strokeWidth={2}
                  />
                  {item.badge != null && item.badge > 0 && (
                    <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[9px] font-bold text-white">
                      {item.badge > 99 ? "99+" : item.badge}
                    </span>
                  )}
                </span>
                <span className="text-[10px] font-semibold tracking-wide">
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
