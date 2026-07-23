"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { PriceRangeSlider } from "./PriceRangeSlider";

type PriceRangeSelectProps = {
  label: string;
  min: number;
  max: number;
  valueMin: number;
  valueMax: number;
  onChange: (min: number, max: number) => void;
  formatValue: (value: number) => string;
  className?: string;
};

export function PriceRangeSelect({
  label,
  min,
  max,
  valueMin,
  valueMax,
  onChange,
  formatValue,
  className,
}: PriceRangeSelectProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn("relative flex-1", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full px-5 py-3.5 text-left"
      >
        <span className="mb-0.5 block text-[11px] font-bold uppercase tracking-[0.08em] text-gray-400">
          {label}
        </span>
        <span className="flex items-center justify-between gap-2">
          <span className="truncate text-[14px] font-semibold text-gray-900">
            {formatValue(valueMin)} – {formatValue(valueMax)}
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
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-full z-50 mt-2 w-[min(92vw,320px)] rounded-2xl border border-gray-100 bg-white px-5 py-4 shadow-2xl">
            <PriceRangeSlider
              min={min}
              max={max}
              valueMin={valueMin}
              valueMax={valueMax}
              onChange={onChange}
              formatValue={formatValue}
            />
          </div>
        </>
      )}
    </div>
  );
}
