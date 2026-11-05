"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ChevronDown, Search, X } from "lucide-react";
import type { CategoryFilter, SortId } from "@/types/merchandise";
import { ALL_CATEGORIES, SORT_OPTIONS } from "@/features/merchandise/lib/catalog";
import { CHOICE, TYPE } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

/**
 * Category pills, blue when chosen like every other selection on the site,
 * each with its product count. On phones they become one swipeable row that
 * keeps the chosen pill in view, rather than wrapping into a block.
 */
export function CategoryFilters({
  value,
  counts,
  onChange,
}: {
  value: CategoryFilter;
  counts: Record<CategoryFilter, number>;
  onChange: (category: CategoryFilter) => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);

  // Bring the chosen pill into view inside the row (never scrolls the page).
  useEffect(() => {
    const row = rowRef.current;
    const pill = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row || !pill || row.scrollWidth <= row.clientWidth) return;
    const left = pill.offsetLeft - (row.clientWidth - pill.offsetWidth) / 2;
    row.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [value]);

  return (
    <div
      ref={rowRef}
      role="group"
      aria-label="Filter by category"
      className={cn(
        "hide-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 py-1 md:-mx-10 md:px-10 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0",
        // Soft edges where the row scrolls under the gutters.
        "[mask-image:linear-gradient(90deg,transparent,black_1.5rem,black_calc(100%-1.5rem),transparent)] lg:[mask-image:none]",
      )}
    >
      {ALL_CATEGORIES.map((category) => {
        const selected = category.id === value;
        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(category.id)}
            className={cn(
              CHOICE.base,
              "h-11 shrink-0 px-5 text-[0.74rem] tracking-[0.04em] whitespace-nowrap",
              selected ? "border-accent-line text-fg" : CHOICE.idle,
            )}
          >
            {selected && (
              <motion.span
                layoutId="catalogue-category"
                aria-hidden
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
                className="absolute -inset-px -z-10 rounded-full bg-[image:var(--surface-choice-selected)] shadow-[var(--shadow-choice-selected)]"
              />
            )}
            {category.label}
            <span className={cn("tabular text-[0.7rem]", selected ? "text-accent-strong" : "text-faint")}>
              {counts[category.id]}
            </span>
          </button>
        );
      })}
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
      <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-faint" />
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
        placeholder="Search tees, hoodies, bottles…"
        autoComplete="off"
        enterKeyHint="search"
        maxLength={80}
        className={cn(
          "h-11 w-full rounded-full! border border-[var(--glass-border)] bg-field pr-11 pl-11 text-[0.9rem] text-fg shadow-[var(--shadow-tile)] outline-none! transition-[border-color,box-shadow] duration-200 placeholder:text-faint",
          "focus:border-accent focus:shadow-[0_0_0_4px_rgb(var(--accent-rgb)/0.18)] [&::-webkit-search-cancel-button]:hidden",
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

/** A native select (the best one on phones), dressed to match the pills. */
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
        Sort by
      </label>
      <div className="relative min-w-0 flex-1">
        <select
          id="catalogue-sort"
          value={value}
          onChange={(event) => onChange(event.target.value as SortId)}
          className="h-11 w-full cursor-pointer appearance-none rounded-full! border border-[var(--glass-border)] bg-field pr-10 pl-4 text-[0.85rem] text-fg shadow-[var(--shadow-tile)] outline-none! transition-[border-color,box-shadow] duration-200 hover:border-border-strong focus:border-accent focus:shadow-[0_0_0_4px_rgb(var(--accent-rgb)/0.18)]"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" />
      </div>
    </div>
  );
}
