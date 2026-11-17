"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ChevronDown, Search, X } from "lucide-react";
import type { CategoryFilter, Colorway, SortId } from "@/types/merchandise";
import { CATALOGUE_TABS, MAX_QUERY_LENGTH, SORT_OPTIONS } from "@/features/merchandise/lib/catalog";
import { Swatch } from "@/features/merchandise/ui/VariantPickers";
import { TYPE } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

/**
 * The departments as text tabs, an underline gliding to the chosen one, each
 * with how many products it would show. On phones they become one swipeable
 * row that keeps the chosen tab in view.
 */
export function DepartmentTabs({
  value,
  counts,
  onChange,
}: {
  value: CategoryFilter;
  counts: Partial<Record<CategoryFilter, number>>;
  onChange: (category: CategoryFilter) => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);

  // Bring the chosen tab into view inside the row (never scrolls the page).
  useEffect(() => {
    const row = rowRef.current;
    const tab = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    const left = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
    row.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [value]);

  return (
    <div
      ref={rowRef}
      role="group"
      aria-label="Filter by department"
      className="hide-scrollbar -mx-6 flex gap-6 overflow-x-auto px-6 md:-mx-10 md:gap-8 md:px-10 lg:mx-0 lg:overflow-visible lg:px-0"
    >
      {CATALOGUE_TABS.map((tab) => {
        const selected = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative flex shrink-0 items-baseline gap-1.5 rounded-[2px]! pt-1 pb-4 font-display text-[0.95rem] font-medium whitespace-nowrap transition-colors duration-200",
              selected ? "text-fg" : "text-muted hover:text-fg",
            )}
          >
            {tab.label}
            <span className="tabular text-[0.72rem] text-faint">{counts[tab.id] ?? 0}</span>
            {selected && (
              <motion.span
                layoutId="catalogue-tab"
                aria-hidden
                transition={{ type: "spring", stiffness: 480, damping: 40 }}
                className="absolute inset-x-0 -bottom-px h-0.5 bg-fg"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Colour as a row of swatches; pick any number (a product shows when it comes
 * in any of them). Each says how many products it would show; a colour with
 * none under the current department and search is dimmed.
 */
export function ColorFilter({
  colors,
  value,
  counts,
  onToggle,
}: {
  colors: Colorway[];
  value: string[];
  counts: Record<string, number>;
  onToggle: (colorId: string) => void;
}) {
  return (
    <div role="group" aria-labelledby="catalogue-colour-label" className="flex min-w-0 items-center gap-4">
      <span id="catalogue-colour-label" className={cn(TYPE.label, "shrink-0")}>
        Colour
      </span>
      <div className="hide-scrollbar -my-1 flex min-w-0 gap-1.5 overflow-x-auto py-1 pl-0.5">
        {colors.map((color) => {
          const selected = value.includes(color.id);
          const count = counts[color.id] ?? 0;
          return (
            <button
              key={color.id}
              type="button"
              aria-pressed={selected}
              aria-label={`${color.name}, ${count} ${count === 1 ? "product" : "products"}`}
              title={color.name}
              disabled={!selected && count === 0}
              onClick={() => onToggle(color.id)}
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full! border transition-[border-color,opacity] duration-200 disabled:opacity-30",
                selected ? "border-fg" : "border-transparent hover:border-tint/35",
              )}
            >
              <Swatch color={color} className="size-[1.375rem]" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Search as you type. Escape or the clear button empties it and keeps focus in the field. */
export function SearchField({
  value,
  onChange,
  className,
}: {
  value: string;
  onChange: (query: string) => void;
  className?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <form role="search" aria-label="Products" onSubmit={(event) => event.preventDefault()} className={cn("relative", className)}>
      <label htmlFor="catalogue-search" className="sr-only">
        Search products
      </label>
      <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" strokeWidth={1.8} />
      <input
        ref={inputRef}
        id="catalogue-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && value) {
            event.preventDefault();
            onChange("");
          }
        }}
        placeholder="Search the collection"
        autoComplete="off"
        enterKeyHint="search"
        maxLength={MAX_QUERY_LENGTH}
        className={cn(
          "h-11 w-full rounded-[4px]! border border-tint/20 bg-transparent pr-10 pl-10 text-[0.9rem] text-fg outline-none! transition-[border-color,box-shadow] duration-200 placeholder:text-faint hover:border-tint/40",
          "focus:border-fg focus:shadow-[0_0_0_3px_rgb(var(--accent-rgb)/0.16)] [&::-webkit-search-cancel-button]:hidden",
        )}
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            onChange("");
            inputRef.current?.focus();
          }}
          className="absolute top-1/2 right-1.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-full! text-muted transition-colors hover:bg-tint/[0.06] hover:text-fg"
        >
          <X aria-hidden className="size-4" />
        </button>
      )}
    </form>
  );
}

/** A native select (the best one on phones), dressed to match the field beside it. */
export function SortSelect({
  value,
  onChange,
  className,
}: {
  value: SortId;
  onChange: (sort: SortId) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <label htmlFor="catalogue-sort" className={cn(TYPE.label, "shrink-0")}>
        Sort
      </label>
      <div className="relative min-w-0 flex-1">
        <select
          id="catalogue-sort"
          value={value}
          onChange={(event) => onChange(event.target.value as SortId)}
          className="h-11 w-full cursor-pointer appearance-none rounded-[4px]! border border-tint/20 bg-transparent pr-10 pl-3.5 text-[0.88rem] text-fg outline-none! transition-[border-color,box-shadow] duration-200 hover:border-tint/40 focus:border-fg focus:shadow-[0_0_0_3px_rgb(var(--accent-rgb)/0.16)]"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" />
      </div>
    </div>
  );
}
