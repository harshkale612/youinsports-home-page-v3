"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { Product } from "@/types/merchandise";
import { getColor } from "@/data/merchandise/products";
import { getHoverPhoto, getProductPhotos } from "@/data/merchandise/photos";
import { formatPrice } from "@/features/merchandise/lib/catalog";
import { productPath } from "@/features/merchandise/lib/routes";
import { useAddToCart } from "@/features/merchandise/hooks/useShopActions";
import { useShopUi } from "@/stores/shopUiStore";
import { trackEvent } from "@/lib/analytics";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { WishlistButton } from "@/features/merchandise/ui/WishlistButton";
import { SwatchDots } from "@/features/merchandise/ui/VariantPickers";
import { CARD_IMAGE_SIZES, TYPE } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

/** The quick-add tray sits on the photograph, whose grey is the same in both themes. */
const TRAY_BUTTON =
  "flex h-9 items-center justify-center rounded-[3px]! font-display text-[0.7rem] font-semibold text-[#17191c] transition-colors duration-200 hover:bg-[#17191c] hover:text-[#f7f7f5]";

/**
 * A product in a grid or rail: photograph, name, price and colours.
 *
 * The whole card is one link to the product page (the name's link stretches
 * over it); the heart and the quick-add controls sit above it as their own
 * buttons. With a mouse, hovering eases the photo in a touch, cross-fades to
 * the product's other genuine view (on model, back or side) and raises a
 * quick-add tray: one tap on a size puts it in the bag. Touch screens get a
 * small "+" that opens quick view instead.
 *
 * `colorId` is the colour the shopper is browsing (the collection's colour
 * filter): quick add uses it and its swatch is marked.
 */
export function ProductCard({
  product,
  sizes = CARD_IMAGE_SIZES,
  headingLevel = "h3",
  source = "grid",
  colorId = null,
  className,
}: {
  product: Product;
  sizes?: string;
  headingLevel?: "h2" | "h3" | "h4";
  /** Where the card is, for analytics ("best-sellers", "grid", "related"…). */
  source?: string;
  colorId?: string | null;
  className?: string;
}) {
  const Heading = headingLevel;
  const color = getColor(product, colorId);
  const { main } = getProductPhotos(product, color.id);
  const hover = getHoverPhoto(product);
  // The second photo loads on the first hover, so phones never fetch it.
  const [hoverReady, setHoverReady] = useState(false);
  const openQuickView = useShopUi((state) => state.openQuickView);
  const addToCart = useAddToCart();

  function quickView() {
    openQuickView(product.slug);
    trackEvent("merch_quick_view_opened", { slug: product.slug, source });
  }

  function quickAdd(size: string | null) {
    addToCart(product, { colorId: color.id, size, source: `${source}-quick-add` });
  }

  return (
    <article
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHoverReady(true);
      }}
      className={cn(
        "group/card relative flex flex-col",
        // The card's single focus ring, drawn when its link has keyboard focus.
        "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent",
        className,
      )}
    >
      {/* Not a stacking context, so the controls' z-10 lifts them above the
          name link's stretched ::after (z-0), which covers the whole card. */}
      <div className="relative">
        <div className="relative aspect-[4/5] overflow-hidden bg-[var(--store-photo)]">
          <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:scale-[1.03]">
            <MerchImage photo={main} sizes={sizes} className="absolute inset-0" />
            {hover?.src && hoverReady && (
              <Image
                src={hover.src}
                alt=""
                aria-hidden
                fill
                sizes={sizes}
                style={hover.position ? { objectPosition: hover.position } : undefined}
                className="object-cover opacity-0 transition-opacity duration-500 ease-out group-hover/card:opacity-100"
              />
            )}
          </div>
        </div>

        <WishlistButton product={product} colorId={color.id} source={source} appearance="bare" className="absolute top-1.5 right-1.5 z-10" />

        {/* Quick add, where there is a mouse: rises on hover or keyboard focus. */}
        <div
          className={cn(
            "absolute inset-x-2 bottom-2 z-10 hidden rounded-[4px] bg-[#f7f7f5]/95 p-1.5 shadow-[0_8px_24px_-12px_rgb(23_25_28/0.35)] backdrop-blur-md",
            "translate-y-2 opacity-0 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            "group-focus-within/card:translate-y-0 group-focus-within/card:opacity-100 group-hover/card:translate-y-0 group-hover/card:opacity-100",
            "[@media(hover:hover)]:block",
          )}
        >
          {product.sizes ? (
            <div role="group" aria-label={`Quick add ${product.shortName} in ${color.name}: choose a size`}>
              <p aria-hidden className="truncate px-1.5 pt-0.5 pb-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-[#4f545a] uppercase">
                Quick add · {color.name}
              </p>
              <div className="grid gap-0.5" style={{ gridTemplateColumns: `repeat(${product.sizes.length}, minmax(0, 1fr))` }}>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => quickAdd(size)}
                    aria-label={`Add ${product.shortName}, ${color.name}, size ${size} to bag`}
                    className={TRAY_BUTTON}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => quickAdd(null)}
              aria-label={`Add ${product.shortName}, ${color.name}, to bag`}
              className={cn(TRAY_BUTTON, "w-full tracking-[0.16em] uppercase")}
            >
              Add to bag
            </button>
          )}
        </div>

        {/* Touch screens: no hover, so a persistent way into quick view. */}
        <button
          type="button"
          onClick={quickView}
          aria-label={`Quick add: ${product.shortName}`}
          className="absolute right-2 bottom-2 z-10 flex size-10 items-center justify-center rounded-full! bg-[#f7f7f5]/92 text-[#17191c] backdrop-blur-md transition-transform active:scale-90 [@media(hover:hover)]:hidden"
        >
          <Plus className="size-4" aria-hidden />
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-3.5">
        {/* The badge's line is kept even when there is none, so names and
            prices line up along a row. */}
        <p
          aria-hidden={!product.badge}
          className={cn(
            "mb-1 h-[1.1rem] font-display text-[0.62rem] leading-[1.1rem] font-semibold tracking-[0.18em] uppercase",
            product.badge === "New" ? "text-orange" : "text-muted",
          )}
        >
          {product.badge}
        </p>
        <Heading className={TYPE.name}>
          <Link
            href={productPath(product.slug)}
            onClick={() => trackEvent("merch_product_viewed", { slug: product.slug, source })}
            className="outline-none! after:absolute after:inset-0 after:z-0"
          >
            <span className="sr-only">YouInSports </span>
            {product.shortName}
          </Link>
        </Heading>
        <p className={cn(TYPE.price, "mt-1 text-[0.9rem] text-muted")}>{formatPrice(product.price)}</p>
        <SwatchDots colors={product.colors} active={colorId ? color.id : null} className="mt-2.5" />
      </div>
    </article>
  );
}
