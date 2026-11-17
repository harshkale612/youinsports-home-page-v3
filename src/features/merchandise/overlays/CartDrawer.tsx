"use client";

import { useMemo, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Heart, ShoppingBag } from "lucide-react";
import { StoreButton, StoreButtonLink } from "@/features/merchandise/ui/StoreButton";
import { CartLineItem } from "@/features/merchandise/cart/CartLineItem";
import { CartTotals, DemoStoreNote } from "@/features/merchandise/cart/CartTotals";
import { itemCount, variantLabel } from "@/features/merchandise/lib/catalog";
import { CHECKOUT_PATH, SECTION_IDS, SHOP_ALL_PATH, STORE_PATH, WISHLIST_PATH } from "@/features/merchandise/lib/routes";
import { scrollToSection } from "@/features/merchandise/lib/scroll";
import { DialogCloseButton, ShopDialog } from "@/features/merchandise/ui/ShopDialog";
import { EASE } from "@/features/merchandise/ui/styles";
import { cartSubtotal, resolveCartLines, useCartStore } from "@/stores/cartStore";
import { useWishlistCount } from "@/stores/wishlistStore";
import { useShopHydrated } from "@/stores/shopHydration";
import { useShopUi } from "@/stores/shopUiStore";
import { trackEvent } from "@/lib/analytics";

/**
 * The bag, sliding in from the right on any page. Opened from the bag button
 * in the site bar, and automatically whenever something is added.
 */
export function CartDrawer() {
  const open = useShopUi((state) => state.cartOpen);
  const close = useShopUi((state) => state.closeCart);

  return (
    <ShopDialog open={open} onDismiss={close} labelledBy="bag-title" describedBy="bag-count" variant="drawer">
      <BagPanel onClose={close} />
    </ShopDialog>
  );
}

function BagPanel({ onClose }: { onClose: () => void }) {
  const hydrated = useShopHydrated();
  const lines = useCartStore((state) => state.lines);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeLine = useCartStore((state) => state.remove);
  const lastAddedKey = useShopUi((state) => state.lastAddedKey);
  const announce = useShopUi((state) => state.announce);
  const savedCount = useWishlistCount();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  const items = useMemo(() => resolveCartLines(lines), [lines]);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = cartSubtotal(lines);

  function continueShopping() {
    onClose();
    // On the store page, glide to the collection; elsewhere, go there.
    if (pathname !== STORE_PATH || !scrollToSection(SECTION_IDS.shop)) router.push(SHOP_ALL_PATH);
  }

  return (
    <>
      <header className="flex items-center justify-between gap-4 border-b border-tint/[0.08] px-5 py-5 sm:px-7">
        <div>
          <h2
            id="bag-title"
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-[1.35rem] leading-none font-semibold tracking-[-0.02em] text-fg outline-none!"
          >
            Your bag
          </h2>
          <p id="bag-count" className="tabular mt-1.5 text-[0.82rem] text-muted">
            {hydrated ? itemCount(count) : "Loading…"}
          </p>
        </div>
        <DialogCloseButton onClick={onClose} label="Close bag" />
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 sm:px-7">
        {!hydrated ? (
          <BagSkeleton />
        ) : items.length === 0 ? (
          <EmptyBag savedCount={savedCount} onContinue={continueShopping} onClose={onClose} />
        ) : (
          <ul aria-label="Items in your bag">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <CartLineItem
                  key={item.line.key}
                  item={item}
                  justAdded={item.line.key === lastAddedKey}
                  onNavigate={onClose}
                  onQuantityChange={(quantity) => setQuantity(item.line.key, quantity)}
                  onRemove={() => {
                    removeLine(item.line.key);
                    announce(`Removed ${item.product.shortName}, ${variantLabel(item.color.name, item.line.size)}, from your bag.`);
                    trackEvent("merch_removed_from_cart", { slug: item.product.slug, from: "drawer" });
                    // The button that had focus is gone; keep focus in the bag.
                    headingRef.current?.focus();
                  }}
                />
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>

      <AnimatePresence initial={false}>
        {hydrated && items.length > 0 && (
          <motion.footer
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="border-t border-tint/[0.08] bg-dialog px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-7"
          >
            <CartTotals subtotal={subtotal} />
            <div className="mt-5 grid gap-2">
              <StoreButtonLink
                href={CHECKOUT_PATH}
                size="lg"
                showArrow
                className="w-full"
                onClick={() => {
                  trackEvent("merch_checkout_started", { source: "drawer", items: count, subtotal });
                  onClose();
                }}
              >
                Checkout
              </StoreButtonLink>
              <StoreButton variant="ghost" size="md" className="w-full" onClick={continueShopping}>
                Continue shopping
              </StoreButton>
            </div>
            <DemoStoreNote className="mt-3 text-center" />
          </motion.footer>
        )}
      </AnimatePresence>
    </>
  );
}

function EmptyBag({ savedCount, onContinue, onClose }: { savedCount: number; onContinue: () => void; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="flex min-h-full flex-col items-center justify-center py-16 text-center"
    >
      <span className="flex size-16 items-center justify-center rounded-full border border-tint/10 bg-tile text-faint shadow-[var(--shadow-tile)]">
        <ShoppingBag aria-hidden className="size-6" strokeWidth={1.6} />
      </span>
      <p className="mt-6 font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-fg">Your bag is empty</p>
      <p className="mt-2 max-w-[30ch] text-pretty text-[0.9rem] leading-relaxed text-muted">
        Find something to train in, travel in and wear with pride.
      </p>
      <div className="mt-8 flex w-full max-w-xs flex-col gap-2.5">
        <StoreButton size="lg" showArrow onClick={onContinue} className="w-full">
          Continue shopping
        </StoreButton>
        {savedCount > 0 && (
          <StoreButtonLink href={WISHLIST_PATH} variant="outline" size="md" onClick={onClose} className="w-full">
            <Heart aria-hidden className="size-3.5" />
            View saved items ({savedCount})
          </StoreButtonLink>
        )}
      </div>
    </motion.div>
  );
}

/** Shown for the instant before the saved bag loads — never a false "empty". */
function BagSkeleton() {
  return (
    <div aria-hidden className="space-y-5 py-5">
      {[0, 1].map((i) => (
        <div key={i} className="flex gap-4">
          <div className="aspect-[4/5] w-20 animate-pulse bg-tint/[0.06]" />
          <div className="flex-1 space-y-2.5 pt-1">
            <div className="h-3.5 w-2/3 animate-pulse rounded-full bg-tint/[0.06]" />
            <div className="h-3 w-1/3 animate-pulse rounded-full bg-tint/[0.05]" />
          </div>
        </div>
      ))}
    </div>
  );
}
