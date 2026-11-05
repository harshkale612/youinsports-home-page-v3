"use client";

import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/types/merchandise";
import { ProductCard } from "@/features/merchandise/ui/ProductCard";
import { EASE } from "@/features/merchandise/ui/styles";

/**
 * The collection grid — 2 columns on phones, 3 on tablets, 4 on desktops.
 *
 * When the filter changes, products that leave fade and shrink away while
 * the rest glide to their new places (`popLayout` takes leavers out of the
 * flow at once, so nothing waits for them). Reduced motion turns the moves
 * into plain fades. The first render isn't animated: the grid arrives with
 * the page, prerendered.
 */
export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="relative grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 md:gap-y-14 xl:grid-cols-4">
      <AnimatePresence mode="popLayout" initial={false}>
        {products.map((product) => (
          <motion.li
            key={product.slug}
            layout
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.22 } }}
            transition={{ duration: 0.45, ease: EASE, layout: { duration: 0.5, ease: EASE } }}
          >
            <ProductCard product={product} source="grid" />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
