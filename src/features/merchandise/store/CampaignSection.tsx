"use client";

import { motion } from "motion/react";
import { SECTION_IDS } from "@/features/merchandise/lib/routes";
import { handleSectionLink } from "@/features/merchandise/lib/scroll";
import { StoreButtonLink } from "@/features/merchandise/ui/StoreButton";
import { EASE, REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** The sports the campaign speaks to, from its brief. */
const DISCIPLINES = ["Football", "Cricket", "Basketball", "Running", "Training"];

/**
 * The campaign: a charcoal panel running off the left edge of the screen with
 * the sports stacked in large type, alternately solid and outlined, the last
 * in orange; the line and the way back into the collection beside it (below
 * it on phones and tablets), like a magazine spread.
 *
 * The type is sized against both sides of the panel (container units), so
 * the five lines always fit, whatever its shape at each width.
 */
export function CampaignSection() {
  return (
    <section
      id={SECTION_IDS.campaign}
      aria-labelledby="campaign-title"
      className="scroll-mt-16 pb-[clamp(4.5rem,9vw,8.5rem)]"
    >
      <div className="grid lg:grid-cols-12 lg:items-center">
        <div className="relative overflow-hidden bg-[#17191c] text-[#f7f7f5] lg:col-span-7">
          <div className="relative aspect-[4/5] [container-type:size] sm:aspect-[16/9] lg:aspect-[2/1]">
            <ul aria-label="Every discipline" className="absolute inset-[6cqmin] flex flex-col justify-end">
              {DISCIPLINES.map((sport, i) => (
                <motion.li
                  key={sport}
                  initial={{ opacity: 0, x: "-6%" }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.08 * i }}
                  className={cn(
                    "font-display font-bold whitespace-nowrap uppercase leading-[0.92] tracking-[-0.03em]",
                    i % 2 === 1 && "text-transparent [-webkit-text-stroke:1.5px_#f7f7f5]",
                    i === DISCIPLINES.length - 1 && "text-[var(--store-orange)]",
                  )}
                  style={{ fontSize: "min(11.5cqw, 16cqh)" }}
                >
                  {sport}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-6 pt-10 sm:px-10 md:pt-12 lg:col-span-5 lg:pt-0 lg:pr-[max(3.5rem,calc((100vw-96rem)/2+3.5rem))] lg:pl-14 xl:pl-20">
          <motion.p {...REVEAL} className={cn(TYPE.eyebrow, "flex items-center gap-3")}>
            <span aria-hidden className="h-0.5 w-6 bg-[var(--store-orange)]" />
            The campaign
          </motion.p>
          <motion.h2
            id="campaign-title"
            {...REVEAL}
            transition={{ ...REVEAL.transition, delay: 0.06 }}
            className={cn(TYPE.section, "mt-5 max-w-[13ch]")}
          >
            Sport is more than a game.
          </motion.h2>
          <motion.p
            {...REVEAL}
            transition={{ ...REVEAL.transition, delay: 0.12 }}
            className={cn(TYPE.body, "mt-5 max-w-[36ch]")}
          >
            It&apos;s the people. The passion. The moments that bring us together.
          </motion.p>
          <motion.div {...REVEAL} transition={{ ...REVEAL.transition, delay: 0.18 }} className="mt-8">
            <StoreButtonLink
              href={`#${SECTION_IDS.shop}`}
              variant="solid"
              size="lg"
              showArrow
              className="max-sm:w-full"
              onClick={(event) => {
                trackEvent("merch_cta_clicked", { target: "discover-collection", from: "campaign" });
                handleSectionLink(event, SECTION_IDS.shop);
              }}
            >
              Discover our collection
            </StoreButtonLink>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
