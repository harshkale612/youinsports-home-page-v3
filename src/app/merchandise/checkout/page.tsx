import type { Metadata } from "next";
import { Footer } from "@/components/navigation/Footer";
import { CheckoutExperience } from "@/features/merchandise/checkout/CheckoutExperience";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Review your YouInSports merchandise order. Demo checkout: no payment is taken.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <>
      <CheckoutExperience />
      <Footer />
    </>
  );
}
