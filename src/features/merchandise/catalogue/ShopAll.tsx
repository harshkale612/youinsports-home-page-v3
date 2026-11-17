"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";
import type { CatalogueQuery, CategoryFilter, Product, SortId } from "@/types/merchandise";
import { COLORS, PRODUCTS } from "@/data/merchandise/products";
import { Container } from "@/components/ui/Primitives";
import {
  DEFAULT_QUERY,
  collectionColors,
  countByColor,
  countByTab,
  filterLabel,
  productCount,
  queryProducts,
} from "@/features/merchandise/lib/catalog";
import { SECTION_IDS } from "@/features/merchandise/lib/routes";
import { CatalogueUrlSync, writeCatalogueUrl } from "@/features/merchandise/catalogue/CatalogueUrlSync";
import { ColorFilter, DepartmentTabs, SearchField, SortSelect } from "@/features/merchandise/catalogue/CatalogueToolbar";
import { ProductGrid } from "@/features/merchandise/catalogue/ProductGrid";
import { EmptyResults } from "@/features/merchandise/catalogue/EmptyResults";
import { REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const ALL_COLORS = collectionColors(PRODUCTS);

function sameQuery(a: CatalogueQuery, b: CatalogueQuery) {
  return (
    a.category === b.category &&
    a.sort === b.sort &&
    a.query.trim() === b.query.trim() &&
    a.colors.length === b.colors.length &&
    a.colors.every((color) => b.colors.includes(color))
  );
}

function colorName(id: string) {
  return COLORS[id as keyof typeof COLORS]?.name ?? id;
}

/** The colour a card should show: the first chosen colour the product comes in. */
function browsingColor(product: Product, colors: readonly string[]) {
  return colors.find((id) => product.colors.some((color) => color.id === id)) ?? null;
}

/**
 * The complete collection: department tabs, search, colour and sort over the
 * whole catalogue, with the live count.
 *
 * One piece of state drives everything; results are derived from it on every
 * change, so filtering is immediate. The state mirrors the URL both ways (see
 * `CatalogueUrlSync`) so a filtered view survives a reload, a shared link,
 * the header's department links and its search. The grid prerenders with
 * the defaults.
 */
export function ShopAll() {
  const [query, setQuery] = useState<CatalogueQuery>(DEFAULT_QUERY);
  const written = useRef<string | null>(null);
  const results = useMemo(() => queryProducts(PRODUCTS, query), [query]);
  const tabCounts = useMemo(() => countByTab(PRODUCTS, query), [query]);
  const colorCounts = useMemo(() => countByColor(PRODUCTS, query), [query]);
  const isDefault = sameQuery(query, DEFAULT_QUERY);

  const handleUrlChange = useCallback((next: CatalogueQuery) => {
    setQuery((prev) => (sameQuery(prev, next) ? prev : next));
  }, []);

  /** A change from the catalogue's own controls: applied, then mirrored into the URL. */
  function update(next: CatalogueQuery) {
    setQuery(next);
    writeCatalogueUrl(next, written);
  }

  function setCategory(category: CategoryFilter) {
    update({ ...query, category });
    trackEvent("merch_filter_changed", { category });
  }

  function toggleColor(colorId: string) {
    const colors = query.colors.includes(colorId)
      ? query.colors.filter((id) => id !== colorId)
      : [...query.colors, colorId];
    update({ ...query, colors });
    trackEvent("merch_filter_changed", { colors });
  }

  function setSort(sort: SortId) {
    update({ ...query, sort });
    trackEvent("merch_sorted", { sort });
  }

  function setSearch(text: string) {
    update({ ...query, query: text });
  }

  function reset() {
    update(DEFAULT_QUERY);
  }

  // Searches are reported once typing settles, not per keystroke.
  const term = query.query.trim();
  const lastReported = useRef("");
  useEffect(() => {
    if (!term || term === lastReported.current) return;
    const timer = window.setTimeout(() => {
      lastReported.current = term;
      trackEvent("merch_searched", { query: term, results: results.length });
    }, 800);
    return () => window.clearTimeout(timer);
  }, [term, results.length]);

  const department = query.category === "all" ? null : filterLabel(query.category);
  const status =
    results.length === 0
      ? `No products match ${term ? `“${term}”` : "these filters"}.`
      : `${productCount(results.length)}${department ? ` in ${department}` : ""}${
          query.colors.length ? ` in ${query.colors.map(colorName).join(" or ")}` : ""
        }${term ? ` matching “${term}”` : ""}.`;

  return (
    <section
      id={SECTION_IDS.shop}
      aria-labelledby="shop-title"
      className="scroll-mt-16 pb-[clamp(5rem,10vw,9rem)]"
    >
      <Suspense fallback={null}>
        <CatalogueUrlSync written={written} onUrlChange={handleUrlChange} />
      </Suspense>

      <Container>
        <motion.header {...REVEAL} className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h2 id="shop-title" className={TYPE.section}>
            The collection
          </h2>
          <p aria-hidden className="tabular pb-1 text-[0.9rem] text-muted">
            {productCount(results.length)}
          </p>
        </motion.header>

        <motion.div {...REVEAL} transition={{ ...REVEAL.transition, delay: 0.06 }} className="mt-8 md:mt-10">
          {/* Phones: the tabs on their own rule, the field and sort below.
              Desktop: one row on one rule. */}
          <div className="lg:flex lg:items-end lg:justify-between lg:gap-8 lg:border-b lg:border-tint/12">
            <div className="border-b border-tint/12 lg:border-0">
              <DepartmentTabs value={query.category} counts={tabCounts} onChange={setCategory} />
            </div>
            <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center lg:shrink-0 lg:pt-0 lg:pb-4">
              <SearchField value={query.query} onChange={setSearch} className="sm:flex-1 lg:w-64 lg:flex-none" />
              <SortSelect value={query.sort} onChange={setSort} className="sm:w-60 lg:w-56" />
            </div>
          </div>

          <div className="flex min-h-14 flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between md:gap-6">
            <ColorFilter colors={ALL_COLORS} value={query.colors} counts={colorCounts} onToggle={toggleColor} />

            {!isDefault && (
              <div className="flex flex-wrap items-center gap-2 text-[0.85rem] text-muted md:justify-end">
                {department && (
                  <FilterChip label={department} onRemove={() => setCategory("all")} removeLabel={`Remove ${department} filter`} />
                )}
                {query.colors.map((id) => (
                  <FilterChip
                    key={id}
                    label={colorName(id)}
                    onRemove={() => toggleColor(id)}
                    removeLabel={`Remove ${colorName(id)} filter`}
                  />
                ))}
                {term && <FilterChip label={`“${term}”`} onRemove={() => setSearch("")} removeLabel="Clear search" />}
                <button
                  type="button"
                  onClick={reset}
                  className="ml-1 rounded-[2px]! font-medium text-fg underline decoration-tint/30 underline-offset-4 transition-colors hover:decoration-fg"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Read out after every change; the visible count sits in the header. */}
        <p role="status" aria-live="polite" className="sr-only">
          {status}
        </p>

        <div className={cn("mt-6 min-h-[24rem] md:mt-8")}>
          {results.length > 0 ? (
            <ProductGrid products={results} colorFor={(product) => browsingColor(product, query.colors)} />
          ) : (
            <EmptyResults query={query.query} categoryLabel={department} onClearSearch={() => setSearch("")} onReset={reset} />
          )}
        </div>
      </Container>
    </section>
  );
}

function FilterChip({ label, onRemove, removeLabel }: { label: string; onRemove: () => void; removeLabel: string }) {
  return (
    <span className="inline-flex h-8 items-center gap-1 rounded-[4px] border border-tint/15 py-1 pr-1 pl-3 text-[0.8rem] text-fg">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={removeLabel}
        className="flex size-6 items-center justify-center rounded-[3px]! text-muted transition-colors hover:bg-tint/[0.06] hover:text-fg"
      >
        <X aria-hidden className="size-3.5" />
      </button>
    </span>
  );
}
