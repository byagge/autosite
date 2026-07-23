"use client";

import { useTranslations } from "next-intl";
import { MapPin, Phone, Mail, Clock, Building2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useModal } from "@/components/providers/ModalProvider";
import { useSiteContent } from "@/components/providers/SiteContentProvider";

export function Contact() {
  const t = useTranslations("contact");
  const tNav = useTranslations("nav");
  const { openConsultation } = useModal();
  const { settings } = useSiteContent();

  const hours = [
    t("monday"),
    t("tuesday"),
    t("wednesday"),
    t("thursday"),
    t("friday"),
    t("saturday"),
    t("sunday"),
  ];

  return (
    <section id="contact" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 sm:text-4xl">
          {t("title")}
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <ContactCard icon={Building2} title={t("companyData")}>
            <p className="font-semibold text-gray-900">{t("companyName")}</p>
            <p>{t("nip")}</p>
            <p>{t("regon")}</p>
            <p>{t("krs")}</p>
          </ContactCard>

          <ContactCard icon={MapPin} title={t("headOffice")}>
            <p>{t("headOfficeAddress")}</p>
            <p className="mt-4 font-semibold text-gray-900">{t("office")}</p>
            <p>{t("officeAddress")}</p>
          </ContactCard>

          <ContactCard icon={Phone} title={t("phone")}>
            {settings.phones.map((phone) => (
              <a
                key={phone.raw}
                href={`tel:${phone.raw}`}
                className="block hover:text-brand"
              >
                {phone.display}
              </a>
            ))}
            <p className="mt-4 flex items-center gap-2 font-semibold text-gray-900">
              <Mail className="h-4 w-4" />
              {t("email")}
            </p>
            <a
              href={`mailto:${settings.email}`}
              className="hover:text-brand"
            >
              {settings.email}
            </a>
          </ContactCard>
        </div>

        <div className="mt-8 rounded-2xl border border-gray-100 bg-gray-50 p-8">
          <div className="flex items-start gap-4">
            <Clock className="mt-1 h-5 w-5 shrink-0 text-brand" />
            <div>
              <h3 className="mb-3 font-bold text-gray-900">{t("hours")}</h3>
              <div className="grid gap-1 sm:grid-cols-2">
                {hours.map((h) => (
                  <p key={h} className="text-sm text-gray-600">
                    {h}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" onClick={openConsultation}>
            {tNav("consultation")}
          </Button>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mb-4 text-lg font-bold text-gray-900">{title}</h3>
      <div className="space-y-1 text-sm text-gray-600">{children}</div>
    </div>
  );
}
