"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Heart, ShoppingBag } from "lucide-react";
import { STORE_PATH, WISHLIST_PATH } from "@/features/merchandise/lib/routes";
import { EASE } from "@/features/merchandise/ui/styles";
import { useCartCount } from "@/stores/cartStore";
import { useWishlistCount } from "@/stores/wishlistStore";
import { useShopUi } from "@/stores/shopUiStore";
import { hydrateShopStores } from "@/stores/shopHydration";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * The bag drawer, quick view and the store's live region. Client-only and
 * loaded after the page is interactive, so pages that never open the bag
 * don't wait for it.
 */
const ShopOverlays = dynamic(
  () => import("@/features/merchandise/overlays/ShopOverlays").then((mod) => mod.ShopOverlays),
  { ssr: false },
);

const CONTROL =
  "relative flex size-9 shrink-0 items-center justify-center rounded-full! border border-tint/10 text-muted transition-colors duration-300 hover:border-accent/60 hover:text-fg";

/**
 * The store's controls in the site bar: saved items and the bag.
 *
 * In the store both are always there. Elsewhere on the site the bag only
 * appears once something is in it, so the rest of the site's bar is unchanged
 * for anyone who hasn't shopped — and a returning shopper can still reach
 * their bag from any page.
 */
export function ShopNavControls() {
  const pathname = usePathname();
  const inStore = pathname === STORE_PATH || pathname.startsWith(`${STORE_PATH}/`);
  const cartCount = useCartCount();
  const savedCount = useWishlistCount();
  const cartOpen = useShopUi((state) => state.cartOpen);
  const openCart = useShopUi((state) => state.openCart);

  useEffect(() => {
    hydrateShopStores();
  }, []);

  const showBag = inStore || cartCount > 0;

  return (
    <>
      {inStore && (
        <Link
          href={WISHLIST_PATH}
          aria-label={savedCount > 0 ? `Saved items, ${savedCount}` : "Saved items"}
          aria-current={pathname === WISHLIST_PATH ? "page" : undefined}
          className={cn(CONTROL, pathname === WISHLIST_PATH && "border-accent/60 text-fg")}
        >
          <Heart className="size-4" aria-hidden />
          <CountBadge count={savedCount} tone="quiet" />
        </Link>
      )}

      <AnimatePresence initial={false}>
        {showBag && (
          <motion.span
            key="bag"
            initial={{ opacity: 0, width: 0, scale: 0.6 }}
            animate={{ opacity: 1, width: 36, scale: 1 }}
            exit={{ opacity: 0, width: 0, scale: 0.6 }}
            transition={{ duration: 0.4, ease: EASE }}
            // Off the store, narrow bars are already full (search, journey
            // "Join"); the bag stays reachable from the store itself there.
            className={cn("flex shrink-0 justify-center", !inStore && "max-[399px]:hidden")}
          >
            <button
              type="button"
              onClick={() => {
                openCart();
                trackEvent("merch_cart_opened", { from: pathname });
              }}
              aria-label={cartCount > 0 ? `Open bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}` : "Open bag"}
              aria-expanded={cartOpen}
              aria-haspopup="dialog"
              className={CONTROL}
            >
              <ShoppingBag className="size-4" aria-hidden />
              <CountBadge count={cartCount} tone="bright" />
            </button>
          </motion.span>
        )}
      </AnimatePresence>

      <ShopOverlays />
    </>
  );
}

/** The number on a control; it pops when it changes. */
function CountBadge({ count, tone }: { count: number; tone: "bright" | "quiet" }) {
  return (
    <AnimatePresence initial={false}>
      {count > 0 && (
        <motion.span
          key={count}
          aria-hidden
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0, transition: { duration: 0.15 } }}
          transition={{ type: "spring", stiffness: 520, damping: 24 }}
          className={cn(
            "tabular absolute -top-1.5 -right-1.5 flex h-[1.15rem] min-w-[1.15rem] items-center justify-center rounded-full px-1 font-display text-[0.6rem] leading-none font-bold",
            tone === "bright" ? "bg-brand-cta text-ink" : "border border-tint/15 bg-popover text-fg",
          )}
        >
          {count > 99 ? "99+" : count}
        </motion.span>
      )}
    </AnimatePresence>
  );
}
