"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { CAMPAIGN_PHOTOS, getProductPhotos } from "@/data/merchandise/photos";
import { CATEGORIES, FEATURED_PRODUCTS, PRODUCTS } from "@/data/merchandise/products";
import { formatPrice } from "@/features/merchandise/lib/catalog";
import { SECTION_IDS, productPath } from "@/features/merchandise/lib/routes";
import { handleSectionLink } from "@/features/merchandise/lib/scroll";
import { LogoLabel } from "@/features/merchandise/ui/LogoLabel";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { EASE, TYPE } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * The headline's lines: stacked a word at a time on phones, "Wear your" over
 * "game." from tablets up, where the wider line fills the column. The last
 * line is always "game." in the logo's orange.
 */
const LINES_STACKED = ["Wear", "your", "game"];
const LINES_WIDE = ["Wear your", "game"];

/** Facts drawn from the catalogue itself, so they can never drift from it. */
const FACTS = [
  { value: String(PRODUCTS.length).padStart(2, "0"), label: "Essentials" },
  { value: String(CATEGORIES.length).padStart(2, "0"), label: "Categories" },
  { value: formatPrice(Math.min(...PRODUCTS.map((p) => p.price))), label: "Starting at" },
];

/** The product the campaign frame points to: the second featured piece, the hoodie. */
const SPOTLIGHT = FEATURED_PRODUCTS[1] ?? FEATURED_PRODUCTS[0];

/**
 * The store's opening: "Wear your game." set huge on the left, the campaign
 * photograph standing tall on the right.
 *
 * The words rise out of their own slots one after another, then the frame's
 * shutter lifts on the photograph (the placeholder until it arrives). Below
 * the copy, the collection in three numbers. With reduced motion everything
 * is simply there.
 */
export function StoreHero() {
  return (
    <section aria-labelledby="store-hero-title" className="relative isolate overflow-hidden pt-28 pb-20 md:pt-32 lg:pb-28">
      <Backdrop />

      <Container className="grid items-end gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7 lg:pb-2">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="flex flex-wrap items-center gap-x-4 gap-y-3"
          >
            <LogoLabel size="sm" decorative />
            <p className={cn(TYPE.eyebrow, "flex items-center gap-3 whitespace-nowrap")}>
              Official merchandise
              <span aria-hidden className="h-px w-6 bg-gradient-to-r from-orange to-transparent max-sm:hidden" />
              <span className="text-faint max-sm:hidden">Collection 01</span>
            </p>
          </motion.div>

          <h1 id="store-hero-title" className={cn(TYPE.hero, "mt-8")}>
            <span className="sr-only">Wear your game.</span>
            <HeadlineLines lines={LINES_STACKED} className="md:hidden" />
            <HeadlineLines lines={LINES_WIDE} className="hidden md:block" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.62 }}
            className={cn(TYPE.body, "mt-8 max-w-[34ch] md:text-[1.15rem]")}
          >
            More than merchandise. A statement of your passion for sports. Discover the official
            YouInSports collection.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.74 }}
            className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap"
          >
            <ButtonLink
              href={`#${SECTION_IDS.featured}`}
              size="lg"
              showArrow
              onClick={(event) => {
                trackEvent("merch_cta_clicked", { target: "explore-collection", from: "hero" });
                handleSectionLink(event, SECTION_IDS.featured);
              }}
            >
              Explore Collection
            </ButtonLink>
            <ButtonLink
              href={`#${SECTION_IDS.shop}`}
              size="lg"
              variant="secondary"
              onClick={(event) => {
                trackEvent("merch_cta_clicked", { target: "shop-now", from: "hero" });
                handleSectionLink(event, SECTION_IDS.shop);
              }}
            >
              Shop Now
            </ButtonLink>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 0.9 }}
            className="mt-12 grid max-w-xl grid-cols-3 border-t border-tint/[0.08] pt-6"
          >
            {FACTS.map((fact, i) => (
              <div key={fact.label} className={cn("flex flex-col-reverse gap-2", i > 0 && "border-l border-tint/[0.08] pl-4 sm:pl-6")}>
                <dt className={TYPE.label}>{fact.label}</dt>
                <dd className="tabular font-display text-[clamp(1.35rem,2.4vw,1.9rem)] leading-none font-semibold tracking-[-0.03em] text-fg">
                  {fact.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl shadow-[var(--shadow-card)]">
            <motion.div
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.8, ease: EASE, delay: 0.3 }}
            >
              <MerchImage
                photo={CAMPAIGN_PHOTOS.hero}
                placeholder="lg"
                ratio="4:5"
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[4/5]"
              />
            </motion.div>
            {/* The shutter: the page colour lifting off the frame. */}
            <motion.div
              aria-hidden
              initial={{ y: "0%" }}
              animate={{ y: "-101%" }}
              transition={{ duration: 1.15, ease: [0.77, 0, 0.18, 1], delay: 0.35 }}
              className="absolute inset-0 bg-void"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.25 }}
            className="absolute -bottom-6 left-4 max-w-[calc(100%-2rem)] sm:left-6"
          >
            <SpotlightTag />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/**
 * The headline, one clipped slot per line: each line rises out of its slot
 * after the one before. Decorative copy of the `<h1>`'s screen-reader text.
 */
