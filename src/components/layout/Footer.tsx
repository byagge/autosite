"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Car, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandName, useSiteBrand } from "@/components/providers/SiteBrandProvider";

function SocialIcon({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/50 transition hover:border-brand hover:text-brand"
    >
      {children}
    </a>
  );
}

function NewsletterForm() {
  const t = useTranslations("footer");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  if (submitted) {
    return <p className="text-sm font-medium text-green-400">✓ OK</p>;
  }

  return (
    <form
      onSubmit={handleNewsletter}
      className="flex w-full max-w-md overflow-hidden rounded-full border border-white/15 bg-white/5 p-1.5"
    >
      <input
        type="email"
        name="newsletter-email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t("emailPlaceholder")}
        className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-white/35 outline-none"
        autoComplete="off"
        data-lpignore="true"
        data-1p-ignore
        data-form-type="other"
        required
      />
      <button
        type="submit"
        className="inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-[13px] font-bold text-white transition hover:bg-brand-dark"
      >
        {t("send")}
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </form>
  );
}

export function Footer() {
  const t = useTranslations("footer");
  const { siteName } = useSiteBrand();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <footer className="bg-dark text-white">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:py-16">
        <div className="mb-14 flex flex-col gap-6 border-b border-white/10 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h4 className="mb-2 text-[13px] font-extrabold uppercase tracking-[0.16em] text-white">
              {t("newsletter")}
            </h4>
            <p className="max-w-sm text-sm text-white/40">{siteName}</p>
          </div>
          {mounted ? (
            <NewsletterForm />
          ) : (
            <div className="h-[52px] w-full max-w-md rounded-full border border-white/15 bg-white/5" />
          )}
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr_auto]">
          <div>
            <Link href="/" className="mb-5 flex items-center gap-2.5">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-brand">
                <Car className="h-4 w-4 text-white" />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-dark bg-white" />
              </div>
              <span className="text-[20px] font-extrabold">
                <BrandName />
              </span>
            </Link>
            <p className="text-[13px] leading-relaxed text-white/40">
              {t("rights")}
            </p>
          </div>

          <FooterCol
            title={t("showroom")}
            links={[
              { href: "#catalog", label: t("catalogLink") },
              { href: "#catalog", label: t("featured") },
              { href: "#catalog", label: t("newArrivals") },
            ]}
          />
          <FooterCol
            title={t("aboutTitle")}
            links={[
              { href: "#about", label: t("aboutUs") },
              { href: "#process", label: t("process") },
              { href: "#reviews", label: t("reviews") },
            ]}
          />
          <FooterCol
            title={t("helpTitle")}
            links={[
              { href: "#contact", label: t("faq") },
              { href: "#contact", label: t("support") },
              { href: "#", label: t("privacy") },
            ]}
          />

          <div className="flex flex-row gap-2 lg:flex-col">
            <SocialIcon>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 3.2-1.6 4.8-4.9 4.9-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9C2.4 3.9 4 2.4 7.1 2.3 8.4 2.2 8.8 2.2 12 2.2m0-2.2C8.7 0 8.3 0 7 0 2.7.2.2 2.7 0 7 0 8.3 0 8.7 0 12s0 3.7.1 5c.2 4.3 2.7 6.8 7 7 1.3.1 1.7.1 5 .1s3.7 0 5-.1c4.3-.2 6.8-2.7 7-7 .1-1.3.1-1.7.1-5s0-3.7-.1-5c-.2-4.3-2.7-6.8-7-7C15.7 0 15.3 0 12 0z" />
                <path d="M12 5.8A6.2 6.2 0 105.8 12 6.2 6.2 0 0012 5.8m0 10.2A4 4 0 1116 12a4 4 0 01-4 4zm6.4-10.8a1.4 1.4 0 11-1.4-1.4 1.4 1.4 0 011.4 1.4z" />
              </svg>
            </SocialIcon>
            <SocialIcon>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.3A1.8 1.8 0 116.5 4.8a1.8 1.8 0 010 3.5zM19 19h-3v-4.7c0-1.1 0-2.6-1.6-2.6s-1.8 1.2-1.8 2.5V19h-3v-9h2.9v1.2h.1c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.7 2 3.7 4.7z" />
              </svg>
            </SocialIcon>
            <SocialIcon>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M22 5.8a8.2 8.2 0 01-2.4.7 4.1 4.1 0 001.8-2.3 8.2 8.2 0 01-2.6 1 4.1 4.1 0 00-7 3.7A11.6 11.6 0 013.2 4.9a4.1 4.1 0 001.3 5.5 4 4 0 01-1.9-.5v.1a4.1 4.1 0 003.3 4 4.1 4.1 0 01-1.9.1 4.1 4.1 0 003.8 2.9A8.2 8.2 0 012 18.4a11.6 11.6 0 006.3 1.8c7.5 0 11.7-6.2 11.7-11.7v-.5A8.3 8.3 0 0022 5.8z" />
              </svg>
            </SocialIcon>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="mb-4 text-[12px] font-extrabold uppercase tracking-[0.14em] text-white/35">
        {title}
      </h4>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-[14px] text-white/65 transition hover:text-white"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
