"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/types/merchandise";
import { PRODUCTS } from "@/data/merchandise/products";
import { Container } from "@/components/ui/Primitives";
import { getRelatedProducts } from "@/features/merchandise/lib/catalog";
import { SHOP_ALL_PATH } from "@/features/merchandise/lib/routes";
import { ProductCard } from "@/features/merchandise/ui/ProductCard";
import { ARROW_LINK, ARROW_LINK_ICON, ARROW_LINK_LINE, EASE, REVEAL, TYPE } from "@/features/merchandise/ui/styles";

/** Four more pieces: the same category first, then the rest of the collection. */
export function RelatedProducts({ product }: { product: Product }) {
  const related = getRelatedProducts(PRODUCTS, product, 4);

  return (
    <section aria-labelledby="related-title" className="py-[clamp(5rem,10vw,8.5rem)]">
      <Container>
        <motion.div {...REVEAL} className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="related-title" className={TYPE.sectionSm}>
            You may also like
          </h2>
          <Link href={SHOP_ALL_PATH} className={ARROW_LINK}>
            <span className={ARROW_LINK_LINE}>Shop all</span>
            <ArrowRight aria-hidden className={ARROW_LINK_ICON} />
          </Link>
        </motion.div>

        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:mt-10 lg:grid-cols-4 lg:gap-x-6">
          {related.map((item, i) => (
            <motion.li
              key={item.slug}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.06 }}
            >
              <ProductCard product={item} source="related" sizes="(min-width: 1024px) 23vw, 48vw" />
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
