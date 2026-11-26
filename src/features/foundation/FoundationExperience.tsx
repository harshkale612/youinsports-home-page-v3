"use client";

import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { SiteNav } from "@/components/navigation/SiteNav";
import { FoundationPhotosProvider } from "@/features/foundation/FoundationPhoto";
import { FoundationHero } from "@/features/foundation/FoundationHero";
import { FoundationMission } from "@/features/foundation/FoundationMission";
import { FoundationSupport } from "@/features/foundation/FoundationSupport";
import { AthleteSpotlight } from "@/features/foundation/AthleteSpotlight";
import { FoundationImpact } from "@/features/foundation/FoundationImpact";
import { FounderSection } from "@/features/foundation/FounderSection";
import { FoundationBelief } from "@/features/foundation/FoundationBelief";
import { FoundationCta } from "@/features/foundation/FoundationCta";
import type { FoundationPhotoSources } from "@/data/foundation";
import { trackEvent } from "@/lib/analytics";

/**
 * The YouInSports Foundation page: why it exists, how it helps, the athlete
 * it has supported, the founder's vision, and how to get in touch.
 *
 * `photos` says which photographs are in place (resolved on the server), so
 * every frame knows whether to show its photograph or its placeholder.
 * `reducedMotion="user"` hands every entrance to the OS setting.
 */
export function FoundationExperience({ photos }: { photos: FoundationPhotoSources }) {
  useEffect(() => {
    trackEvent("foundation_viewed");
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <FoundationPhotosProvider sources={photos}>
        <SiteNav />

        <main className="relative overflow-x-clip">
          <FoundationHero />
          <FoundationMission />
          <FoundationSupport />
          <AthleteSpotlight />
          <FoundationImpact />
          <FounderSection />
          <FoundationBelief />
          <FoundationCta />
        </main>
      </FoundationPhotosProvider>
    </MotionConfig>
  );
}
