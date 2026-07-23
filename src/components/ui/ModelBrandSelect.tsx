"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";
import type { Brand } from "@/data/brands";

export type ModelFilterValue = {
  brand: string | null;
  model: string | null;
};

type ModelEntry = {
  brand: string;
  model: string;
};

type ModelBrandSelectProps = {
  label: string;
  value: ModelFilterValue;
  onChange: (value: ModelFilterValue) => void;
  models: ModelEntry[];
  brandByName: Map<string, Brand>;
  className?: string;
};

export function ModelBrandSelect({
  label,
  value,
  onChange,
  models,
  brandByName,
  className,
}: ModelBrandSelectProps) {
  const t = useTranslations("catalog");
  const [open, setOpen] = useState(false);
  const [drillBrand, setDrillBrand] = useState<string | null>(null);

  const brands = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const m of models) {
      if (seen.has(m.brand)) continue;
      seen.add(m.brand);
      list.push(m.brand);
    }
    return list.sort((a, b) => a.localeCompare(b));
  }, [models]);

  const brandModels = useMemo(() => {
    if (!drillBrand) return [];
    const seen = new Set<string>();
    return models
      .filter((m) => m.brand === drillBrand)
      .reduce<{ model: string }[]>((acc, m) => {
        if (seen.has(m.model)) return acc;
        seen.add(m.model);
        acc.push({ model: m.model });
        return acc;
      }, [])
      .sort((a, b) => a.model.localeCompare(b.model));
  }, [models, drillBrand]);

  const triggerLabel = (() => {
    if (!value.brand) return t("allModels");
    if (!value.model) return value.brand;
    return `${value.brand} ${value.model}`;
  })();

  const triggerLogo = value.brand
    ? brandByName.get(value.brand)?.logoUrl
    : undefined;

  const openPanel = () => {
    setDrillBrand(value.brand);
    setOpen((o) => !o);
  };

  const close = () => {
    setOpen(false);
    setDrillBrand(null);
  };

  return (
    <div className={cn("relative flex-1", className)}>
      <button
        type="button"
        onClick={openPanel}
        aria-expanded={open}
        className="w-full px-5 py-3.5 text-left"
      >
        <span className="mb-0.5 block text-[11px] font-bold uppercase tracking-[0.08em] text-gray-400">
          {label}
        </span>
        <span className="flex items-center justify-between gap-2">
          <span className="flex min-w-0 items-center gap-2 truncate text-[14px] font-semibold text-gray-900">
            {value.brand && (
              <BrandLogo brand={value.brand} logoUrl={triggerLogo} />
            )}
            <span className="truncate">{triggerLabel}</span>
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 shrink-0 text-gray-400 transition",
              open && "rotate-180",
            )}
          />
        </span>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={close} />
          <div className="dropdown-scroll absolute left-0 top-full z-50 mt-2 max-h-[320px] w-[min(92vw,320px)] overflow-y-auto rounded-2xl border border-gray-100 bg-white shadow-2xl">
            {drillBrand === null ? (
              <div className="py-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onChange({ brand: null, model: null });
                    close();
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-2.5 px-4 py-2.5 text-left text-[13px] font-semibold transition hover:bg-gray-50",
                    !value.brand ? "text-brand" : "text-gray-700",
                  )}
                >
                  <span>{t("allBrands")}</span>
                  {!value.brand && <Check className="h-4 w-4 shrink-0" />}
                </button>

                {brands.map((brand) => {
                  const logoUrl = brandByName.get(brand)?.logoUrl;
                  const selected = value.brand === brand;
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => setDrillBrand(brand)}
                      className={cn(
                        "flex w-full items-center justify-between gap-2.5 px-4 py-2.5 text-left text-[13px] font-semibold transition hover:bg-gray-50",
                        selected ? "text-brand" : "text-gray-700",
                      )}
                    >
                      <span className="flex min-w-0 flex-1 items-center gap-2.5">
                        <BrandLogo brand={brand} logoUrl={logoUrl} />
                        <span className="truncate">{brand}</span>
                      </span>
                      <ChevronRight className="h-4 w-4 shrink-0 text-gray-300" />
                    </button>
                  );
                })}
              </div>
            ) : (
              <div>
                <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-gray-100 bg-white px-2 py-2">
                  <button
                    type="button"
                    onClick={() => setDrillBrand(null)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-gray-500 transition hover:bg-gray-50 hover:text-gray-900"
                    aria-label="Back"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <div className="flex min-w-0 flex-1 items-center gap-2.5 pr-2">
                    <BrandLogo
                      brand={drillBrand}
                      logoUrl={brandByName.get(drillBrand)?.logoUrl}
                    />
                    <span className="truncate text-[14px] font-bold text-gray-900">
                      {drillBrand}
                    </span>
                  </div>
                </div>

                <div className="py-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onChange({ brand: drillBrand, model: null });
                      close();
                    }}
                    className={cn(
                      "flex w-full items-center justify-between gap-2.5 px-4 py-2.5 text-left text-[13px] font-semibold transition hover:bg-gray-50",
                      value.brand === drillBrand && !value.model
                        ? "text-brand"
                        : "text-gray-700",
                    )}
                  >
                    <span>{t("allModels")}</span>
                    {value.brand === drillBrand && !value.model && (
                      <Check className="h-4 w-4 shrink-0" />
                    )}
                  </button>

                  {brandModels.map(({ model }) => {
                    const selected =
                      value.brand === drillBrand && value.model === model;
                    return (
                      <button
                        key={model}
                        type="button"
                        onClick={() => {
                          onChange({ brand: drillBrand, model });
                          close();
                        }}
                        className={cn(
                          "flex w-full items-center justify-between gap-2.5 px-4 py-2.5 text-left text-[13px] font-semibold transition hover:bg-gray-50",
                          selected ? "text-brand" : "text-gray-700",
                        )}
                      >
                        <span className="truncate">{model}</span>
                        {selected && <Check className="h-4 w-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
