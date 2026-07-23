import { Manrope } from "next/font/google";
import { SiteBrandProvider } from "@/components/providers/SiteBrandProvider";
import "../globals.css";

const display = Manrope({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
});

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} h-full`}>
      <body className="min-h-full bg-[#f7f8fa] font-sans antialiased">
        <SiteBrandProvider>{children}</SiteBrandProvider>
      </body>
    </html>
  );
}
