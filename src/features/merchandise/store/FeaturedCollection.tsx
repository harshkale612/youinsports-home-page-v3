"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Container, SectionLabel } from "@/components/ui/Primitives";
import { CAMPAIGN_PHOTOS } from "@/data/merchandise/photos";
import { FEATURED_PRODUCTS } from "@/data/merchandise/products";
import { SECTION_IDS } from "@/features/merchandise/lib/routes";
import { handleSectionLink } from "@/features/merchandise/lib/scroll";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { ProductCard } from "@/features/merchandise/ui/ProductCard";
import { EASE, REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Four columns from `lg`, where each card takes a quarter; two below. */
const FEATURED_CARD_SIZES = "(min-width: 1024px) 22vw, 46vw";

/**
 * The featured edit: a tall collection photograph beside the four pieces it
 * introduces, in one bento grid. On desktop the photograph spans two columns
 * and both rows, so the cards and the picture end on the same line; below
 * that it leads the section at full width.
 *
 * The tile's words sit under the photograph, never on it, so they stay
 * legible whatever picture lands there.
 */
export function FeaturedCollection() {
  return (
    <section
      id={SECTION_IDS.featured}
      aria-labelledby="featured-title"
      className="relative scroll-mt-24 pb-[var(--section-y)]"
    >
      <Container>
        <motion.header {...REVEAL} className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="01">Featured collection</SectionLabel>
            <h2 id="featured-title" className={cn(TYPE.section, "mt-6")}>
              The essentials<span className="text-accent">.</span>
            </h2>
          </div>
          <div className="max-w-sm md:pb-2 md:text-right">
            <p className="text-pretty text-[0.95rem] leading-relaxed text-muted">
              Four pieces to build your kit around, from the first session of the week to the walk
              home after the last.
            </p>
            <a
              href={`#${SECTION_IDS.shop}`}
              onClick={(event) => {
                trackEvent("merch_cta_clicked", { target: "shop-all", from: "featured" });
                handleSectionLink(event, SECTION_IDS.shop);
              }}
              className="group mt-4 inline-flex items-center gap-2 font-display text-[0.7rem] font-semibold tracking-[0.18em] text-fg uppercase"
            >
              <span className="border-b border-orange/60 pb-0.5 transition-colors group-hover:border-orange">
                Shop all products
              </span>
              <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>
        </motion.header>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-16 md:gap-x-6 md:gap-y-14 lg:grid-cols-4">
          <CollectionTile />
          {FEATURED_PRODUCTS.map((product, i) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.08 + i * 0.07 }}
            >
              <ProductCard product={product} source="featured" sizes={FEATURED_CARD_SIZES} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** The collection's photograph and its caption. */
function CollectionTile() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, ease: EASE }}
      className="col-span-2 flex flex-col lg:row-span-2"
    >
      <MerchImage
        photo={CAMPAIGN_PHOTOS.featured}
        placeholder="lg"
        ratio="4:5"
        sizes="(min-width: 1024px) 46vw, 100vw"
        className="aspect-[4/3] rounded-3xl md:aspect-[16/9] lg:aspect-auto lg:min-h-[24rem] lg:flex-1"
      />
      <div className="flex items-end justify-between gap-6 pt-4">
        <div>
          <p className={TYPE.label}>Collection 01</p>
          <p className="mt-2 font-display text-[clamp(1.15rem,1.8vw,1.45rem)] leading-tight font-semibold tracking-[-0.02em] text-fg">
            Training essentials
          </p>
        </div>
        <a
          href={`#${SECTION_IDS.shop}`}
          onClick={(event) => {
            trackEvent("merch_cta_clicked", { target: "shop-collection", from: "featured-tile" });
            handleSectionLink(event, SECTION_IDS.shop);
          }}
          className="group inline-flex shrink-0 items-center gap-2 rounded-full! border border-tint/10 px-4 py-2.5 font-display text-[0.66rem] font-semibold tracking-[0.16em] text-fg uppercase transition-colors duration-300 hover:border-accent/60"
        >
          Shop the collection
          <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
        </a>
      </div>
    </motion.div>
  );
}
