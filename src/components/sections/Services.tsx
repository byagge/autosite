"use client";

import { useTranslations } from "next-intl";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useModal } from "@/components/providers/ModalProvider";
import { cn } from "@/lib/utils";

export function Services() {
  const t = useTranslations("services");
  const { openConsultation } = useModal();

  const services = [
    {
      title: t("import.title"),
      badge: t("import.badge"),
      description: t("import.description"),
      badgeTone: "gray" as const,
    },
    {
      title: t("buy.title"),
      badge: t("buy.badge"),
      description: t("buy.description"),
      badgeTone: "gray" as const,
    },
    {
      title: t("sell.title"),
      badge: t("sell.badge"),
      description: t("sell.description"),
      badgeTone: "blue" as const,
    },
  ];

  const stats = [
    { value: t("statUsersValue"), label: t("statUsersLabel") },
    { value: t("statReviewsValue"), label: t("statReviewsLabel") },
    { value: t("statCarsValue"), label: t("statCarsLabel") },
  ];

  return (
    <section className="relative bg-[#f7f8fa]">
      <div className="bg-brand pb-[7.5rem] pt-16 lg:pb-36 lg:pt-[4.5rem]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_minmax(340px,420px)] lg:gap-14 xl:gap-20">
            {/* Left: title + description */}
            <div className="max-w-xl pt-1 lg:pt-3">
              <h2 className="mb-5 text-[32px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[44px]">
                {t("title")}
              </h2>
              <p className="max-w-md text-[15px] leading-relaxed text-white/70">
                {t("subtitle")}
              </p>
            </div>

            {/* Right: single white service card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-[24px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.18)]"
            >
              {services.map((service) => (
                <button
                  key={service.title}
                  type="button"
                  onClick={openConsultation}
                  className="group flex w-full items-start gap-3 border-b border-gray-100 px-6 py-5 text-left last:border-b-0 transition hover:bg-gray-50/80"
                >
                  <div className="min-w-0 flex-1">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <h3 className="text-[16px] font-extrabold text-gray-900">
                        {service.title}
                      </h3>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                          service.badgeTone === "blue"
                            ? "bg-brand text-white"
                            : "bg-gray-100 text-gray-500",
                        )}
                      >
                        {service.badge}
                      </span>
                    </div>
                    <p className="text-[13px] leading-relaxed text-gray-400">
                      {service.description}
                    </p>
                  </div>
                  <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-gray-300 transition group-hover:translate-x-0.5 group-hover:text-brand" />
                </button>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats cards overlapping blue → white */}
      <div className="relative z-10 mx-auto -mt-[4.5rem] max-w-[1280px] px-5 sm:px-8 lg:-mt-20">
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-[20px] bg-white px-6 py-7 text-center shadow-[0_14px_40px_rgba(15,23,42,0.1)] sm:text-left"
            >
              <p className="mb-1.5 text-[34px] font-extrabold tracking-tight text-gray-900 lg:text-[40px]">
                {stat.value}
              </p>
              <p className="text-[13px] font-medium text-gray-400">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
