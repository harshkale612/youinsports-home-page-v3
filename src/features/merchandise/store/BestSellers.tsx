"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Primitives";
import { PRODUCTS } from "@/data/merchandise/products";
import { sortByRank } from "@/features/merchandise/lib/catalog";
import { SECTION_IDS, SHOP_ALL_PATH } from "@/features/merchandise/lib/routes";
import { handleSectionLink } from "@/features/merchandise/lib/scroll";
import { ProductCard } from "@/features/merchandise/ui/ProductCard";
import { ARROW_LINK, ARROW_LINK_ICON, ARROW_LINK_LINE, EASE, REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * The section's heading, as the brief asked for it. The store has no sales
 * yet, so nothing on the page backs "best sellers" up: the rail shows the
 * collection in its featured order. Confirm (or change) this before launch.
 */
const TITLE = "Best sellers";

const PRODUCTS_IN_ORDER = sortByRank(PRODUCTS);

const CARD_SIZES = "(min-width: 1024px) 23vw, (min-width: 768px) 30vw, (min-width: 640px) 42vw, 68vw";

/**
 * Product first, Tesla-style: the collection as one horizontal rail of
 * quiet cards, four across on desktop with the next one peeking in, a swipe
 * on phones. It lines up with the page's left margin and runs out to the
 * screen's right edge. The arrows page through it; Tab walks it card by card.
 */
export function BestSellers() {
  const railRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setEdges({ start: rail.scrollLeft <= 2, end: rail.scrollLeft >= max - 2 });
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    measure();
    rail.addEventListener("scroll", measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    return () => {
      rail.removeEventListener("scroll", measure);
      observer.disconnect();
    };
  }, [measure]);

  /** Pages by the cards that are fully in view. */
  function page(direction: 1 | -1) {
    const rail = railRef.current;
    const card = rail?.querySelector("li");
    if (!rail || !card) return;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    const perPage = Math.max(1, Math.floor((rail.clientWidth - parseFloat(getComputedStyle(rail).paddingLeft) * 2 + gap) / step));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({ left: direction * perPage * step, behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <section
      id={SECTION_IDS.bestSellers}
      aria-labelledby="best-sellers-title"
      className="scroll-mt-20 pb-[clamp(4.5rem,9vw,8.5rem)]"
    >
      <Container>
        <motion.div {...REVEAL} className="flex items-end justify-between gap-6">
          <div>
            <h2 id="best-sellers-title" className={TYPE.section}>
              {TITLE}
            </h2>
            <p className="mt-3 text-[1rem] text-muted md:text-[1.0625rem]">The essentials everyone moves in.</p>
          </div>
          <div className="flex shrink-0 items-center gap-6 pb-1">
            <Link
              href={SHOP_ALL_PATH}
              onClick={(event) => {
                trackEvent("merch_cta_clicked", { target: "shop-all", from: "best-sellers" });
                handleSectionLink(event, SECTION_IDS.shop);
              }}
              className={cn(ARROW_LINK, "max-sm:hidden")}
            >
              <span className={ARROW_LINK_LINE}>Shop all</span>
              <ArrowRight aria-hidden className={ARROW_LINK_ICON} />
            </Link>
            <div className="flex gap-2 max-md:hidden">
              <RailArrow direction={-1} disabled={edges.start} onClick={() => page(-1)} />
              <RailArrow direction={1} disabled={edges.end} onClick={() => page(1)} />
            </div>
          </div>
        </motion.div>
      </Container>

      <ul
        ref={railRef}
        aria-labelledby="best-sellers-title"
        className={cn(
          "hide-scrollbar mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain sm:gap-5 md:mt-10 lg:gap-6",
          // Line the first card up with the page's margin; let the rail run to the screen's edge.
          "px-[max(1.5rem,calc((100%-96rem)/2+1.5rem))] scroll-px-[max(1.5rem,calc((100%-96rem)/2+1.5rem))]",
          "md:px-[max(2.5rem,calc((100%-96rem)/2+2.5rem))] md:scroll-px-[max(2.5rem,calc((100%-96rem)/2+2.5rem))]",
          "lg:px-[max(3.5rem,calc((100%-96rem)/2+3.5rem))] lg:scroll-px-[max(3.5rem,calc((100%-96rem)/2+3.5rem))]",
        )}
      >
        {PRODUCTS_IN_ORDER.map((product, i) => (
          <motion.li
            key={product.slug}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.8, ease: EASE, delay: Math.min(i, 4) * 0.06 }}
            className="w-[68%] shrink-0 snap-start sm:w-[42%] md:w-[30.5%] lg:w-[calc((100%-4.5rem)/4)]"
          >
            <ProductCard product={product} source="best-sellers" sizes={CARD_SIZES} />
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

function RailArrow({ direction, disabled, onClick }: { direction: 1 | -1; disabled: boolean; onClick: () => void }) {
  const Icon = direction === 1 ? ChevronRight : ChevronLeft;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === 1 ? "Next products" : "Previous products"}
      className="flex size-10 items-center justify-center rounded-full! border border-tint/20 text-fg transition-[border-color,opacity] duration-300 hover:border-fg disabled:pointer-events-none disabled:opacity-30"
    >
      <Icon aria-hidden className="size-4" strokeWidth={1.8} />
    </button>
  );
}
