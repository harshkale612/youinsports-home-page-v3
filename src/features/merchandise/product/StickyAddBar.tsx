"use client";

import { useEffect, useState, type RefObject } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/types/merchandise";
import { getProductPhotos } from "@/data/merchandise/photos";
import { formatPrice, variantLabel } from "@/features/merchandise/lib/catalog";
import type { Purchase } from "@/features/merchandise/hooks/usePurchase";
import { Button } from "@/components/ui/Button";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { EASE } from "@/features/merchandise/ui/styles";

/**
 * Phones and tablets: once the main "Add to bag" button has scrolled away, a
 * slim bar rises from the bottom with the same button — same choices, same
 * validation (no size yet takes you back up to the sizes). It steps aside
 * when the footer arrives, and never shows on desktop, where the panel is
 * sticky anyway.
 */
export function StickyAddBar({
  product,
  purchase,
  watchRef,
}: {
  product: Product;
  purchase: Purchase;
  /** The main add button; the bar shows while it's scrolled above the viewport. */
  watchRef: RefObject<HTMLElement | null>;
}) {
  const [visible, setVisible] = useState(false);
  const { main } = getProductPhotos(product, purchase.colorId);

  useEffect(() => {
    const target = watchRef.current;
    if (!target) return;
    const footer = document.querySelector("footer");
    let scrolledPast = false;
    let footerInView = false;
    const update = () => setVisible(scrolledPast && !footerInView);

    // The root reaches down without limit, so the button "intersects" for as
    // long as it hasn't gone off the top. A fast fling that jumps straight
    // past it still flips that state; with a plain viewport root it could
    // never intersect at all, and the bar would never appear.
    const buttonObserver = new IntersectionObserver(
      ([entry]) => {
        scrolledPast = !entry.isIntersecting;
        update();
      },
      { rootMargin: "0px 0px 100000px 0px" },
    );
    buttonObserver.observe(target);

    const footerObserver = new IntersectionObserver(([entry]) => {
      footerInView = entry.isIntersecting;
      update();
    });
    if (footer) footerObserver.observe(footer);

    return () => {
      buttonObserver.disconnect();
      footerObserver.disconnect();
    };
  }, [watchRef]);

  const variant = purchase.needsSize && !purchase.size ? "Choose a size" : variantLabel(purchase.color.name, purchase.size);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ duration: 0.45, ease: EASE }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--glass-border)] bg-nav px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[var(--shadow-popover)] backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto flex max-w-2xl items-center gap-3">
            <MerchImage photo={main} placeholder="xs" sizes="44px" className="aspect-[4/5] w-11 shrink-0 rounded-lg" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-[0.9rem] font-semibold text-fg">{product.shortName}</p>
              <p className="tabular truncate text-[0.76rem] text-muted">
                {formatPrice(product.price)} · {variant}
              </p>
            </div>
            <Button size="md" className="shrink-0" onClick={() => purchase.submit("sticky-bar")}>
              Add to bag
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
