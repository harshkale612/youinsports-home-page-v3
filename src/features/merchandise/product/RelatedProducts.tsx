"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/types/merchandise";
import { PRODUCTS } from "@/data/merchandise/products";
import { Container, SectionLabel } from "@/components/ui/Primitives";
import { getRelatedProducts } from "@/features/merchandise/lib/catalog";
import { SHOP_ALL_PATH } from "@/features/merchandise/lib/routes";
import { ProductCard } from "@/features/merchandise/ui/ProductCard";
import { EASE, REVEAL, TYPE } from "@/features/merchandise/ui/styles";

/** Four more pieces: the same category first, then the rest of the collection. */
export function RelatedProducts({ product }: { product: Product }) {
  const related = getRelatedProducts(PRODUCTS, product, 4);

  return (
    <section aria-labelledby="related-title" className="py-[var(--section-y)]">
      <Container>
        <motion.div {...REVEAL} className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>More from the collection</SectionLabel>
            <h2 id="related-title" className={`${TYPE.sectionSm} mt-6`}>
              You may also like<span className="text-accent">.</span>
            </h2>
          </div>
          <Link
            href={SHOP_ALL_PATH}
            className="group inline-flex items-center gap-2 rounded-full! pb-1 font-display text-[0.7rem] font-semibold tracking-[0.18em] text-fg uppercase"
          >
            <span className="border-b border-orange/60 pb-0.5 transition-colors group-hover:border-orange">
              Shop all products
            </span>
            <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-12 md:gap-x-6 lg:grid-cols-4">
          {related.map((item, i) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.07 }}
            >
              <ProductCard product={item} source="related" sizes="(min-width: 1024px) 22vw, 46vw" />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
