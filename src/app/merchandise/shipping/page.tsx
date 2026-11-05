import type { Metadata } from "next";
import { Footer } from "@/components/navigation/Footer";
import { SUPPORT_EMAIL } from "@/data/contact";
import { ComingSoonPage } from "@/features/coming-soon/ComingSoonPage";
import { CONTACT_PATH, STORE_PATH } from "@/features/merchandise/lib/routes";
import { StoreInfoMotif } from "@/features/merchandise/info/StoreInfoMotif";

export const metadata: Metadata = {
  title: "Shipping information",
  description:
    "Delivery options, timelines and rates for YouInSports merchandise will be published here before the store opens.",
};

/** A placeholder until the shipping policy is decided — nothing here is invented. */
export default function ShippingPage() {
  return (
    <>
      <ComingSoonPage
        eyebrow="Shipping information"
        description="Delivery options, timelines and rates for YouInSports merchandise will be published here before the store opens."
        visual={<StoreInfoMotif kind="shipping" />}
        actions={[
          { label: "Back to the store", href: STORE_PATH, icon: "back" },
          { label: "Contact us", href: CONTACT_PATH, variant: "secondary", icon: "mail" },
        ]}
        note={
          <>
            Questions in the meantime?{" "}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-muted underline decoration-orange/50 underline-offset-4 transition-colors hover:text-orange-strong"
            >
              {SUPPORT_EMAIL}
            </a>
          </>
        }
      />
      <Footer />
    </>
  );
}
