"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Primitives";
import { CAMPAIGN_PHOTOS } from "@/data/merchandise/photos";
import { SECTION_IDS } from "@/features/merchandise/lib/routes";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { ARROW_LINK, ARROW_LINK_ICON, ARROW_LINK_LINE, EASE, REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * Where the kit comes from: YouInSports is a sports community before it is a
 * shop. A Midnight Navy band — the page's change of key after the product
 * grid — with one line and one portrait (the portrait leads on phones). No
 * member counts, no claims.
 *
 * The portrait is held to a modest size: today's photograph is a small
 * concept image and would soften if blown up.
 */
export function CommunitySection() {
  return (
    <section
      id={SECTION_IDS.community}
      aria-labelledby="community-title"
      className="surface-navy relative scroll-mt-16 overflow-hidden"
    >
      <Container className="grid items-center gap-10 py-[clamp(4.5rem,9vw,7.5rem)] md:grid-cols-12 md:gap-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 1.1, ease: EASE }}
          className="md:order-2 md:col-span-5 lg:col-span-4 lg:col-start-8"
        >
          <MerchImage
            photo={CAMPAIGN_PHOTOS.community}
            placeholder="lg"
            ratio="4:5"
            sizes="(min-width: 768px) 30vw, 88vw"
            className="mx-auto aspect-[4/5] w-full max-w-[26rem]"
          />
        </motion.div>

        <motion.div {...REVEAL} className="md:order-1 md:col-span-7 lg:col-span-5 lg:col-start-2">
          <p className={cn(TYPE.eyebrow, "flex items-center gap-3 text-fg/80")}>
            <span aria-hidden className="h-0.5 w-6 bg-[var(--store-orange)]" />
            The community
          </p>
          <h2 id="community-title" className={cn(TYPE.section, "mt-6 max-w-[14ch] text-fg")}>
            One community. Every sport.
          </h2>
          <p className={cn(TYPE.body, "mt-6 max-w-[38ch]")}>
            YouInSports brings people together through sport, movement and shared passion.
          </p>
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
