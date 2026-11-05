"use client";

import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { SiteNav } from "@/components/navigation/SiteNav";
import { StoreHero } from "@/features/merchandise/store/StoreHero";
import { BrandIntro } from "@/features/merchandise/store/BrandIntro";
import { FeaturedCollection } from "@/features/merchandise/store/FeaturedCollection";
import { CampaignSection } from "@/features/merchandise/store/CampaignSection";
import { ShopAll } from "@/features/merchandise/catalogue/ShopAll";
import { CommunitySection } from "@/features/merchandise/store/CommunitySection";
import { NewsletterSection } from "@/features/merchandise/store/NewsletterSection";
import { trackEvent } from "@/lib/analytics";

/**
 * The merchandise store: the campaign up top, the featured essentials, the
 * full collection with its filters, then the community the kit belongs to.
 *
 * `reducedMotion="user"` hands every entrance on the page to the OS setting —
 * with reduced motion on, things fade in where they are instead of travelling.
 */
export function MerchandiseExperience() {
  useEffect(() => {
    trackEvent("merch_viewed");
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SiteNav />

      <main className="relative overflow-x-clip">
        <StoreHero />
        <BrandIntro />
        <FeaturedCollection />
        <CampaignSection />
        <ShopAll />
        <CommunitySection />
        <NewsletterSection />
      </main>
    </MotionConfig>
  );
}
