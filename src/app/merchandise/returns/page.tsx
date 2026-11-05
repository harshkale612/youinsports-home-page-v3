import type { Metadata } from "next";
import { Footer } from "@/components/navigation/Footer";
import { SUPPORT_EMAIL } from "@/data/contact";
import { ComingSoonPage } from "@/features/coming-soon/ComingSoonPage";
import { CONTACT_PATH, STORE_PATH } from "@/features/merchandise/lib/routes";
import { StoreInfoMotif } from "@/features/merchandise/info/StoreInfoMotif";

export const metadata: Metadata = {
  title: "Returns & refunds",
  description:
    "The returns and refunds policy for YouInSports merchandise is being finalised and will be published here before the store opens.",
};

/** A placeholder until the returns policy is decided — nothing here is invented. */
export default function ReturnsPage() {
  return (
    <>
      <ComingSoonPage
        eyebrow="Returns & refunds"
        description="Our returns and refunds policy for merchandise is being finalised and will be published here before the store opens."
        visual={<StoreInfoMotif kind="returns" />}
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
