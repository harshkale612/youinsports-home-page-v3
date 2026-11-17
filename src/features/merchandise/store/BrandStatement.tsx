"use client";

import { motion } from "motion/react";
import { Container } from "@/components/ui/Primitives";
import { REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

/**
 * A breath after the hero: one line of intent and one sentence, centred in
 * open space. Nothing else.
 */
export function BrandStatement() {
  return (
    <section aria-labelledby="brand-statement-title" className="py-[clamp(5.5rem,12vw,10rem)]">
      <Container className="flex flex-col items-center text-center">
        <motion.span
          aria-hidden
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.9, ease: REVEAL.transition.ease }}
          className="block h-0.5 w-8 origin-center bg-[var(--store-orange)]"
        />
        <motion.h2
          id="brand-statement-title"
          {...REVEAL}
          transition={{ ...REVEAL.transition, delay: 0.06 }}
          className={cn(TYPE.section, "mt-8 max-w-[18ch]")}
        >
          Made to move. Built together.
        </motion.h2>
        <motion.p
          {...REVEAL}
          transition={{ ...REVEAL.transition, delay: 0.14 }}
          className={cn(TYPE.body, "mt-6 max-w-[46ch] md:mt-7")}
        >
          From training sessions to everyday movement, explore essentials designed for people who
          live and breathe sport.
        </motion.p>
      </Container>
    </section>
  );
}
