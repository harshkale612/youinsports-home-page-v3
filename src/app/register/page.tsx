import type { Metadata } from "next";
import { Footer } from "@/components/navigation/Footer";
import { SUPPORT_EMAIL } from "@/data/contact";
import { ComingSoonPage } from "@/features/coming-soon/ComingSoonPage";
import { AccountMotif } from "@/features/coming-soon/motifs/AccountMotif";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Signing up for YouInSports opens here soon.",
  // A placeholder: nothing here for a search engine to send anyone to yet.
  robots: { index: false },
};

export default function RegisterPage() {
  return (
    <>
      <ComingSoonPage
        eyebrow="Sign up"
        description="Signing up for YouInSports opens here soon. Until then, start your athlete journey and see where you stand."
        visual={<AccountMotif />}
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
