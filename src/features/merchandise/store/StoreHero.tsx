"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { MerchPhoto } from "@/types/merchandise";
import { CAMPAIGN_PHOTOS } from "@/data/merchandise/photos";
import { getProduct } from "@/data/merchandise/products";
import { formatPrice } from "@/features/merchandise/lib/catalog";
import { SECTION_IDS, productPath } from "@/features/merchandise/lib/routes";
import { handleSectionLink } from "@/features/merchandise/lib/scroll";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { StoreButtonLink } from "@/features/merchandise/ui/StoreButton";
import { TYPE } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const HEADLINE = ["Built for", "the game"];

/** `animation-delay` for one step of the entrance. */
const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

/**
 * The store's opening. The photographs take most of the width (a pair of
 * campaign portraits side by side from tablets up, one on phones), with the
 * copy on a solid Midnight Navy panel beside them rather than over them, so
 * the words stay crisp whatever picture is there and no gradient sits on the
 * photograph. On desktop the section is about four-fifths of the screen tall.
 *
 * Entrance: the page-coloured shutters lift off the photographs one after
 * the other while the headline rises line by line. It runs on CSS keyframes
 * (`store-*` in `globals.css`), so it plays from the server's HTML without
 * waiting for JavaScript; with reduced motion everything is simply there.
 */
export function StoreHero() {
  return (
    <section aria-labelledby="store-hero-title" className="relative">
      <div className="grid lg:h-[clamp(34rem,calc(80svh-1rem),54rem)] lg:grid-cols-12">
        <div className="grid md:grid-cols-2 lg:order-2 lg:col-span-7">
          <HeroPhoto photo={CAMPAIGN_PHOTOS.hero} index={0} priority />
          <HeroPhoto photo={CAMPAIGN_PHOTOS.heroSecondary} index={1} className="max-md:hidden" />
        </div>

        <div className="surface-navy relative flex flex-col justify-between gap-12 px-6 pt-10 pb-12 sm:px-10 md:pt-12 md:pb-14 lg:order-1 lg:col-span-5 lg:px-12 lg:pt-14 lg:pb-14 xl:px-16">
          <p className={cn(TYPE.eyebrow, "store-fade-up flex items-center gap-3 text-fg/80")} style={delay(0.1)}>
            <span aria-hidden className="h-0.5 w-6 bg-[var(--store-orange)]" />
            You In Sports — The Collection
          </p>

          <div>
            <h1 id="store-hero-title" className={cn(TYPE.hero, "text-fg")}>
              <span className="sr-only">Built for the game.</span>
              <span aria-hidden className="block">
                {HEADLINE.map((line, i) => (
                  // Bottom padding gives the letters room inside the clip; the
                  // negative margin takes it back out of the layout.
                  <span key={line} className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
                    <span className="store-rise block whitespace-nowrap" style={delay(0.2 + i * 0.1)}>
                      {line}
                      {i === HEADLINE.length - 1 && <span className="text-[var(--store-orange)]">.</span>}
                    </span>
                  </span>
                ))}
              </span>
            </h1>

            <p
              className="store-fade-up mt-6 max-w-[34ch] text-pretty text-[1.02rem] leading-relaxed text-muted md:mt-7 md:text-[1.1rem]"
              style={delay(0.55)}
            >
              Performance essentials. Everyday versatility. One sporting community.
            </p>

            <div className="store-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-10" style={delay(0.65)}>
              <StoreButtonLink
                href={`#${SECTION_IDS.shop}`}
                size="lg"
                className="sm:min-w-[13.5rem] lg:flex-1 xl:flex-none"
                onClick={(event) => {
                  trackEvent("merch_cta_clicked", { target: "shop-collection", from: "hero" });
                  handleSectionLink(event, SECTION_IDS.shop);
                }}
              >
                Shop the collection
              </StoreButtonLink>
              <StoreButtonLink
                href={`#${SECTION_IDS.categories}`}
                size="lg"
                variant="outline"
                className="sm:min-w-[13.5rem] lg:flex-1 xl:flex-none"
                onClick={(event) => {
                  trackEvent("merch_cta_clicked", { target: "explore-range", from: "hero" });
                  handleSectionLink(event, SECTION_IDS.categories);
                }}
              >
                Explore the range
              </StoreButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * One portrait: the shutter lifts, the photograph settles from a touch of
 * scale, and a small caption links straight to the piece it shows.
 */
function HeroPhoto({
  photo,
  index,
  priority = false,
  className,
}: {
  photo: MerchPhoto;
  index: number;
  priority?: boolean;
  className?: string;
}) {
  const product = photo.product ? getProduct(photo.product) : undefined;
  const start = 0.15 + index * 0.16;

  return (
    <div className={cn("relative aspect-[4/5] overflow-hidden lg:aspect-auto lg:h-full", className)}>
      <div className="store-settle absolute inset-0" style={delay(start)}>
        <MerchImage
          photo={photo}
          placeholder="lg"
          priority={priority}
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
          className="absolute inset-0"
        />
      </div>

      {/* The shutter: the page colour lifting off the frame. */}
      <div aria-hidden className="store-shutter absolute inset-0 bg-void" style={delay(start)} />

      {product && (
        <div className="store-fade-up absolute bottom-4 left-4 md:bottom-5 md:left-5" style={delay(1 + index * 0.12)}>
          <Link
            href={productPath(product.slug)}
            onClick={() => trackEvent("merch_product_viewed", { slug: product.slug, source: "hero" })}
            className="group/tag flex items-center gap-3 rounded-[4px]! bg-[#f7f7f5]/92 py-2 pr-3 pl-3.5 text-[#17191c] backdrop-blur-md transition-colors duration-300 hover:bg-[#f7f7f5]"
          >
            <span className="font-display text-[0.8rem] font-medium">{product.shortName}</span>
            <span className="tabular text-[0.8rem] text-[#4f545a]">{formatPrice(product.price)}</span>
            <ArrowRight
              aria-hidden
              className="size-3.5 transition-transform duration-300 group-hover/tag:translate-x-0.5"
            />
          </Link>
        </div>
      )}
    </div>
  );
}
