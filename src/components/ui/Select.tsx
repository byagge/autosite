"use client";

import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type SelectOption = {
  value: string;
  label: string;
  icon?: React.ReactNode;
};

type BaseProps = {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  className?: string;
  panelClassName?: string;
};

type BarSelectProps = BaseProps & {
  variant?: "bar";
  label?: string;
};

type PillSelectProps = BaseProps & {
  variant: "pill";
};

type CustomSelectProps = BarSelectProps | PillSelectProps;

export function CustomSelect(props: CustomSelectProps) {
  const { value, onChange, options, className, panelClassName } = props;
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.value === value) ?? options[0];

  const panel = open && (
    <>
      <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
      <div
        className={cn(
          "dropdown-scroll absolute left-0 top-full z-50 mt-2 max-h-[300px] w-[min(90vw,280px)] overflow-y-auto rounded-2xl border border-gray-100 bg-white py-1.5 shadow-2xl",
          panelClassName,
        )}
      >
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => {
              onChange(opt.value);
              setOpen(false);
            }}
            className={cn(
              "flex w-full items-center justify-between gap-2.5 px-4 py-2.5 text-left text-[13px] font-semibold transition hover:bg-gray-50",
              opt.value === value ? "text-brand" : "text-gray-700",
            )}
          >
            <span className="flex min-w-0 flex-1 items-center gap-2.5">
              {opt.icon}
              <span className="truncate">{opt.label}</span>
            </span>
            {opt.value === value && <Check className="h-4 w-4 shrink-0" />}
          </button>
        ))}
      </div>
    </>
  );

  if (props.variant === "pill") {
    return (
      <div className={cn("relative shrink-0", className)}>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex items-center gap-2 rounded-full border border-gray-200 bg-white py-2.5 pl-4 pr-3.5 text-[13px] font-semibold text-gray-700 outline-none transition hover:border-gray-300"
        >
          {selected?.icon}
          <span className="truncate">{selected?.label}</span>
          <ChevronDown
            className={cn(
              "h-4 w-4 shrink-0 text-gray-400 transition",
              open && "rotate-180",
            )}
          />
        </button>
        {panel}
      </div>
    );
  }

  const { label } = props as BarSelectProps;

  return (
    <div className={cn("relative flex-1", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full px-5 py-3.5 text-left"
      >
        {label && (
          <span className="mb-0.5 block text-[11px] font-bold uppercase tracking-[0.08em] text-gray-400">
            {label}
          </span>
        )}
        <span className="flex items-center justify-between gap-2">
          <span className="flex min-w-0 items-center gap-2 truncate text-[14px] font-semibold text-gray-900">
            {selected?.icon}
            <span className="truncate">{selected?.label}</span>
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 shrink-0 text-gray-400 transition",
              open && "rotate-180",
            )}
          />
        </span>
      </button>
      {panel}
    </div>
  );
}
