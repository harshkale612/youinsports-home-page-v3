"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Search, ShoppingBag } from "lucide-react";
import { SiteNav } from "@/components/navigation/SiteNav";
import { getShopGroup } from "@/data/merchandise/collections";
import { STORE_NAV, STORE_PATH, WISHLIST_PATH } from "@/features/merchandise/lib/routes";
import { handleStoreLink } from "@/features/merchandise/lib/scroll";
import { LazyShopOverlays } from "@/features/merchandise/overlays/LazyShopOverlays";
import { StoreSearch } from "@/features/merchandise/nav/StoreSearch";
import { BAR_ICON } from "@/features/merchandise/ui/styles";
import { useCartCount } from "@/stores/cartStore";
import { useWishlistCount } from "@/stores/wishlistStore";
import { useShopUi } from "@/stores/shopUiStore";
import { hydrateShopStores } from "@/stores/shopHydration";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * The top of every store page: the site's main navbar, exactly as on every
 * other page (wordmark home, the site's sections with Merchandise marked,
 * the theme switch, the menu on phones), then the store's own bar under it.
 *
 * The main navbar scrolls away with the page; the store bar stays pinned:
 * "Merchandise" on the left, the departments in the middle (the one the
 * collection is filtered to is marked; a swipeable row on phones), and
 * search, saved items and the bag on the right. The bag and saved items
 * live here rather than in the main navbar, so they stay in reach.
 */
export function StoreHeader() {
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const cartCount = useCartCount();
  const savedCount = useWishlistCount();
  const cartOpen = useShopUi((state) => state.cartOpen);
  const openCart = useShopUi((state) => state.openCart);

  useEffect(() => {
    hydrateShopStores();
  }, []);

  return (
    <>
      <SiteNav position="static" shopControls={false} />

      <div
        // Under the main navbar's menu (z-50), which opens over it on phones.
        // A store dialog hides the scrollbar; its width comes back as padding
        // so the bar's controls don't jump sideways.
        className="sticky top-0 z-40 border-y border-tint/10 bg-nav pr-[var(--scroll-lock-gap,0px)] backdrop-blur-xl backdrop-saturate-150"
      >
        <div className="mx-auto flex h-14 max-w-[96rem] items-center gap-3 pl-4 sm:pl-6 md:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6 lg:px-14">
          <Link
            href={STORE_PATH}
            className="hidden justify-self-start rounded-[2px]! font-display text-[1.05rem] font-semibold tracking-[-0.015em] text-fg lg:block"
          >
            Merchandise
          </Link>

          <Suspense fallback={<Departments active={null} />}>
            <ActiveDepartments />
          </Suspense>

          <div className="flex shrink-0 items-center gap-0.5 pr-2 sm:pr-4 md:pr-0 lg:justify-self-end">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search the store"
              aria-haspopup="dialog"
              aria-expanded={searchOpen}
              className={BAR_ICON}
            >
              <Search className="size-[1.15rem]" strokeWidth={1.7} aria-hidden />
            </button>

            <Link
              href={WISHLIST_PATH}
              aria-label={savedCount > 0 ? `Saved items, ${savedCount}` : "Saved items"}
              aria-current={pathname === WISHLIST_PATH ? "page" : undefined}
              className={BAR_ICON}
            >
              <Heart className="size-[1.15rem]" strokeWidth={1.7} aria-hidden />
              <Count value={savedCount} tone="quiet" />
            </Link>

            <button
              type="button"
              onClick={() => {
                openCart();
                trackEvent("merch_cart_opened", { from: pathname });
              }}
              aria-label={cartCount > 0 ? `Open bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}` : "Open bag"}
              aria-expanded={cartOpen}
              aria-haspopup="dialog"
              className={BAR_ICON}
            >
              <ShoppingBag className="size-[1.15rem]" strokeWidth={1.7} aria-hidden />
              <Count value={cartCount} tone="bright" />
            </button>
          </div>
        </div>

        <StoreSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
        <LazyShopOverlays />
      </div>
    </>
  );
}

/**
 * The departments, with the one the collection is filtered to marked. Reads
 * the URL, so it renders inside Suspense; the fallback is the same row with
 * nothing marked, which is also what the server's HTML shows.
 */
function ActiveDepartments() {
  const pathname = usePathname();
  const params = useSearchParams();
  const category = pathname === STORE_PATH ? params.get("category") : null;
  return <Departments active={(category && getShopGroup(category)?.label) || null} />;
}

function Departments({ active }: { active: string | null }) {
  return (
    <nav aria-label="Store" className="min-w-0 flex-1 lg:flex-none">
      <ul
        className={cn(
          "hide-scrollbar -ml-3 flex items-center gap-0.5 overflow-x-auto xl:gap-1.5",
          // Phones: the row scrolls under the icons, fading out before them.
          "[mask-image:linear-gradient(90deg,black_calc(100%-2rem),transparent)] lg:ml-0 lg:overflow-visible lg:[mask-image:none]",
        )}
      >
        {STORE_NAV.map((link) => {
          const current = link.label === active;
          return (
            <li key={link.label} className="shrink-0">
              <Link
                href={link.href}
                aria-current={current ? "true" : undefined}
                onClick={(event) => {
                  trackEvent("merch_cta_clicked", { target: link.label, from: "store-bar" });
                  handleStoreLink(event, link.href);
                }}
                className={cn(
                  "block rounded-[4px]! px-3 py-1.5 text-[0.84rem] whitespace-nowrap transition-colors duration-200 lg:px-3.5",
                  current
                    ? "bg-tint/[0.08] font-semibold text-fg"
                    : "font-medium text-fg/75 hover:bg-tint/[0.05] hover:text-fg",
                )}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** The number on a control; it pops when it changes. */
function Count({ value, tone }: { value: number; tone: "bright" | "quiet" }) {
  return (
    <AnimatePresence initial={false}>
      {value > 0 && (
        <motion.span
          key={value}
          aria-hidden
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0, transition: { duration: 0.15 } }}
          transition={{ type: "spring", stiffness: 520, damping: 24 }}
          className={cn(
            "tabular absolute top-0.5 right-0.5 flex h-[1.05rem] min-w-[1.05rem] items-center justify-center rounded-full px-1 font-display text-[0.58rem] leading-none font-bold",
            tone === "bright" ? "bg-[var(--store-orange)] text-ink" : "bg-fg text-void",
          )}
        >
          {value > 99 ? "99+" : value}
        </motion.span>
      )}
    </AnimatePresence>
  );
}
