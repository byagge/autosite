"use client";

import { useTranslations } from "next-intl";
import { Award, HeadphonesIcon, ShieldCheck } from "lucide-react";

export function TrustFeatures() {
  const t = useTranslations("trust");

  const features = [
    { icon: Award, label: t("quality"), desc: t("qualityDesc") },
    { icon: HeadphonesIcon, label: t("service"), desc: t("serviceDesc") },
    { icon: ShieldCheck, label: t("transaction"), desc: t("transactionDesc") },
  ];

  return (
    <section className="border-b border-gray-100 bg-[#f7f8fa] py-12 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-3 sm:gap-10">
          {features.map((f) => (
            <div key={f.label}>
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <f.icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
                </div>
                <h3 className="text-[15px] font-bold text-gray-900">{f.label}</h3>
              </div>
              <p className="text-[13px] leading-relaxed text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
