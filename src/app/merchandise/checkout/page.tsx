import type { Metadata } from "next";
import { StoreFooter } from "@/features/merchandise/nav/StoreFooter";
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
      <StoreFooter />
    </>
  );
}
