"use client";

import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/types/merchandise";
import { ProductCard } from "@/features/merchandise/ui/ProductCard";
import { EASE } from "@/features/merchandise/ui/styles";

/**
 * The collection grid — 2 columns on phones, 3 on tablets, 4 on desktops.
 *
 * When a filter changes, products that leave fade away while the rest glide
 * to their new places (`popLayout` takes leavers out of the flow at once, so
 * nothing waits for them). Reduced motion turns the moves into plain fades.
 * The first render isn't animated: the grid arrives with the page,
 * prerendered.
 */
export function ProductGrid({
  products,
  colorFor,
}: {
  products: Product[];
  /** The colour each card should show (the collection's colour filter), if any. */
  colorFor?: (product: Product) => string | null;
}) {
  return (
    <ul className="relative grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 md:gap-y-14 lg:gap-x-6 xl:grid-cols-4">
      <AnimatePresence mode="popLayout" initial={false}>
        {products.map((product) => (
          <motion.li
            key={product.slug}
            layout
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.45, ease: EASE, layout: { duration: 0.5, ease: EASE } }}
          >
            <ProductCard product={product} source="grid" colorId={colorFor?.(product) ?? null} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
