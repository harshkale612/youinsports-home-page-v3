"use client";

import { useRef } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowRight, Heart, X } from "lucide-react";
import type { Product, WishlistItem } from "@/types/merchandise";
import { getProduct } from "@/data/merchandise/products";
import { getProductPhotos } from "@/data/merchandise/photos";
import { SiteNav } from "@/components/navigation/SiteNav";
import { Container } from "@/components/ui/Primitives";
import { Button, ButtonLink } from "@/components/ui/Button";
import { categoryLabel, formatPrice } from "@/features/merchandise/lib/catalog";
import { SHOP_ALL_PATH, STORE_PATH, productPath } from "@/features/merchandise/lib/routes";
import { usePurchase } from "@/features/merchandise/hooks/usePurchase";
import { Breadcrumbs } from "@/features/merchandise/ui/Breadcrumbs";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { ColorPicker, SizePicker } from "@/features/merchandise/ui/VariantPickers";
import { CARD_IMAGE_SIZES, EASE, ICON_BUTTON, REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { useWishlistStore } from "@/stores/wishlistStore";
import { useShopHydrated } from "@/stores/shopHydration";
import { useShopUi } from "@/stores/shopUiStore";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * Saved items: everything the shopper has hearted, newest first, each ready
 * to go into the bag with a colour and (where it applies) a size. Moving a
 * piece to the bag takes it off this list.
 *
 * The list lives in this browser (there are no accounts yet), so the page
 * waits for it to load rather than flashing "nothing saved".
 */
export function WishlistExperience() {
  const hydrated = useShopHydrated();
  const items = useWishlistStore((state) => state.items);
  const count = items.length;

  return (
    <MotionConfig reducedMotion="user">
      <SiteNav />

      <main className="relative overflow-x-clip pt-28 pb-[var(--section-y)] md:pt-32">
        <Container>
          <Breadcrumbs items={[{ label: "Merchandise", href: STORE_PATH }, { label: "Saved items" }]} />

          <motion.header
            {...REVEAL}
            className="mt-8 flex flex-wrap items-end justify-between gap-6 border-b border-tint/[0.08] pb-8 md:mt-10"
          >
            <div>
              <p className={TYPE.eyebrow}>Your wishlist</p>
              <h1 className={cn(TYPE.sectionSm, "mt-4")}>
                Saved items<span className="text-accent">.</span>
              </h1>
            </div>
            <div className="flex items-center gap-5 pb-1">
              {hydrated && count > 0 && (
                <p className="tabular text-[0.9rem] text-muted">
                  {count} {count === 1 ? "piece" : "pieces"} saved
                </p>
              )}
              <Link
                href={SHOP_ALL_PATH}
                className="group inline-flex items-center gap-2 rounded-full! font-display text-[0.7rem] font-semibold tracking-[0.18em] text-fg uppercase"
              >
                <span className="border-b border-orange/60 pb-0.5 transition-colors group-hover:border-orange">
                  Continue shopping
                </span>
                <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.header>

          <div className="mt-10 md:mt-12">
            {!hydrated ? (
              <SavedSkeleton />
            ) : count === 0 ? (
              <EmptyWishlist />
            ) : (
              <ul className="grid grid-cols-1 gap-x-6 gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <AnimatePresence initial={false} mode="popLayout">
                  {items.map((item) => {
                    const product = getProduct(item.slug);
                    return product ? <SavedProduct key={item.slug} item={item} product={product} /> : null;
                  })}
                </AnimatePresence>
              </ul>
            )}
          </div>
        </Container>
      </main>
    </MotionConfig>
  );
}

/** One saved piece, with what it needs to go into the bag. */
function SavedProduct({ item, product }: { item: WishlistItem; product: Product }) {
  const sizeFieldRef = useRef<HTMLDivElement>(null);
  const purchase = usePurchase(product, { initialColorId: item.colorId, sizeFieldRef });
  const remove = useWishlistStore((state) => state.remove);
  const announce = useShopUi((state) => state.announce);
  const { main } = getProductPhotos(product, purchase.colorId);
  const href = productPath(product.slug);

  function moveToBag() {
    if (!purchase.submit("wishlist")) return;
    remove(product.slug);
    trackEvent("merch_moved_to_cart", { slug: product.slug });
  }

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.22 } }}
      transition={{ duration: 0.45, ease: EASE }}
      className="flex flex-col"
    >
      <div className="relative">
        <Link href={href} tabIndex={-1} aria-hidden className="block rounded-2xl!">
          <MerchImage photo={main} sizes={CARD_IMAGE_SIZES} className="aspect-[4/5] rounded-2xl" />
        </Link>
        <button
          type="button"
          onClick={() => {
            remove(product.slug);
            announce(`Removed ${product.shortName} from your saved items.`);
            trackEvent("merch_wishlist_toggled", { slug: product.slug, saved: false, source: "wishlist-page" });
          }}
          aria-label={`Remove ${product.shortName} from saved items`}
          className={cn(ICON_BUTTON, "absolute top-3 right-3 size-9")}
        >
          <X aria-hidden className="size-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className={TYPE.label}>{categoryLabel(product.category)}</p>
        <h2 className="mt-2 font-display text-[1.05rem] leading-snug font-semibold tracking-[-0.01em] text-fg">
          <Link href={href} className="rounded-sm! transition-colors hover:text-orange-strong">
            <span className="sr-only">YouInSports </span>
            {product.shortName}
          </Link>
        </h2>
        <p className={cn(TYPE.price, "mt-1.5 text-[1rem]")}>{formatPrice(product.price)}</p>

        <div className="mt-5 space-y-5 border-t border-tint/[0.08] pt-5">
          <ColorPicker colors={product.colors} value={purchase.colorId} onChange={purchase.setColorId} />
          {purchase.needsSize && product.sizes && (
            <div ref={sizeFieldRef}>
              <SizePicker
                sizes={product.sizes}
                value={purchase.size}
                onChange={purchase.setSize}
                error={purchase.sizeError}
              />
            </div>
          )}
        </div>

        <div className="mt-auto pt-6">
          <Button className="w-full" onClick={moveToBag}>
            Move to bag
          </Button>
        </div>
      </div>
    </motion.li>
  );
}

