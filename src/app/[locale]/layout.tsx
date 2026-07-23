import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Manrope } from "next/font/google";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/layout/FloatingCTA";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { ModalProvider } from "@/components/providers/ModalProvider";
import { LocationProvider } from "@/components/providers/LocationProvider";
import { CarsProvider } from "@/components/providers/CarsProvider";
import { CatalogFiltersProvider } from "@/components/providers/CatalogFiltersProvider";
import { SiteContentProvider } from "@/components/providers/SiteContentProvider";
import { FavoritesProvider } from "@/components/providers/FavoritesProvider";
import { NotificationsProvider } from "@/components/providers/NotificationsProvider";
import { SiteBrandProvider } from "@/components/providers/SiteBrandProvider";
import "../globals.css";

const display = Manrope({
  variable: "--font-display",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${display.variable} h-full`}>
      <body className="min-h-full font-sans antialiased">
        <NextIntlClientProvider messages={messages}>
          <SiteBrandProvider>
            <LocationProvider>
              <CarsProvider>
                <CatalogFiltersProvider>
                  <SiteContentProvider>
                    <NotificationsProvider>
                      <FavoritesProvider>
                        <ModalProvider>
                          <Header />
                          <main>{children}</main>
                          <div className="pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] md:pb-0">
                            <Footer />
                          </div>
                          <FloatingCTA />
                          <MobileBottomNav />
                        </ModalProvider>
                      </FavoritesProvider>
                    </NotificationsProvider>
                  </SiteContentProvider>
                </CatalogFiltersProvider>
              </CarsProvider>
            </LocationProvider>
          </SiteBrandProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
