"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useForm, Controller, type FieldError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { isValidPhoneNumber, type CountryCode } from "libphonenumber-js";
import { User, Mail, Car as CarIcon, Wallet, MessageSquare, Send, CircleCheck } from "lucide-react";
import { Button } from "./Button";
import { PhoneInput } from "./PhoneInput";
import { useLocation } from "@/components/providers/LocationProvider";
import { cn } from "@/lib/utils";

type ContactFormProps = {
  carModel?: string;
  onSuccess?: () => void;
};

export function ContactForm({ carModel, onSuccess }: ContactFormProps) {
  const t = useTranslations("modal");
  const locale = useLocale();
  const { city } = useLocation();
  const [submitError, setSubmitError] = useState("");
  const [done, setDone] = useState(false);

  const formSchema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, t("errorRequired")),
        phone: z.string().refine((v) => v.length > 0 && isValidPhoneNumber(v), {
          message: t("errorPhone"),
        }),
        email: z.string().email(t("errorEmail")),
        carModel: z.string().optional(),
        budget: z.string().optional(),
        message: z.string().optional(),
        website: z.string().optional(),
      }),
    [t],
  );

  type FormData = z.infer<typeof formSchema>;

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { carModel: carModel ?? "", phone: "", website: "" },
  });

  const onSubmit = async (data: FormData) => {
    setSubmitError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          email: data.email,
          carModel: data.carModel,
          budget: data.budget,
          message: data.message,
          website: data.website ?? "",
          locale,
          source: carModel ? "quote" : "contact",
        }),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        setSubmitError(
          typeof json.error === "string"
            ? json.error
            : "Unable to submit. Please try again.",
        );
        return;
      }

      reset({ carModel: carModel ?? "", phone: "", website: "" });
      setDone(true);
      onSuccess?.();
    } catch {
      setSubmitError("Unable to submit. Please try again.");
    }
  };

  if (done) {
    return (
      <div className="py-6 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
          <CircleCheck className="h-8 w-8" strokeWidth={2} aria-hidden />
        </div>
        <p className="text-[16px] font-bold text-gray-900">{t("success")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="relative space-y-4">
      {/* Honeypot — hidden from users, bots often fill it */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden opacity-0"
      >
        <label>
          Website
          <input
            {...register("website")}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("name")} error={errors.name}>
          <InputWithIcon icon={User}>
            <input
              {...register("name")}
              className={inputClass(errors.name)}
              placeholder={t("name")}
            />
          </InputWithIcon>
        </Field>
        <Field label={t("email")} error={errors.email}>
          <InputWithIcon icon={Mail}>
            <input
              {...register("email")}
              type="email"
              className={inputClass(errors.email)}
              placeholder="email@example.com"
            />
          </InputWithIcon>
        </Field>
      </div>

      <Field label={t("phone")} error={errors.phone}>
        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <PhoneInput
              value={field.value}
              onChange={field.onChange}
              defaultCountry={(city.countryCode?.toUpperCase() as CountryCode) || "PL"}
              error={!!errors.phone}
              searchPlaceholder={t("searchCountry")}
            />
          )}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("carModel")}>
          <InputWithIcon icon={CarIcon}>
            <input
              {...register("carModel")}
              readOnly={Boolean(carModel)}
              className={cn(
                inputClass(),
                carModel && "cursor-default bg-gray-100 text-gray-500",
              )}
              placeholder="BMW i4 M Sport"
            />
          </InputWithIcon>
        </Field>
        <Field label={t("budget")}>
          <InputWithIcon icon={Wallet}>
            <input
              {...register("budget")}
              className={inputClass()}
              placeholder="100 000 PLN"
            />
          </InputWithIcon>
        </Field>
      </div>

      <Field label={t("message")}>
        <div className="relative">
          <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
          <textarea
            {...register("message")}
            rows={3}
            className={cn(inputClass(), "resize-none")}
            placeholder="..."
          />
        </div>
      </Field>

      {submitError && (
        <p className="text-sm font-medium text-red-600">{submitError}</p>
      )}

      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "…" : t("submit")}
        {!isSubmitting && <Send className="h-4 w-4" />}
      </Button>
    </form>
  );
}

function InputWithIcon({
  icon: Icon,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
      {children}
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: FieldError;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-700">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error.message}</p>}
    </div>
  );
}

function inputClass(error?: FieldError) {
  return cn(
    "w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-900 outline-none transition focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20",
    error && "border-red-300",
  );
}
