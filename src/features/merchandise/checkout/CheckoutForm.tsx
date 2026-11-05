"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { CreditCard, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EASE, FIELD, FIELD_ERROR, FIELD_OK, PANEL, TYPE } from "@/features/merchandise/ui/styles";
import type { OrderAddress, OrderContact } from "@/features/merchandise/checkout/order";
import { cn } from "@/lib/utils";

const INDIA = /^(india|bharat)$/i;

const schema = z
  .object({
    email: z
      .string()
      .trim()
      .min(1, "Enter your email address.")
      .pipe(z.email({ error: "Enter a valid email address, like name@example.com." })),
    phone: z
      .string()
      .trim()
      .min(1, "Enter a phone number for delivery updates.")
      .refine((value) => /^\+?[\d\s()-]+$/.test(value), "Use digits only, with an optional + at the start.")
      .refine((value) => {
        const digits = value.replace(/\D/g, "").length;
        return digits >= 10 && digits <= 15;
      }, "Enter a phone number with 10 to 15 digits."),
    fullName: z.string().trim().min(2, "Enter the recipient's full name."),
    line1: z.string().trim().min(3, "Enter the street address."),
    line2: z.string().trim().optional(),
    city: z.string().trim().min(2, "Enter the town or city."),
    region: z.string().trim().min(2, "Enter the state or region."),
    postalCode: z.string().trim().min(1, "Enter the postal code."),
    country: z.string().trim().min(2, "Enter the country."),
  })
  .superRefine((values, ctx) => {
    if (!values.postalCode) return;
    const india = INDIA.test(values.country);
    const code = values.postalCode.replace(/\s/g, "");
    const valid = india ? /^[1-9]\d{5}$/.test(code) : /^[a-z\d][a-z\d -]{1,8}[a-z\d]$/i.test(values.postalCode);
    if (!valid) {
      ctx.addIssue({
        code: "custom",
        path: ["postalCode"],
        message: india ? "Enter a 6-digit PIN code." : "Enter a valid postal code.",
      });
    }
  });

export type CheckoutValues = z.infer<typeof schema>;

/**
 * Contact and delivery details with full validation, and a payment section
 * that says plainly there's nothing to pay with yet. Submitting a valid form
 * hands the details to the checkout page, which runs the demo order.
 */
export function CheckoutForm({
  onSubmit,
}: {
  onSubmit: (details: { contact: OrderContact; address: OrderAddress }) => Promise<void>;
}) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      email: "",
      phone: "",
      fullName: "",
      line1: "",
      line2: "",
      city: "",
      region: "",
      postalCode: "",
      country: "India",
    },
  });
  const country = useWatch({ control, name: "country" });
  const india = INDIA.test(country.trim());

  async function submit(values: CheckoutValues) {
    await onSubmit({
      contact: { email: values.email, phone: values.phone },
      address: {
        fullName: values.fullName,
        line1: values.line1,
        line2: values.line2 || undefined,
        city: values.city,
        region: values.region,
        postalCode: values.postalCode,
        country: values.country,
      },
    });
  }

  const field = (name: keyof CheckoutValues) => ({
    id: `checkout-${name}`,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `checkout-${name}-error` : undefined,
    className: cn(FIELD, "h-12 rounded-2xl!", errors[name] ? FIELD_ERROR : FIELD_OK),
    ...register(name),
  });

  return (
    <form onSubmit={handleSubmit(submit)} noValidate aria-label="Checkout details" className="space-y-10">
      <fieldset className="space-y-5">
        <Legend index="01">Contact</Legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="email" label="Email" error={errors.email?.message}>
            <input type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" {...field("email")} />
          </Field>
          <Field name="phone" label="Phone" hint="For delivery updates" error={errors.phone?.message}>
            <input type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" {...field("phone")} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <Legend index="02">Delivery address</Legend>
        <Field name="fullName" label="Full name" error={errors.fullName?.message}>
          <input type="text" autoComplete="name" placeholder="Jordan Lee" {...field("fullName")} />
        </Field>
        <Field name="line1" label="Address" error={errors.line1?.message}>
          <input type="text" autoComplete="address-line1" placeholder="House number and street" {...field("line1")} />
        </Field>
        <Field name="line2" label="Apartment, suite, landmark" optional error={errors.line2?.message}>
          <input type="text" autoComplete="address-line2" {...field("line2")} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="city" label="Town / city" error={errors.city?.message}>
            <input type="text" autoComplete="address-level2" {...field("city")} />
          </Field>
          <Field name="region" label="State / region" error={errors.region?.message}>
            <input type="text" autoComplete="address-level1" {...field("region")} />
          </Field>
          <Field name="postalCode" label={india ? "PIN code" : "Postal code"} error={errors.postalCode?.message}>
            <input
              type="text"
              inputMode={india ? "numeric" : "text"}
              autoComplete="postal-code"
              maxLength={12}
              placeholder={india ? "6 digits" : undefined}
              {...field("postalCode")}
            />
          </Field>
          <Field name="country" label="Country / region" error={errors.country?.message}>
            <input type="text" autoComplete="country-name" {...field("country")} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <Legend index="03">Payment</Legend>
        <div className={cn(PANEL, "flex gap-4 rounded-2xl p-5 shadow-[var(--shadow-tile)] sm:p-6")}>
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-tint/10 text-faint">
            <CreditCard aria-hidden className="size-5" strokeWidth={1.6} />
          </span>
          <div>
            <p className="font-display text-[1rem] font-semibold text-fg">Payment — coming soon</p>
            <p className="mt-1 text-[0.88rem] leading-relaxed text-muted">
              This demo store doesn&apos;t take payments yet. When it does, secure payment will happen
              here.
            </p>
          </div>
        </div>
      </fieldset>

      <div>
        <Button type="submit" size="lg" disabled={isSubmitting} showArrow={!isSubmitting} className="h-14 w-full">
          {isSubmitting ? "Placing demo order…" : "Place demo order"}
        </Button>
        <p className="mt-3 flex items-center justify-center gap-2 text-center text-[0.76rem] text-faint">
          <Lock aria-hidden className="size-3.5" />
          Demo: nothing is charged, sent or stored.
        </p>
      </div>
    </form>
  );
}

function Legend({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <legend className="mb-5 flex items-center gap-3 font-display text-[1.05rem] font-semibold tracking-[-0.01em] text-fg">
      <span className="tabular font-display text-[0.62rem] tracking-[0.2em] text-orange">{index}</span>
      {children}
    </legend>
  );
}

function Field({
  name,
  label,
  hint,
  optional = false,
  error,
  children,
}: {
  name: keyof CheckoutValues;
  label: string;
  hint?: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`checkout-${name}`} className={cn(TYPE.label, "flex items-baseline gap-2")}>
        {label}
        {optional && <span className="font-sans text-[0.72rem] tracking-normal text-faint normal-case">(optional)</span>}
        {hint && <span className="font-sans text-[0.72rem] tracking-normal text-faint normal-case">— {hint}</span>}
      </label>
      <div className="mt-2">{children}</div>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`checkout-${name}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="mt-2 text-[0.8rem] text-error"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
