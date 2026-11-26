"use client";

import { motion } from "motion/react";
import { Container, SectionLabel } from "@/components/ui/Primitives";
import { Sentence } from "@/features/foundation/Sentence";
import { EASE, reveal } from "@/features/foundation/motion";
import { FOUNDATION_BELIEF as BELIEF, FOUNDATION_SECTIONS as SECTIONS } from "@/data/foundation";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

/**
 * The page's emotional centre: a statement set large and centred, its second
 * line drawn across in the brand orange as it comes into view (opportunity
 * reaching the talent the first line names).
 */
export function FoundationBelief() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id={SECTIONS.belief}
      tabIndex={-1}
      aria-labelledby="belief-heading"
      className="relative scroll-mt-20 pb-[var(--section-y)] outline-none!"
    >
      <Container>
        <div className="border-t border-tint/10 pt-[var(--section-y)] text-center">
          <SectionLabel index="06" className="justify-center">
            {BELIEF.label}
          </SectionLabel>

          <h2
            id="belief-heading"
            className="mx-auto mt-8 max-w-6xl font-display text-[clamp(2.3rem,10.5vw,3.6rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance text-fg sm:text-[clamp(3rem,7.4vw,5rem)] lg:text-[clamp(4rem,6.2vw,6.4rem)]"
          >
            <motion.span {...reveal(0.05)} className="block">
              <Sentence text={BELIEF.heading[0]} />
            </motion.span>{" "}
            {/* Painted from the left as it comes into view; with reduced
                motion it's simply painted. */}
            <motion.span
              initial={{ backgroundSize: "0% 100%, 100% 100%" }}
              whileInView={{ backgroundSize: "100% 100%, 100% 100%" }}
              viewport={{ once: true, margin: "0px 0px -20% 0px" }}
              transition={{ duration: reducedMotion ? 0 : 1.6, ease: EASE, delay: reducedMotion ? 0 : 0.35 }}
              className="text-sweep mt-[0.06em] block pb-[0.08em]"
            >
              {BELIEF.heading[1]}
            </motion.span>
          </h2>

          <motion.p
            {...reveal(0.1)}
            className="mx-auto mt-10 max-w-2xl text-lg leading-relaxed text-pretty text-muted md:text-xl"
          >
            {BELIEF.body}
          </motion.p>
          <motion.p
            {...reveal(0.16)}
            className="mx-auto mt-6 max-w-2xl font-display text-[clamp(1.2rem,2vw,1.5rem)] font-medium tracking-[-0.012em] text-balance text-fg"
          >
            {BELIEF.closing}
          </motion.p>
        </div>
      </Container>
    </section>
  );
}
