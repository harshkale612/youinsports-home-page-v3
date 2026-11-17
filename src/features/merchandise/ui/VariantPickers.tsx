"use client";

import { useId } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import type { Colorway } from "@/types/merchandise";
import { MAX_LINE_QUANTITY } from "@/data/merchandise/products";
import { CHOICE, EASE, TYPE } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

/** A colourway's swatch: a hairline in the theme's ink keeps light colours visible by day and dark ones at night. */
export function Swatch({ color, className }: { color: Colorway; className?: string }) {
  return (
    <span
      aria-hidden
      style={{ backgroundColor: color.hex }}
      className={cn("block rounded-full shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tint)_26%,transparent)]", className)}
    />
  );
}

/**
 * Up to four swatches and a "+n", for cards. `active` rings the colour being
 * browsed. Decorative: the colours are spelled out for screen readers.
 */
export function SwatchDots({
  colors,
  active = null,
  className,
}: {
  colors: Colorway[];
  active?: string | null;
  className?: string;
}) {
  const shown = colors.slice(0, 4);
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <span className="sr-only">
        {colors.length} {colors.length === 1 ? "colour" : "colours"}: {colors.map((c) => c.name).join(", ")}
      </span>
      {shown.map((color) => (
        <Swatch
          key={color.id}
          color={color}
          className={cn(
            "size-3",
            color.id === active && "outline outline-1 outline-offset-2 outline-fg",
          )}
        />
      ))}
      {colors.length > shown.length && (
        <span aria-hidden className="text-[0.7rem] text-faint">
          +{colors.length - shown.length}
        </span>
      )}
    </span>
  );
}

/** Colour choice as a radio group of swatches, the chosen name spelled out beside the legend. */
export function ColorPicker({
  colors,
  value,
  onChange,
  name,
  className,
}: {
  colors: Colorway[];
  value: string;
  onChange: (colorId: string) => void;
  /** Radio group name; unique per picker on the page. */
  name?: string;
  className?: string;
}) {
  const fallbackName = useId();
  const groupName = name ?? fallbackName;
  const selected = colors.find((color) => color.id === value) ?? colors[0];

  return (
    <fieldset className={className}>
      <legend className={cn(TYPE.label, "float-left flex min-h-8 items-center gap-2")}>
        Colour
        <span className="font-sans text-[0.85rem] font-normal tracking-normal text-fg normal-case">{selected.name}</span>
      </legend>
      <div className="clear-both flex flex-wrap gap-3 pt-3">
        {colors.map((color) => {
          const checked = color.id === selected.id;
          return (
            <label
              key={color.id}
              title={color.name}
              className={cn(
                "relative flex size-10 cursor-pointer items-center justify-center rounded-full! border transition-[border-color] duration-300",
                "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
                checked ? "border-fg" : "border-transparent hover:border-tint/30",
              )}
            >
              <input
                type="radio"
                name={groupName}
                value={color.id}
                checked={checked}
                onChange={() => onChange(color.id)}
                className="sr-only"
              />
              <span className="sr-only">{color.name}</span>
              <Swatch color={color} className="size-[1.85rem]" />
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/**
 * Size choice as a radio group of pills. `error` is shown (and announced)
 * when the shopper tries to add without choosing; `action` sits opposite the
 * legend, for the size-guide link.
 */
export function SizePicker({
  sizes,
  value,
  onChange,
  error,
  action,
  name,
  errorId,
  className,
}: {
  sizes: string[];
  value: string | null;
  onChange: (size: string) => void;
  error?: string | null;
  action?: React.ReactNode;
  name?: string;
  /** Lets a caller point `aria-describedby` at the message. */
  errorId?: string;
  className?: string;
}) {
  const fallbackName = useId();
  const fallbackErrorId = useId();
  const groupName = name ?? fallbackName;
  const messageId = errorId ?? fallbackErrorId;

  return (
    <fieldset
      className={className}
      aria-invalid={Boolean(error) || undefined}
      aria-describedby={error ? messageId : undefined}
    >
      {/* The legend stays the fieldset's first child (that's what names the
          group); floats put the size-guide action on the same line. */}
      <legend className={cn(TYPE.label, "float-left flex min-h-8 items-center gap-2")}>
        Size
        {value && (
          <span className="font-sans text-[0.85rem] font-normal tracking-normal text-fg normal-case">{value}</span>
        )}
      </legend>
      {action && <div className="float-right flex min-h-8 items-center">{action}</div>}
      <div className="clear-both grid grid-cols-[repeat(auto-fill,minmax(3.5rem,1fr))] gap-2 pt-3">
        {sizes.map((size) => {
          const checked = size === value;
          return (
            <label
              key={size}
              className={cn(
                CHOICE.base,
                "h-11 cursor-pointer text-[0.8rem] tracking-[0.02em]",
                checked ? CHOICE.selected : CHOICE.idle,
                error && !checked && "border-error-line",
              )}
            >
              <input
                type="radio"
                name={groupName}
                value={size}
                checked={checked}
                onChange={() => onChange(size)}
                className="sr-only"
              />
              {size}
            </label>
          );
        })}
      </div>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={messageId}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="mt-2.5 text-[0.82rem] text-error"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </fieldset>
  );
}

/** − 2 + — between 1 and the per-line limit. */
export function QuantityStepper({
  value,
  onChange,
  label = "Quantity",
  size = "md",
  max = MAX_LINE_QUANTITY,
  className,
}: {
  value: number;
  onChange: (quantity: number) => void;
  /** Accessible name for the group, e.g. "Quantity, Training Hoodie". */
  label?: string;
  size?: "sm" | "md";
  max?: number;
  className?: string;
}) {
  const button = cn(
    "flex shrink-0 items-center justify-center rounded-[3px]! text-muted transition-colors duration-200 hover:bg-tint/[0.06] hover:text-fg disabled:pointer-events-none disabled:opacity-30",
    size === "sm" ? "size-8" : "size-10",
  );

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center rounded-[4px] border border-tint/20",
        size === "sm" ? "p-0.5" : "p-1",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        aria-label="Decrease quantity"
        className={button}
      >
        <Minus className="size-3.5" aria-hidden />
      </button>
      <output
        aria-live="polite"
        className={cn(
          "tabular text-center font-display font-semibold text-fg",
          size === "sm" ? "w-7 text-[0.85rem]" : "w-9 text-[0.95rem]",
        )}
      >
        {value}
      </output>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={button}
      >
        <Plus className="size-3.5" aria-hidden />
      </button>
    </div>
  );
}
