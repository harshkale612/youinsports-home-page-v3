import { StoreFooter } from "@/features/merchandise/nav/StoreFooter";
import { ProductNotFound } from "@/features/merchandise/product/ProductNotFound";

/** A product URL that isn't in the catalogue. */
export default function NotFound() {
  return (
    <>
      <ProductNotFound />
      <StoreFooter />
    </>
  );
}
