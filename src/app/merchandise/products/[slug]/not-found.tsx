import { Footer } from "@/components/navigation/Footer";
import { ProductNotFound } from "@/features/merchandise/product/ProductNotFound";

/** A product URL that isn't in the catalogue. */
export default function NotFound() {
  return (
    <>
      <ProductNotFound />
      <Footer />
    </>
  );
}
