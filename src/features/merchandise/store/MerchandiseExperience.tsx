"use client";

import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { StoreHeader } from "@/features/merchandise/nav/StoreHeader";
import { StoreHero } from "@/features/merchandise/store/StoreHero";
import { BrandStatement } from "@/features/merchandise/store/BrandStatement";
import { ShopByCategory } from "@/features/merchandise/store/ShopByCategory";
import { BestSellers } from "@/features/merchandise/store/BestSellers";
import { CampaignSection } from "@/features/merchandise/store/CampaignSection";
import { ShopAll } from "@/features/merchandise/catalogue/ShopAll";
import { CommunitySection } from "@/features/merchandise/store/CommunitySection";
import { NewsletterSection } from "@/features/merchandise/store/NewsletterSection";
import { trackEvent } from "@/lib/analytics";

/**
 * The merchandise store, product first: the campaign hero, one line of
 * intent, the departments, the best sellers rail, the campaign band, the
 * complete collection with its filters, the community it belongs to, and
 * the newsletter. The store footer follows (rendered by the page).
 *
 * `data-store` gives every store page the store's daylight palette (see
 * "Merchandise store" in `globals.css`). `reducedMotion="user"` hands every
 * entrance on the page to the OS setting: with reduced motion on, things
 * appear where they are instead of travelling.
 */
export function MerchandiseExperience() {
  useEffect(() => {
    trackEvent("merch_viewed");
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <StoreHeader />

      <main data-store className="relative overflow-x-clip">
        <StoreHero />
        <BrandStatement />
        <ShopByCategory />
        <BestSellers />
        <CampaignSection />
        <ShopAll />
        <CommunitySection />
        <NewsletterSection />
      </main>
    </MotionConfig>
  );
}
