"use client";

import { useTranslations } from "next-intl";
import { MessageCircle } from "lucide-react";
import { useModal } from "@/components/providers/ModalProvider";

export function FloatingCTA() {
  const t = useTranslations("nav");
  const { openConsultation } = useModal();

  return (
    <button
      onClick={openConsultation}
      aria-label={t("consultation")}
      className="group fixed bottom-6 right-6 z-50 hidden h-14 items-center rounded-full bg-brand text-white shadow-2xl shadow-brand/40 transition-[background-color,box-shadow] duration-300 hover:bg-brand-dark hover:shadow-brand/50 md:flex"
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center">
        <MessageCircle className="h-5 w-5" />
      </span>
      <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 ease-out group-hover:grid-cols-[1fr]">
        <span className="overflow-hidden whitespace-nowrap text-sm font-bold">
          <span className="inline-block pr-0 transition-[padding] duration-300 ease-out group-hover:pr-5">
            {t("consultation")}
          </span>
        </span>
      </span>
    </button>
  );
}
