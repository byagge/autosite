"use client";

import { cn } from "@/lib/utils";

type PriceRangeSliderProps = {
  min: number;
  max: number;
  valueMin: number;
  valueMax: number;
  onChange: (min: number, max: number) => void;
  formatValue: (value: number) => string;
  className?: string;
};

export function PriceRangeSlider({
  min,
  max,
  valueMin,
  valueMax,
  onChange,
  formatValue,
  className,
}: PriceRangeSliderProps) {
  const step = Math.max(500, Math.round((max - min) / 80 / 500) * 500 || 500);
  const span = max - min || 1;
  const pct = (v: number) => ((v - min) / span) * 100;

  return (
    <div className={cn(className)}>
      <p className="mb-3 text-[13px] font-semibold text-gray-900">
        {formatValue(valueMin)} – {formatValue(valueMax)}
      </p>

      <div className="relative mx-1 h-7">
        <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-gray-100" />
        <div
          className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-brand"
          style={{
            left: `${pct(valueMin)}%`,
            width: `${pct(valueMax) - pct(valueMin)}%`,
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={valueMin}
          onChange={(e) => {
            const next = Math.min(Number(e.target.value), valueMax - step);
            onChange(next, valueMax);
          }}
          className="range-thumb absolute inset-0 z-20 w-full cursor-pointer appearance-none bg-transparent"
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={valueMax}
          onChange={(e) => {
            const next = Math.max(Number(e.target.value), valueMin + step);
            onChange(valueMin, next);
          }}
          className="range-thumb absolute inset-0 z-30 w-full cursor-pointer appearance-none bg-transparent"
        />
      </div>
    </div>
  );
}
