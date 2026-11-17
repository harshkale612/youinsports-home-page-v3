import type { Metadata } from "next";
import { StoreFooter } from "@/features/merchandise/nav/StoreFooter";
import { WishlistExperience } from "@/features/merchandise/wishlist/WishlistExperience";

export const metadata: Metadata = {
  title: "Saved items",
  description: "The YouInSports merchandise you've saved for later.",
  // Personal to each visitor and stored in their browser: nothing to index.
  robots: { index: false, follow: true },
};

export default function WishlistPage() {
  return (
    <>
      <WishlistExperience />
      <StoreFooter />
    </>
  );
}
