"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Primitives";
import { SECTION_IDS } from "@/features/merchandise/lib/routes";
import { ARROW_LINK, ARROW_LINK_ICON, ARROW_LINK_LINE, REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * Where the kit comes from: YouInSports is a sports community before it is a
 * shop. A Midnight Navy band, the page's change of key after the product
 * grid: one line, centred in open space. No member counts, no claims.
 */
export function CommunitySection() {
  return (
    <section
      id={SECTION_IDS.community}
      aria-labelledby="community-title"
      className="surface-navy relative scroll-mt-16 overflow-hidden"
    >
      <Container className="flex flex-col items-center py-[clamp(5rem,11vw,9rem)] text-center">
        <motion.p {...REVEAL} className={cn(TYPE.eyebrow, "flex items-center gap-3 text-fg/80")}>
          <span aria-hidden className="h-0.5 w-6 bg-[var(--store-orange)]" />
          The community
          <span aria-hidden className="h-0.5 w-6 bg-[var(--store-orange)]" />
        </motion.p>
        <motion.h2
          id="community-title"
          {...REVEAL}
          transition={{ ...REVEAL.transition, delay: 0.06 }}
          className={cn(TYPE.section, "mt-6 max-w-[16ch] text-fg")}
        >
          One community. Every sport.
        </motion.h2>
        <motion.p
          {...REVEAL}
          transition={{ ...REVEAL.transition, delay: 0.12 }}
          className={cn(TYPE.body, "mt-6 max-w-[42ch]")}
        >
          YouInSports brings people together through sport, movement and shared passion.
        </motion.p>
        <motion.div {...REVEAL} transition={{ ...REVEAL.transition, delay: 0.18 }}>
          <Link
            href="/about"
            onClick={() => trackEvent("merch_cta_clicked", { target: "about", from: "community" })}
            className={cn(ARROW_LINK, "mt-9")}
          >
            <span className={ARROW_LINK_LINE}>About YouInSports</span>
            <ArrowRight aria-hidden className={ARROW_LINK_ICON} />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
