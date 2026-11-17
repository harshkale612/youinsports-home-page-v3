"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Menu, Search, ShoppingBag } from "lucide-react";
import { PRIMARY_LINKS, isSectionActive } from "@/components/navigation/links";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { STORE_NAV, WISHLIST_PATH } from "@/features/merchandise/lib/routes";
import { handleStoreLink } from "@/features/merchandise/lib/scroll";
import { LazyShopOverlays } from "@/features/merchandise/overlays/LazyShopOverlays";
import { StoreMenu } from "@/features/merchandise/nav/StoreMenu";
import { StoreSearch } from "@/features/merchandise/nav/StoreSearch";
import { LogoMark } from "@/features/merchandise/ui/LogoLabel";
import { BAR_ICON } from "@/features/merchandise/ui/styles";
import { useCartCount } from "@/stores/cartStore";
import { useWishlistCount } from "@/stores/wishlistStore";
import { useShopUi } from "@/stores/shopUiStore";
import { hydrateShopStores } from "@/stores/shopHydration";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * The top of every store page: a slim row with the rest of the site, then
 * the store's own bar.
 *
 * The site row ("Home · Products · Merchandise …", the same sections as the
 * site bar on every other page, Merchandise marked as here) scrolls away
 * with the page. The store bar below it stays: the official logo (which, as
 * everywhere on the site, goes home), the store's departments in the middle,
 * and search, saved items, the bag, the theme switch and the menu on the
 * right. Sticky, warm white (frosted) by day and night-navy after dark, with
 * a hairline once the page moves under it.
 *
 * Below `lg` the departments fold into the menu, which also lists the rest
 * of the site. Links that only change the collection's filter do it in place
 * on the store page.
 */
export function StoreHeader() {
  const [scrolled, setScrolled] = useState(false);
  const siteRowRef = useRef<HTMLElement>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const cartCount = useCartCount();
  const savedCount = useWishlistCount();
  const cartOpen = useShopUi((state) => state.cartOpen);
  const openCart = useShopUi((state) => state.openCart);

  useEffect(() => {
    hydrateShopStores();
  }, []);

  useEffect(() => {
    // The hairline appears once the site row has gone and the bar is pinned.
    function onScroll() {
      setScrolled(window.scrollY > (siteRowRef.current?.offsetHeight ?? 0) + 4);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function bag() {
    openCart();
    trackEvent("merch_cart_opened", { from: pathname });
  }

  return (
    <>
      <SiteRow ref={siteRowRef} pathname={pathname} />
      <header
        className={cn(
          // A store dialog hides the scrollbar; its width comes back as padding
          // so the bar's controls don't jump sideways.
          "sticky top-0 z-50 border-b bg-nav pr-[var(--scroll-lock-gap,0px)] backdrop-blur-xl backdrop-saturate-150 transition-[border-color] duration-300",
          scrolled ? "border-tint/10" : "border-transparent",
        )}
      >
        <div className="mx-auto grid h-14 max-w-[96rem] grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 md:px-10 lg:h-16 lg:grid-cols-[1fr_auto_1fr] lg:px-14">
          <Link href="/" aria-label="YouInSports home" className="justify-self-start rounded-[4px]!">
            <LogoMark priority decorative imageClassName="h-[2rem] lg:h-[2.4rem]" />
          </Link>

          <nav aria-label="Store" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-1.5">
              {STORE_NAV.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={(event) => {
                      trackEvent("merch_cta_clicked", { target: link.label, from: "header" });
                      handleStoreLink(event, link.href);
                    }}
                    className="block rounded-[4px]! px-3.5 py-2 text-[0.84rem] font-medium text-fg transition-colors duration-200 hover:bg-tint/[0.06]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-0.5 justify-self-end sm:gap-1">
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
              className={cn(BAR_ICON, "max-sm:hidden")}
            >
              <Heart className="size-[1.15rem]" strokeWidth={1.7} aria-hidden />
              <Count value={savedCount} tone="quiet" />
            </Link>

            <button
              type="button"
              onClick={bag}
              aria-label={cartCount > 0 ? `Open bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}` : "Open bag"}
              aria-expanded={cartOpen}
              aria-haspopup="dialog"
              className={BAR_ICON}
            >
              <ShoppingBag className="size-[1.15rem]" strokeWidth={1.7} aria-hidden />
              <Count value={cartCount} tone="bright" />
            </button>

            <ThemeToggle
              tooltipAlign="end"
              className="size-10 border-transparent text-fg hover:border-transparent hover:bg-tint/[0.06] max-lg:hidden"
            />

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              className={BAR_ICON}
            >
              <Menu className="size-[1.15rem]" strokeWidth={1.7} aria-hidden />
            </button>
          </div>
        </div>

        <StoreSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
        <StoreMenu
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          onOpenBag={() => {
            setMenuOpen(false);
            bag();
          }}
        />
        <LazyShopOverlays />
      </header>
    </>
  );
}

/**
 * The rest of the YouInSports site, in one quiet row above the store bar.
 * On phones it scrolls sideways (fading at the edge to say so), with Home
 * always first in view.
 */
function SiteRow({ pathname, ref }: { pathname: string; ref: React.Ref<HTMLElement> }) {
  return (
    <nav ref={ref} aria-label="YouInSports" className="border-b border-tint/10 bg-[var(--store-band)]">
      <div className="mx-auto max-w-[96rem] px-4 sm:px-6 md:px-10 lg:px-14">
        <ul
          className={cn(
            "hide-scrollbar -mx-4 flex h-9 items-stretch gap-6 overflow-x-auto px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 lg:gap-8",
            "[mask-image:linear-gradient(90deg,black_calc(100%-2.5rem),transparent)] md:[mask-image:none]",
          )}
        >
          {PRIMARY_LINKS.map((link) => {
            const current = isSectionActive(pathname, link.href);
            return (
              <li key={link.href} className="flex shrink-0">
                <Link
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "relative flex items-center rounded-[2px]! text-[0.75rem] whitespace-nowrap transition-colors duration-200",
                    current
                      ? "font-semibold text-fg after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[var(--store-orange)]"
                      : "font-medium text-muted hover:text-fg",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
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
