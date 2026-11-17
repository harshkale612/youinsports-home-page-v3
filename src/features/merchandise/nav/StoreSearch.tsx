"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { PRODUCTS } from "@/data/merchandise/products";
import { getProductPhotos } from "@/data/merchandise/photos";
import { SHOP_GROUPS } from "@/data/merchandise/collections";
import {
  DEFAULT_QUERY,
  MAX_QUERY_LENGTH,
  formatPrice,
  productCount,
  queryProducts,
  sortByRank,
} from "@/features/merchandise/lib/catalog";
import { STORE_PATH, categoryPath, productPath, searchPath } from "@/features/merchandise/lib/routes";
import { goToStoreSection } from "@/features/merchandise/lib/scroll";
import { DialogCloseButton, ShopDialog } from "@/features/merchandise/ui/ShopDialog";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { ARROW_LINK, ARROW_LINK_ICON, ARROW_LINK_LINE, TYPE } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** How many matches the sheet previews before "See all". */
const PREVIEW = 4;

/** Before anything is typed: the four pieces the collection leads with. */
const SUGGESTED = sortByRank(PRODUCTS).slice(0, PREVIEW);

/**
 * The store's search: a sheet that drops from the top of the page. Matches
 * appear as you type (the same matching as the collection's own search);
 * Enter, or "See all", opens the collection filtered to the words. Before
 * anything is typed it offers the departments and the leading pieces.
 */
export function StoreSearch({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <ShopDialog open={open} onDismiss={onClose} labelledBy="store-search-title" variant="top">
      <SearchPanel onClose={onClose} />
    </ShopDialog>
  );
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const [term, setTerm] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const query = term.trim();
  const results = useMemo(
    () => (query ? queryProducts(PRODUCTS, { ...DEFAULT_QUERY, query }) : []),
    [query],
  );

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  /** Opens the collection filtered to the words: in place on the store page, by navigation elsewhere. */
  function showAll() {
    const href = searchPath(query);
    trackEvent("merch_searched", { query, results: results.length, from: "header" });
    onClose();
    if (pathname === STORE_PATH) goToStoreSection(href);
    else router.push(href);
  }

  const shown = query ? results.slice(0, PREVIEW) : SUGGESTED;

  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
      <div className="mx-auto max-w-[96rem] px-4 pt-3 pb-8 sm:px-6 md:px-10 md:pt-5 md:pb-12 lg:px-14">
        <h2 id="store-search-title" className="sr-only">
          Search the store
        </h2>
        <form
          role="search"
          aria-label="Products"
          onSubmit={(event) => {
            event.preventDefault();
            showAll();
          }}
          className="flex items-center gap-3 border-b border-tint/20 pb-3 transition-colors focus-within:border-fg md:gap-4"
        >
          <Search aria-hidden className="size-5 shrink-0 text-muted md:size-6" strokeWidth={1.6} />
          <label htmlFor="store-search" className="sr-only">
            Search products
          </label>
          <input
            ref={inputRef}
            id="store-search"
            type="search"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="Search tees, hoodies, bottles…"
            autoComplete="off"
            enterKeyHint="search"
            maxLength={MAX_QUERY_LENGTH}
            className="h-12 min-w-0 flex-1 bg-transparent font-display text-[1.35rem] font-medium tracking-[-0.01em] text-fg outline-none! placeholder:text-faint md:h-14 md:text-[1.75rem] [&::-webkit-search-cancel-button]:hidden"
          />
          {term && (
            <button
              type="button"
              onClick={() => {
                setTerm("");
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="flex size-9 shrink-0 items-center justify-center rounded-full! text-muted transition-colors hover:bg-tint/[0.06] hover:text-fg"
            >
              <X aria-hidden className="size-4" />
            </button>
          )}
          <DialogCloseButton onClick={onClose} label="Close search" />
        </form>

        <p role="status" aria-live="polite" className="sr-only">
          {query ? (results.length ? `${productCount(results.length)} found.` : `No products match “${query}”.`) : ""}
        </p>

        <div className="mt-6 grid gap-8 md:mt-8 lg:grid-cols-12 lg:gap-12">
          {!query && (
            <div className="lg:col-span-3">
              <p className={TYPE.label}>Shop by department</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 lg:flex-col">
                {SHOP_GROUPS.map((group) => (
                  <li key={group.id}>
                    <Link
                      href={categoryPath(group.id)}
                      onClick={(event) => {
                        onClose();
                        if (pathname === STORE_PATH) {
                          event.preventDefault();
                          goToStoreSection(categoryPath(group.id));
                        }
                      }}
                      className="inline-block rounded-[2px]! py-1.5 font-display text-[1.05rem] font-medium text-fg transition-colors hover:text-muted"
                    >
                      {group.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className={cn(query ? "lg:col-span-12" : "lg:col-span-9")}>
            <div className="flex items-baseline justify-between gap-4">
              <p className={TYPE.label}>{query ? (results.length ? "Products" : "No matches") : "Popular right now"}</p>
              {query && results.length > PREVIEW && (
                <button type="button" onClick={showAll} className={ARROW_LINK}>
                  <span className={ARROW_LINK_LINE}>See all {results.length}</span>
                  <ArrowRight aria-hidden className={ARROW_LINK_ICON} />
                </button>
              )}
            </div>

            {query && results.length === 0 ? (
              <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-muted">
                Nothing matches &ldquo;{query}&rdquo;. Try a broader word like &ldquo;tee&rdquo; or &ldquo;bag&rdquo;, or{" "}
                <button type="button" onClick={showAll} className="font-medium text-fg underline underline-offset-4">
                  browse the whole collection
                </button>
                .
              </p>
            ) : (
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 md:gap-x-6">
                {shown.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={productPath(product.slug)}
                      onClick={() => {
                        trackEvent("merch_product_viewed", { slug: product.slug, source: "search" });
                        onClose();
                      }}
                      className="group/result block rounded-[2px]!"
                    >
                      <MerchImage
                        photo={getProductPhotos(product).main}
                        sizes="(min-width: 1024px) 18vw, (min-width: 640px) 22vw, 44vw"
                        className="aspect-[4/5]"
                        mediaClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/result:scale-[1.03]"
                      />
                      <span className={cn(TYPE.name, "mt-3 block")}>{product.shortName}</span>
                      <span className={cn(TYPE.price, "mt-0.5 block text-[0.88rem] text-muted")}>
                        {formatPrice(product.price)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
