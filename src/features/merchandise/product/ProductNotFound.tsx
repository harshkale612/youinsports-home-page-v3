"use client";

import { motion, MotionConfig } from "motion/react";
import { Container } from "@/components/ui/Primitives";
import { SHOP_ALL_PATH, STORE_PATH } from "@/features/merchandise/lib/routes";
import { StoreHeader } from "@/features/merchandise/nav/StoreHeader";
import { LogoLabel } from "@/features/merchandise/ui/LogoLabel";
import { StoreButtonLink } from "@/features/merchandise/ui/StoreButton";
import { REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

/** The store's 404 for product pages: say so plainly and lead back to the collection. */
export function ProductNotFound() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreHeader />
      <main data-store className="relative flex min-h-[72svh] items-center overflow-x-clip py-24">
        <Container className="flex flex-col items-center text-center">
          <motion.div {...REVEAL}>
            <LogoLabel size="md" decorative />
          </motion.div>
          <motion.p {...REVEAL} transition={{ ...REVEAL.transition, delay: 0.06 }} className={cn(TYPE.eyebrow, "mt-10")}>
            Merchandise · 404
          </motion.p>
          <motion.h1 {...REVEAL} transition={{ ...REVEAL.transition, delay: 0.12 }} className={cn(TYPE.section, "mt-5")}>
            Not in the collection.
          </motion.h1>
          <motion.p
            {...REVEAL}
            transition={{ ...REVEAL.transition, delay: 0.18 }}
            className={cn(TYPE.body, "mt-6 max-w-[42ch]")}
          >
            We couldn&apos;t find that product. It may have moved, or it isn&apos;t part of the collection yet.
          </motion.p>
          <motion.div
            {...REVEAL}
            transition={{ ...REVEAL.transition, delay: 0.24 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <StoreButtonLink href={SHOP_ALL_PATH} size="lg" variant="solid" showArrow>
              Shop all products
            </StoreButtonLink>
            <StoreButtonLink href={STORE_PATH} size="lg" variant="outline">
              Back to the store
            </StoreButtonLink>
          </motion.div>
        </Container>
      </main>
    </MotionConfig>
  );
}
