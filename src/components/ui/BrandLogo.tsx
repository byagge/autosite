"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  brand: string;
  logoUrl?: string;
  className?: string;
};

export function BrandLogo({ brand, logoUrl, className }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (!logoUrl || failed) {
    return (
      <span
        className={cn(
          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[9px] font-bold uppercase text-gray-500",
          className,
        )}
      >
        {brand.charAt(0)}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logoUrl}
      alt=""
      aria-hidden
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn(
        "h-5 w-5 shrink-0 rounded-full object-contain bg-white",
        className,
      )}
    />
  );
}
