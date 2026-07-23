import type { Metadata } from "next";
import { readSettings } from "@/lib/db";
import { DEFAULT_SETTINGS } from "@/lib/db/constants";

export async function generateMetadata(): Promise<Metadata> {
  let siteName = DEFAULT_SETTINGS.siteName;
  try {
    const settings = await readSettings();
    if (settings.siteName?.trim()) siteName = settings.siteName.trim();
  } catch {
    /* default */
  }

  return {
    title: siteName,
    description: "Car import from Europe",
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/icon", type: "image/png", sizes: "32x32" },
      ],
      apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
