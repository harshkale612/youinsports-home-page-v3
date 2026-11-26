import type { Metadata } from "next";
import { Footer } from "@/components/navigation/Footer";
import { FoundationExperience } from "@/features/foundation/FoundationExperience";
import { resolveFoundationPhotos } from "@/features/foundation/resolve-photos";

const TITLE = "YouInSports Foundation | Supporting Athletes and Their Dreams";
const DESCRIPTION =
  "Discover how the YouInSports Foundation supports talented athletes through opportunities, connections, visibility, and support for their sporting journeys.";

export const metadata: Metadata = {
  // The full title as written, not run through the site's "— YouInSports" template.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/foundation" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/foundation",
    siteName: "YouInSports",
    type: "website",
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function FoundationPage() {
  return (
    <>
      <FoundationExperience photos={resolveFoundationPhotos()} />
      <Footer />
    </>
  );
}