function HeadlineLines({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <span aria-hidden className={cn("block", className)}>
      {lines.map((line, i) => {
        const last = i === lines.length - 1;
        return (
          // Bottom padding gives the letters room inside the clip; the
          // negative margin takes it back out of the layout.
          <span key={line} className="-mb-[0.06em] block overflow-hidden pb-[0.06em] whitespace-nowrap">
            <motion.span
              initial={{ y: "108%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.05, ease: EASE, delay: 0.22 + i * 0.09 }}
              className="block"
            >
              <span className={last ? "text-brand" : "text-fg"}>{line}</span>
              {last && <span className="text-accent">.</span>}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

/** A way straight from the campaign to one of its pieces, on its own solid chip. */
function SpotlightTag() {
  const { main } = getProductPhotos(SPOTLIGHT);
  return (
    <Link
      href={productPath(SPOTLIGHT.slug)}
      onClick={() => trackEvent("merch_cta_clicked", { target: SPOTLIGHT.slug, from: "hero-spotlight" })}
      className="group flex items-center gap-3 rounded-2xl! border border-tint/10 bg-popover p-2 pr-4 shadow-[var(--shadow-popover)] backdrop-blur-xl transition-[border-color] duration-300 hover:border-accent/50"
    >
      <MerchImage photo={main} placeholder="xs" sizes="48px" className="aspect-square w-12 shrink-0 rounded-xl" />
      <span className="min-w-0">
        <span className={cn(TYPE.label, "block")}>Featured</span>
        <span className="mt-1 block truncate font-display text-[0.92rem] font-semibold text-fg">
          {SPOTLIGHT.shortName}
        </span>
      </span>
      <span className={cn(TYPE.price, "ml-2 text-[0.92rem]")}>{formatPrice(SPOTLIGHT.price)}</span>
      <ArrowRight
        aria-hidden
        className="size-4 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-fg"
      />
    </Link>
  );
}

/** A faint dotted field and two soft stage lights — the site's own atmosphere, kept quiet. */
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(var(--dot-field-soft)_1px,transparent_1px)] [background-size:30px_30px] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_40%,black,transparent_75%)]" />
      <div className="absolute -top-40 right-[-12rem] size-[46rem] rounded-full bg-[radial-gradient(circle,rgb(var(--orange-rgb)/calc(0.16*var(--glow))),transparent_62%)]" />
      <div className="absolute top-[30%] -left-64 size-[40rem] rounded-full bg-[radial-gradient(circle,rgb(var(--accent-rgb)/calc(0.12*var(--glow))),transparent_62%)]" />
    </div>
  );
}