function EmptyWishlist() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="flex flex-col items-center rounded-3xl border border-dashed border-tint/[0.12] px-6 py-20 text-center md:py-24"
    >
      <span className="flex size-16 items-center justify-center rounded-full border border-tint/10 bg-tile text-orange-strong shadow-[var(--shadow-tile)]">
        <Heart aria-hidden className="size-6" strokeWidth={1.6} />
      </span>
      <h2 className="mt-6 font-display text-[clamp(1.4rem,2.4vw,1.8rem)] font-semibold tracking-[-0.02em] text-fg">
        Nothing saved yet
      </h2>
      <p className="mt-3 max-w-[36ch] text-pretty text-[0.95rem] leading-relaxed text-muted">
        Tap the heart on any product to keep it here for later.
      </p>
      <ButtonLink href={SHOP_ALL_PATH} size="lg" showArrow className="mt-9">
        Shop the collection
      </ButtonLink>
    </motion.div>
  );
}

/** Card-shaped blocks for the moment before the saved list loads. */
function SavedSkeleton() {
  return (
    <div aria-hidden className="grid grid-cols-1 gap-x-6 gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {[0, 1, 2, 3].map((i) => (
        <div key={i}>
          <div className="aspect-[4/5] animate-pulse rounded-2xl bg-tint/[0.05]" />
          <div className="mt-4 h-3 w-1/3 animate-pulse rounded-full bg-tint/[0.05]" />
          <div className="mt-3 h-4 w-2/3 animate-pulse rounded-full bg-tint/[0.06]" />
        </div>
      ))}
    </div>
  );
}
