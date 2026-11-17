"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Primitives";
import { CATEGORY_TILES } from "@/data/merchandise/collections";
import { CATEGORY_PHOTOS } from "@/data/merchandise/photos";
import { SECTION_IDS, categoryPath } from "@/features/merchandise/lib/routes";
import { handleStoreLink } from "@/features/merchandise/lib/scroll";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { ARROW_LINK_ICON, ARROW_LINK_LINE, EASE, REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * Four ways into the range: a large photograph and a name each, with a quiet
 * "Shop now". Each opens the collection below, filtered to its department
 * ("Sports Essentials" opens all of it). Four across on desktop, two by two
 * on tablets and phones, so no photograph is squeezed.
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

        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:mt-10 lg:grid-cols-4 lg:gap-x-6">
          {CATEGORY_TILES.map((tile, i) => {
            const href = categoryPath(tile.id);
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
                  className="group/tile block rounded-[2px]!"
                >
                  <MerchImage
                    photo={CATEGORY_PHOTOS[tile.id]}
                    sizes="(min-width: 1024px) 23vw, 48vw"
                    className="aspect-[4/5]"
                    mediaClassName="transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/tile:scale-[1.03]"
                  />
                  <span className="mt-4 flex flex-col items-start gap-2">
                    <span className="font-display text-[1.02rem] font-semibold tracking-[-0.01em] text-fg md:text-[1.12rem]">
                      {tile.label}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 font-display text-[0.66rem] font-semibold tracking-[0.16em] text-muted uppercase transition-colors duration-300 group-hover/tile:text-fg",
                      )}
                    >
                      <span className={cn(ARROW_LINK_LINE, "group-hover/tile:decoration-current")}>Shop now</span>
                      <ArrowRight aria-hidden className={cn(ARROW_LINK_ICON, "size-3 group-hover/tile:translate-x-1")} />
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
