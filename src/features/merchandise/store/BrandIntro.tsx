"use client";

import { motion } from "motion/react";
import { Container } from "@/components/ui/Primitives";
import { LogoLabel } from "@/features/merchandise/ui/LogoLabel";
import { EASE, REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

/**
 * A breath between the campaign and the products: the label every piece
 * carries, one line of intent, and the brand's hairline. Nothing more.
 */
export function BrandIntro() {
  return (
    <section aria-labelledby="brand-intro-title" className="relative py-[var(--section-y)]">
      <Container className="flex flex-col items-center text-center">
        <motion.div {...REVEAL}>
          <LogoLabel size="md" />
        </motion.div>

        <motion.h2
          id="brand-intro-title"
          {...REVEAL}
          transition={{ ...REVEAL.transition, delay: 0.08 }}
          className={cn(TYPE.section, "mt-10 max-w-[14ch] md:mt-12")}
        >
          Built for the love of <span className="text-brand">sports</span>
          <span className="text-accent">.</span>
        </motion.h2>

        <motion.p
          {...REVEAL}
          transition={{ ...REVEAL.transition, delay: 0.16 }}
          className={cn(TYPE.body, "mt-7 max-w-[44ch] md:text-[1.15rem]")}
        >
          From training sessions to everyday life, represent the spirit of sports with YouInSports
          merchandise.
        </motion.p>

        <motion.span
          aria-hidden
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
          className="rule-brand mt-14 block w-full max-w-md origin-center"
        />
      </Container>
    </section>
  );
}
