"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

export function Process() {
  const t = useTranslations("process");

  const steps = Array.from({ length: 8 }, (_, i) => ({
    num: i + 1,
    title: t(`step${i + 1}.title`),
    description: t(`step${i + 1}.description`),
  }));

  return (
    <section id="process" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-16 text-center text-3xl font-bold text-gray-900 sm:text-4xl">
          {t("title")}
        </h2>

        <div className="relative">
          <div className="absolute left-6 top-0 hidden h-full w-0.5 bg-brand/20 md:block lg:left-1/2 lg:-translate-x-px" />

          <div className="space-y-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`relative flex flex-col gap-4 md:flex-row md:items-center ${
                  i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                <div className="hidden lg:block lg:w-1/2" />
                <div className="absolute left-0 z-10 hidden md:flex h-12 w-12 items-center justify-center rounded-full bg-brand text-lg font-bold text-white shadow-lg shadow-brand/30 lg:left-1/2 lg:-translate-x-1/2">
                  {step.num}
                </div>
                <div
                  className={`md:ml-20 lg:ml-0 lg:w-1/2 ${
                    i % 2 === 0 ? "lg:pr-16" : "lg:pl-16"
                  }`}
                >
                  <div className="rounded-2xl border border-gray-100 bg-gray-50 p-6 transition hover:shadow-lg">
                    <div className="mb-2 flex items-center gap-3 md:hidden">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                        {step.num}
                      </span>
                      <h3 className="font-bold text-gray-900">{step.title}</h3>
                    </div>
                    <h3 className="mb-2 hidden font-bold text-gray-900 md:block">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-500">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
