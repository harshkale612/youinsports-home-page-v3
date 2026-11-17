"use client";

import { motion } from "motion/react";
import { CAMPAIGN_PHOTOS } from "@/data/merchandise/photos";
import { SECTION_IDS } from "@/features/merchandise/lib/routes";
import { handleSectionLink } from "@/features/merchandise/lib/scroll";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { StoreButtonLink } from "@/features/merchandise/ui/StoreButton";
import { EASE, REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * The campaign: one wide photograph running off the left edge of the screen,
 * the line and the way back into the collection beside it (below it on
 * phones and tablets), like a magazine spread. Words never sit on the
 * photograph, so it can be any picture.
 *
 * Why not edge to edge: today's campaign photograph is a 744 px concept
 * image, and stretched across a desktop screen it turns visibly soft. Held
 * to about three-fifths of the width it stays close to its own size. With
 * real campaign photography (2880 px or wider), make the photograph span all
 * twelve columns and set the copy beneath it.
 */
export function CampaignSection() {
  return (
    <section
      id={SECTION_IDS.campaign}
      aria-labelledby="campaign-title"
      className="scroll-mt-16 pb-[clamp(4.5rem,9vw,8.5rem)]"
    >
      <div className="grid lg:grid-cols-12 lg:items-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 1, ease: EASE }}
          className="relative overflow-hidden lg:col-span-7"
        >
          <motion.div
            initial={{ scale: 1.06 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 1.8, ease: EASE }}
          >
            <MerchImage
              photo={CAMPAIGN_PHOTOS.campaign}
              placeholder="lg"
              ratio="2:1"
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[2/1]"
            />
          </motion.div>
        </motion.div>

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
