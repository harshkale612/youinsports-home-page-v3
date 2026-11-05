import type { CategoryId } from "@/types/merchandise";

/** Every URL in the store, so links never hand-build paths. */
export const STORE_PATH = "/merchandise";
export const WISHLIST_PATH = "/merchandise/wishlist";
export const CHECKOUT_PATH = "/merchandise/checkout";
export const SHIPPING_PATH = "/merchandise/shipping";
export const RETURNS_PATH = "/merchandise/returns";
export const CONTACT_PATH = "/contact";

/** Section anchors on the store page. */
export const SECTION_IDS = {
  featured: "featured",
  shop: "shop",
  newsletter: "newsletter",
} as const;

/** The full product listing, scrolled into view. */
export const SHOP_ALL_PATH = `${STORE_PATH}#${SECTION_IDS.shop}`;

export function productPath(slug: string) {
  return `${STORE_PATH}/products/${slug}`;
}

/** The listing filtered to one category, e.g. from the footer. */
export function categoryPath(category: CategoryId) {
  return `${STORE_PATH}?category=${category}#${SECTION_IDS.shop}`;
}
