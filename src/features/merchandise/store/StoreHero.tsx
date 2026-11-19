"use client";

import { PRODUCTS } from "@/data/merchandise/products";
import { formatPrice } from "@/features/merchandise/lib/catalog";
import { SECTION_IDS } from "@/features/merchandise/lib/routes";
import { handleSectionLink } from "@/features/merchandise/lib/scroll";
import { HeroTagRail } from "@/features/merchandise/store/HeroTagRail";
import { StoreButtonLink } from "@/features/merchandise/ui/StoreButton";
import { TYPE } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const HEADLINE = ["Built for", "the game"];

/** The collection at a glance, counted from the catalogue so it stays true as it changes. */
const FACTS = [
  { value: String(PRODUCTS.length).padStart(2, "0"), label: "Pieces" },
  { value: formatPrice(Math.min(...PRODUCTS.map((product) => product.price))), label: "Starting at" },
  {
    value: String(new Set(PRODUCTS.flatMap((product) => product.colors.map((color) => color.id))).size).padStart(2, "0"),
    label: "Colourways",
  },
];

/** `animation-delay` for one step of the entrance. */
const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

/**
 * The store's opening: a lit stage with the lead pieces hanging on the right
 * as swing tags (see `HeroTagRail`), and the headline, the two ways in and
 * the collection at a glance on the left. On phones and tablets the tags come
 * first and the copy follows. On desktop the section fills the screen under
 * the navbars.
 *
 * The stage follows the theme: night is the page's navy-black with a pool of
 * blue light, day is warm white under a soft spotlight. It ends in the page
 * colour, so the hero runs into the page below.
 *
 * Entrance (CSS keyframes, `store-*` in `globals.css`, so it plays from the
 * server's HTML): the rule draws, the headline rises line by line, its full
 * stop pops in, the tags are lowered one by one and swing still. With reduced
 * motion everything is simply there.
 */
export function StoreHero() {
  return (
    <section aria-labelledby="store-hero-title" className="store-stage relative isolate overflow-clip">
      <div aria-hidden className="store-grain pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto grid max-w-[96rem] lg:min-h-[clamp(36rem,calc(100svh-8.4rem),56rem)] lg:grid-cols-12">
        <HeroTagRail className="h-[clamp(21rem,100vw,30rem)] md:h-[clamp(30rem,72vw,40rem)] lg:order-2 lg:col-span-7 lg:h-auto" />

        <div className="flex flex-col gap-10 px-6 pb-16 md:px-10 md:pb-20 lg:order-1 lg:col-span-5 lg:justify-between lg:py-12 lg:pr-0 lg:pl-14">
          <p className={cn(TYPE.eyebrow, "store-fade-up flex items-center gap-3 text-fg/80")} style={delay(0.05)}>
            <span aria-hidden className="store-draw h-0.5 w-6 bg-[var(--store-orange)]" style={delay(0.1)} />
            You In Sports — The Collection
          </p>

          <div className="-mt-4 lg:mt-0">
            <h1 id="store-hero-title" className={cn(TYPE.hero, "text-fg")}>
              <span className="sr-only">Built for the game.</span>
              <span aria-hidden className="block">
                {HEADLINE.map((line, i) => (
                  // Bottom padding gives the letters room inside the clip; the
                  // negative margin takes it back out of the layout.
                  <span key={line} className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
                    <span className="store-rise block whitespace-nowrap" style={delay(0.15 + i * 0.1)}>
                      {line}
                      {i === HEADLINE.length - 1 && (
                        <span className="store-pop inline-block origin-[50%_80%] text-[var(--store-orange)]" style={delay(0.75)}>
                          .
                        </span>
                      )}
                    </span>
                  </span>
                ))}
              </span>
            </h1>

            <p
              className="store-fade-up mt-6 max-w-[34ch] text-pretty text-[1.02rem] leading-relaxed text-muted md:mt-7 md:text-[1.1rem]"
              style={delay(0.45)}
            >
              Performance essentials. Everyday versatility. One sporting community.
            </p>

            <div className="store-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-10" style={delay(0.55)}>
              <StoreButtonLink
                href={`#${SECTION_IDS.shop}`}
                size="lg"
                showArrow
                className="sm:min-w-[13.5rem] lg:flex-1 lg:px-6 xl:flex-none"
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
                className="sm:min-w-[13.5rem] lg:flex-1 lg:px-6 xl:flex-none"
                onClick={(event) => {
                  trackEvent("merch_cta_clicked", { target: "explore-range", from: "hero" });
                  handleSectionLink(event, SECTION_IDS.categories);
                }}
              >
                Explore the range
              </StoreButtonLink>
            </div>
          </div>

          <dl
            className="store-fade-up grid max-w-[28rem] grid-cols-3 border-t border-tint/12 pt-5"
            style={delay(0.7)}
          >
            {FACTS.map((fact, i) => (
              <div key={fact.label} className={cn("flex flex-col-reverse gap-1.5", i > 0 && "border-l border-tint/12 pl-5")}>
                <dt className={TYPE.label}>{fact.label}</dt>
                <dd className="tabular font-display text-[1.45rem] leading-none font-semibold tracking-[-0.02em] text-fg md:text-[1.6rem]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
