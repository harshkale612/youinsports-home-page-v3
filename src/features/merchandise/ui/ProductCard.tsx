"use client";

import Link from "next/link";
import { Eye, Plus, ShoppingBag } from "lucide-react";
import type { Product } from "@/types/merchandise";
import { getProductPhotos } from "@/data/merchandise/photos";
import { categoryLabel, formatPrice } from "@/features/merchandise/lib/catalog";
import { productPath } from "@/features/merchandise/lib/routes";
import { useAddToCart } from "@/features/merchandise/hooks/useShopActions";
import { useShopUi } from "@/stores/shopUiStore";
import { trackEvent } from "@/lib/analytics";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { WishlistButton } from "@/features/merchandise/ui/WishlistButton";
import { SwatchDots } from "@/features/merchandise/ui/VariantPickers";
import { CARD_IMAGE_SIZES, TYPE } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

const BADGE_TONE: Record<NonNullable<Product["badge"]>, string> = {
  New: "text-orange-strong",
  Essential: "text-accent-strong",
};

/**
 * A product in a grid: photo, name, category, colours and price.
 *
 * The whole card is one link to the product page (the name's link stretches
 * over it), with the heart and the quick actions sitting above it as their
 * own buttons. With a mouse, hovering lifts the photo a touch and slides the
 * quick actions up; on touch screens a small "+" stays visible instead.
 */
export function ProductCard({
  product,
  sizes = CARD_IMAGE_SIZES,
  headingLevel = "h3",
  source = "grid",
  className,
}: {
  product: Product;
  sizes?: string;
  headingLevel?: "h2" | "h3" | "h4";
  /** Where the card is, for analytics ("featured", "grid", "related"…). */
  source?: string;
  className?: string;
}) {
  const Heading = headingLevel;
  const { main } = getProductPhotos(product);
  const openQuickView = useShopUi((state) => state.openQuickView);
  const addToCart = useAddToCart();
  const oneSize = !product.sizes;

  function quickView() {
    openQuickView(product.slug);
    trackEvent("merch_quick_view_opened", { slug: product.slug, source });
  }

  return (
    <article
      className={cn(
        "group/card relative flex flex-col rounded-2xl",
        // The card's single focus ring, drawn when its link has keyboard focus.
        "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent",
        className,
      )}
    >
      {/* Not a stacking context, so the buttons' z-10 lifts them above the
          name link's stretched ::after (z-0), which covers the whole card. */}
      <div className="relative">
        <MerchImage
          photo={main}
          sizes={sizes}
          className="aspect-[4/5] rounded-2xl"
          mediaClassName="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:scale-[1.035]"
        />

        {product.badge && (
          <span
            className={cn(
              "pointer-events-none absolute top-3 left-3 z-10 rounded-full border border-tint/10 bg-pill px-2.5 py-1 font-display text-[0.56rem] font-semibold tracking-[0.2em] uppercase shadow-[var(--shadow-float)] backdrop-blur-md",
              BADGE_TONE[product.badge],
            )}
          >
            {product.badge}
          </span>
        )}

        <WishlistButton product={product} source={source} size="sm" className="absolute top-3 right-3 z-10" />

        {/* Quick actions: slide up on hover / keyboard focus where there is a mouse. */}
        <div className="absolute inset-x-3 bottom-3 z-10 hidden gap-2 [@media(hover:hover)]:flex [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:transition-[opacity,translate] [@media(hover:hover)]:duration-500 [@media(hover:hover)]:ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)]:group-focus-within/card:translate-y-0 [@media(hover:hover)]:group-focus-within/card:opacity-100 [@media(hover:hover)]:group-hover/card:translate-y-0 [@media(hover:hover)]:group-hover/card:opacity-100">
          <button
            type="button"
            onClick={quickView}
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full! border border-tint/10 bg-control font-display text-[0.64rem] font-semibold tracking-[0.16em] text-fg uppercase shadow-[var(--shadow-float)] backdrop-blur-md transition-colors duration-300 hover:border-accent/60"
          >
            <Eye className="size-3.5" aria-hidden />
            Quick view
            <span className="sr-only">: {product.shortName}</span>
          </button>
          {oneSize && (
            <button
              type="button"
              onClick={() => addToCart(product, { colorId: product.colors[0].id, size: null, source })}
              aria-label={`Add ${product.shortName} to bag`}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-full! bg-brand-cta text-ink transition-transform duration-300 active:scale-95"
            >
              <ShoppingBag className="size-4" aria-hidden />
            </button>
          )}
        </div>

        {/* Touch screens: no hover, so a persistent way into quick view. */}
        <button
          type="button"
          onClick={quickView}
          aria-label={`Quick view: ${product.shortName}`}
          className="absolute right-3 bottom-3 z-10 flex size-9 items-center justify-center rounded-full! border border-tint/10 bg-control text-fg shadow-[var(--shadow-float)] backdrop-blur-md [@media(hover:hover)]:hidden"
        >
          <Plus className="size-4" aria-hidden />
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-center justify-between gap-3">
          <p className={TYPE.label}>{categoryLabel(product.category)}</p>
          <SwatchDots colors={product.colors} />
        </div>
        <Heading className="mt-2 font-display text-[0.98rem] leading-snug font-semibold tracking-[-0.01em] text-fg sm:text-[1.05rem]">
          <Link
            href={productPath(product.slug)}
            onClick={() => trackEvent("merch_product_viewed", { slug: product.slug, source })}
            className="outline-none! after:absolute after:inset-0 after:z-0 after:rounded-2xl"
          >
            <span className="sr-only">YouInSports </span>
            {product.shortName}
          </Link>
        </Heading>
        <p className="mt-1 line-clamp-2 text-[0.82rem] leading-relaxed text-faint max-sm:hidden">{product.summary}</p>
        <p className={cn(TYPE.price, "mt-2 text-[0.98rem]")}>{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
