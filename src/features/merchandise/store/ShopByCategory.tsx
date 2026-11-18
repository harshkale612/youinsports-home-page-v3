"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { CategoryTileId } from "@/types/merchandise";
import { Container } from "@/components/ui/Primitives";
import { PRODUCTS } from "@/data/merchandise/products";
import { CATEGORY_TILES } from "@/data/merchandise/collections";
import { matchesCategory, sortByRank } from "@/features/merchandise/lib/catalog";
import { SECTION_IDS, categoryPath } from "@/features/merchandise/lib/routes";
import { handleStoreLink } from "@/features/merchandise/lib/scroll";
import { EASE, REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * Each tile's colour block, dark and light in turn so the row (and the two
 * by two grid on phones) alternates. Fixed colours, the same in both themes,
 * like the store's other brand surfaces.
 */
const TONES: Record<CategoryTileId, string> = {
  apparel: "bg-[#0c2b3d] text-[#f7f7f5]",
  training: "bg-[#e3dccd] text-[#17191c]",
  accessories: "bg-[#17191c] text-[#f7f7f5]",
  all: "bg-[#eceae6] text-[#17191c]",
};

/** How many product names a tile lists before "and n more". */
const LISTED = 4;

/**
 * Four ways into the range, as colour blocks: the department's name set
 * large, the pieces in it listed by name, and a quiet "Shop now". Each opens
 * the collection below, filtered to its department ("Sports Essentials"
 * opens all of it). Four across on desktop, two by two on tablets and phones.
 */
export function ShopByCategory() {
  return (
    <section
      id={SECTION_IDS.categories}
      aria-labelledby="categories-title"
      className="scroll-mt-20 pb-[clamp(4.5rem,9vw,8.5rem)]"
    >
      <Container>
        <motion.h2 id="categories-title" {...REVEAL} className={TYPE.sectionSm}>
          Shop by category
        </motion.h2>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:mt-10 lg:grid-cols-4 lg:gap-6">
          {CATEGORY_TILES.map((tile, i) => {
            const href = categoryPath(tile.id);
            const pieces = sortByRank(PRODUCTS.filter((product) => matchesCategory(product, tile.id)));
            const words = tile.label.split(" ");
            const size = Math.min(15, 120 / Math.max(...words.map((word) => word.length)));
            return (
              <motion.li
                key={tile.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.07 }}
              >
                <Link
                  href={href}
                  onClick={(event) => {
                    trackEvent("merch_cta_clicked", { target: tile.id, from: "categories" });
                    handleStoreLink(event, href);
                  }}
                  className={cn("group/tile @container relative block aspect-[4/5] overflow-hidden rounded-[2px]!", TONES[tile.id])}
                >
                  {/* Container units on the tile's own padding would resolve
                      against the page, so the padding lives on this layer. */}
                  <span className="absolute inset-0 flex flex-col p-[7cqw]">
                    <span
                      className="font-display font-semibold tracking-[0.16em] uppercase opacity-70"
                      style={{ fontSize: "clamp(0.55rem, 3.4cqw, 0.75rem)" }}
                    >
                      {pieces.length} {pieces.length === 1 ? "piece" : "pieces"}
                    </span>

                    <span className="mt-auto flex flex-col">
                      <span
                        className="origin-bottom-left font-display font-bold uppercase leading-[0.9] tracking-[-0.03em] transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/tile:scale-[1.03]"
                        style={{ fontSize: `${size}cqw` }}
                      >
                        {words.map((word) => (
                          <span key={word} className="block whitespace-nowrap">
                            {word}
                          </span>
                        ))}
                      </span>

                      <span
                        className="mt-[4cqw] flex flex-col gap-[0.15em] leading-snug opacity-80"
                        style={{ fontSize: "clamp(0.66rem, 4.2cqw, 0.88rem)" }}
                      >
                        {pieces.slice(0, LISTED).map((product) => (
                          <span key={product.slug} className="truncate">
                            {product.shortName}
                          </span>
                        ))}
                        {pieces.length > LISTED && <span>and {pieces.length - LISTED} more</span>}
                      </span>

                      <span
                        className="mt-[5cqw] inline-flex items-center gap-1.5 border-t border-current/20 pt-[4cqw] font-display font-semibold tracking-[0.16em] uppercase"
                        style={{ fontSize: "clamp(0.55rem, 3.4cqw, 0.72rem)" }}
                      >
                        Shop now
                        <ArrowRight aria-hidden className="size-[1.1em] transition-transform duration-300 group-hover/tile:translate-x-1" />
                      </span>
                    </span>
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
