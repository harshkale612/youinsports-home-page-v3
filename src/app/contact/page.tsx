import type { Metadata } from "next";
import { Footer } from "@/components/navigation/Footer";
import { ContactExperience } from "@/features/contact/ContactExperience";
import { SUPPORT_EMAIL } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Questions, feedback, chessboard orders or partnerships: write to the YouInSports team at ${SUPPORT_EMAIL}.`,
};

export default function ContactPage() {
  return (
    <>
      <ContactExperience />
      <Footer />
    </>
  );
}
