"use client";

import { motion } from "motion/react";
import { Container, SectionLabel } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { CAMPAIGN_PHOTOS } from "@/data/merchandise/photos";
import { SECTION_IDS } from "@/features/merchandise/lib/routes";
import { handleSectionLink } from "@/features/merchandise/lib/scroll";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { EASE, REVEAL } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * The campaign, between the featured edit and the full collection.
 *
 * Read like a magazine spread: the two halves of the line set apart — "Your
 * game." from the left margin, "Your identity." from the right — over one
 * wide photograph, then a single sentence and the way back into the shop.
 * Words never sit on the photograph, so it can be any picture.
 */
export function CampaignSection() {
  return (
    <section aria-labelledby="campaign-title" className="relative py-[var(--section-y)]">
      <Container>
        <motion.div {...REVEAL}>
          <SectionLabel index="02">Campaign</SectionLabel>
        </motion.div>

        <h2
          id="campaign-title"
          className="mt-8 text-[clamp(2.5rem,8.6vw,7.5rem)] font-display leading-[0.86] font-bold tracking-[-0.045em] uppercase"
        >
          <motion.span {...REVEAL} transition={{ ...REVEAL.transition, delay: 0.05 }} className="block">
            Your game.
          </motion.span>
          <motion.span
            {...REVEAL}
            transition={{ ...REVEAL.transition, delay: 0.15 }}
            className="block lg:text-right"
          >
            <span className="text-brand">Your identity</span>
            <span className="text-accent">.</span>
          </motion.span>
        </h2>

        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1.3, ease: EASE }}
          className="mt-10 md:mt-14"
        >
          <MerchImage
            photo={CAMPAIGN_PHOTOS.campaign}
            placeholder="lg"
            ratio="21:9"
            sizes="(min-width: 1536px) 1424px, 100vw"
            className="aspect-[4/5] rounded-3xl sm:aspect-[16/10] lg:aspect-[21/9]"
          />
        </motion.div>

        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-12 md:items-center">
          <motion.div
            {...REVEAL}
            className="flex items-center gap-5 md:col-span-8 lg:col-span-7"
          >
            <MerchImage
              photo={CAMPAIGN_PHOTOS.campaignDetail}
              placeholder="xs"
              sizes="112px"
              className="aspect-square w-20 shrink-0 rounded-2xl sm:w-28"
            />
            <p className="text-[clamp(1.35rem,2.4vw,2rem)] font-display leading-[1.15] font-semibold tracking-[-0.025em] text-balance text-fg">
              Represent the passion that brings athletes together.
            </p>
          </motion.div>

          <motion.div
            {...REVEAL}
            transition={{ ...REVEAL.transition, delay: 0.1 }}
            className={cn("md:col-span-4 md:justify-self-end lg:col-span-5")}
          >
            <ButtonLink
              href={`#${SECTION_IDS.shop}`}
              size="lg"
              showArrow
              className="w-full sm:w-auto"
              onClick={(event) => {
                trackEvent("merch_cta_clicked", { target: "shop-collection", from: "campaign" });
                handleSectionLink(event, SECTION_IDS.shop);
              }}
            >
              Shop the collection
            </ButtonLink>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
