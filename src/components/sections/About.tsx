"use client";

import { useTranslations } from "next-intl";
import { Settings, FileSearch, PiggyBank, Shield } from "lucide-react";
import { motion } from "framer-motion";

export function About() {
  const t = useTranslations("about");
  const tDep = useTranslations("deposit");

  const benefits = [
    { icon: Settings, title: t("benefit1.title"), desc: t("benefit1.description") },
    { icon: FileSearch, title: t("benefit2.title"), desc: t("benefit2.description") },
    { icon: PiggyBank, title: t("benefit3.title"), desc: t("benefit3.description") },
  ];

  const depositSteps = [
    tDep("step1"),
    tDep("step2"),
    tDep("step3"),
    tDep("step4"),
  ];

  return (
    <section id="about" className="bg-brand py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-white/75">
            {t("description")}
          </p>
        </div>

        <div className="mb-20 grid gap-8 md:grid-cols-3">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl bg-white p-8 text-center shadow-sm"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <b.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-lg font-bold text-gray-900">{b.title}</h3>
              <p className="text-sm leading-relaxed text-gray-500">{b.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="rounded-3xl bg-dark p-8 sm:p-12">
          <div className="mb-8 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/20 text-brand">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <h3 className="mb-2 text-2xl font-bold text-white">
                {tDep("title")}
              </h3>
              <p className="text-white/60">{tDep("description")}</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {depositSteps.map((step, i) => (
              <div
                key={i}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-5 py-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-sm text-white/80">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
