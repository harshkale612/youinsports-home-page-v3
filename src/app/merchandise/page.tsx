import type { Metadata } from "next";
import { jsonLd, storeJsonLd } from "@/features/merchandise/lib/seo";
import { StoreFooter } from "@/features/merchandise/nav/StoreFooter";
import { MerchandiseExperience } from "@/features/merchandise/store/MerchandiseExperience";

const DESCRIPTION =
  "Built for the game. The official YouInSports collection: performance and oversized tees, training hoodies and shorts, caps, bottles, socks and gym bags.";

export const metadata: Metadata = {
  title: "Merchandise",
  description: DESCRIPTION,
  alternates: { canonical: "/merchandise" },
  openGraph: {
    title: "YouInSports Merchandise — Built for the game",
    description: DESCRIPTION,
    url: "/merchandise",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "YouInSports Merchandise — Built for the game",
    description: DESCRIPTION,
  },
};

export default function MerchandisePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(storeJsonLd()) }} />
      <MerchandiseExperience />
      <StoreFooter />
    </>
  );
}
