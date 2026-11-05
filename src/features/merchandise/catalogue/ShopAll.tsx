"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";
import type { CatalogueQuery, CategoryFilter, SortId } from "@/types/merchandise";
import { PRODUCTS } from "@/data/merchandise/products";
import { Container, SectionLabel } from "@/components/ui/Primitives";
import {
  ALL_CATEGORIES,
  DEFAULT_QUERY,
  countByCategory,
  queryProducts,
} from "@/features/merchandise/lib/catalog";
import { SECTION_IDS } from "@/features/merchandise/lib/routes";
import { CatalogueUrlSync } from "@/features/merchandise/catalogue/CatalogueUrlSync";
import { CategoryFilters, SearchField, SortSelect } from "@/features/merchandise/catalogue/CatalogueToolbar";
import { ProductGrid } from "@/features/merchandise/catalogue/ProductGrid";
import { EmptyResults } from "@/features/merchandise/catalogue/EmptyResults";
import { REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const COUNTS = countByCategory(PRODUCTS);

function sameQuery(a: CatalogueQuery, b: CatalogueQuery) {
  return a.category === b.category && a.sort === b.sort && a.query.trim() === b.query.trim();
}

function productCount(n: number) {
  return `${n} ${n === 1 ? "product" : "products"}`;
}

/**
 * "Shop all": the whole collection with category filters, search and sort.
 *
 * One piece of state drives everything; results are derived from it on every
 * change, so filtering is immediate. The state mirrors the URL (see
 * `CatalogueUrlSync`) so a filtered view survives a reload, a shared link, or
 * a category link from the footer. The grid prerenders with the defaults.
 */
export function ShopAll() {
  const [query, setQuery] = useState<CatalogueQuery>(DEFAULT_QUERY);
  const results = useMemo(() => queryProducts(PRODUCTS, query), [query]);
  const categoryLabel =
    query.category === "all" ? null : (ALL_CATEGORIES.find((c) => c.id === query.category)?.label ?? null);
  const isDefault = sameQuery(query, DEFAULT_QUERY);

  const handleUrlChange = useCallback((next: CatalogueQuery) => {
    setQuery((prev) => (sameQuery(prev, next) ? prev : next));
  }, []);

  function setCategory(category: CategoryFilter) {
    setQuery((prev) => ({ ...prev, category }));
    trackEvent("merch_filter_changed", { category });
  }

  function setSort(sort: SortId) {
    setQuery((prev) => ({ ...prev, sort }));
    trackEvent("merch_sorted", { sort });
  }

  function setSearch(text: string) {
    setQuery((prev) => ({ ...prev, query: text }));
  }

  function reset() {
    setQuery(DEFAULT_QUERY);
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

  const status =
    results.length === 0
      ? `No products match ${term ? `“${term}”` : "these filters"}.`
      : `${productCount(results.length)}${categoryLabel ? ` in ${categoryLabel}` : ""}${term ? ` matching “${term}”` : ""}.`;

  return (
    <section
      id={SECTION_IDS.shop}
      aria-labelledby="shop-title"
      className="relative scroll-mt-24 py-[var(--section-y)]"
    >
      <Suspense fallback={null}>
        <CatalogueUrlSync state={query} onUrlChange={handleUrlChange} />
      </Suspense>

      <Container>
        <motion.header {...REVEAL} className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index="03">Shop all</SectionLabel>
            <h2 id="shop-title" className={cn(TYPE.section, "mt-6")}>
              The collection<span className="text-accent">.</span>
            </h2>
          </div>
          <p className="tabular pb-2 font-display text-[0.72rem] font-semibold tracking-[0.2em] text-muted uppercase" aria-hidden>
            {productCount(results.length)}
          </p>
        </motion.header>

        <motion.div
          {...REVEAL}
          transition={{ ...REVEAL.transition, delay: 0.08 }}
          className="mt-10 border-y border-tint/[0.08] py-5 md:mt-12"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <div className="order-2 min-w-0 lg:order-1">
              <CategoryFilters value={query.category} counts={COUNTS} onChange={setCategory} />
            </div>
            <div className="order-1 flex flex-col gap-3 sm:flex-row sm:items-center lg:order-2 lg:shrink-0">
              <SearchField value={query.query} onChange={setSearch} className="sm:flex-1 lg:w-72 lg:flex-none" />
              <SortSelect value={query.sort} onChange={setSort} className="sm:w-64 lg:w-60" />
            </div>
          </div>
        </motion.div>

        {/* Read out after every change; the visible count sits in the header. */}
        <p role="status" aria-live="polite" className="sr-only">
          {status}
        </p>

        {!isDefault && (
          <div className="mt-5 flex flex-wrap items-center gap-2 text-[0.85rem] text-muted">
            <span>Showing</span>
            {categoryLabel && <FilterChip label={categoryLabel} onRemove={() => setCategory("all")} removeLabel={`Remove ${categoryLabel} filter`} />}
            {term && <FilterChip label={`“${term}”`} onRemove={() => setSearch("")} removeLabel="Clear search" />}
            {!categoryLabel && !term && <span className="text-fg">all products</span>}
            <span aria-hidden className="text-faint">·</span>
            <span className="tabular">{productCount(results.length)}</span>
            <button
              type="button"
              onClick={reset}
              className="ml-1 rounded-full! font-medium text-fg underline decoration-tint/30 underline-offset-4 transition-colors hover:decoration-orange"
            >
              Clear all
            </button>
          </div>
        )}

        <div className="mt-10 min-h-[24rem] md:mt-12">
          {results.length > 0 ? (
            <ProductGrid products={results} />
          ) : (
            <EmptyResults
              query={query.query}
              categoryLabel={categoryLabel}
              onClearSearch={() => setSearch("")}
              onReset={reset}
            />
          )}
        </div>
      </Container>
    </section>
  );
}

function FilterChip({ label, onRemove, removeLabel }: { label: string; onRemove: () => void; removeLabel: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-accent-line bg-accent-soft py-1 pr-1 pl-3 text-[0.8rem] text-fg">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={removeLabel}
        className="flex size-6 items-center justify-center rounded-full! text-muted transition-colors hover:bg-tint/[0.08] hover:text-fg"
      >
        <X aria-hidden className="size-3.5" />
      </button>
    </span>
  );
}
