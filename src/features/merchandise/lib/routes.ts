import type { CategoryFilter, CategoryId } from "@/types/merchandise";

/** Every URL in the store, so links never hand-build paths. */
export const STORE_PATH = "/merchandise";
export const WISHLIST_PATH = "/merchandise/wishlist";
export const CHECKOUT_PATH = "/merchandise/checkout";
export const SHIPPING_PATH = "/merchandise/shipping";
export const RETURNS_PATH = "/merchandise/returns";
export const CONTACT_PATH = "/contact";

/** Section anchors on the store page. */
export const SECTION_IDS = {
  categories: "categories",
  bestSellers: "best-sellers",
  campaign: "campaign",
  shop: "shop",
  community: "community",
  newsletter: "newsletter",
} as const;

/** The full product listing, scrolled into view. */
export const SHOP_ALL_PATH = `${STORE_PATH}#${SECTION_IDS.shop}`;

export function productPath(slug: string) {
  return `${STORE_PATH}/products/${slug}`;
}

/**
 * The listing filtered to a shopping group ("apparel") or a single category
 * ("hoodies", from the site footer), scrolled into view.
 */
export function categoryPath(category: CategoryFilter | CategoryId) {
  return category === "all" ? SHOP_ALL_PATH : `${STORE_PATH}?category=${category}#${SECTION_IDS.shop}`;
}

/** The listing searched for `query`, scrolled into view. */
export function searchPath(query: string) {
  const term = query.trim();
  return term ? `${STORE_PATH}?q=${encodeURIComponent(term)}#${SECTION_IDS.shop}` : SHOP_ALL_PATH;
}

/** The store header's links, in order. */
export const STORE_NAV = [
  { label: "Shop All", href: SHOP_ALL_PATH },
  { label: "Apparel", href: categoryPath("apparel") },
  { label: "Training", href: categoryPath("training") },
  { label: "Accessories", href: categoryPath("accessories") },
  { label: "Collection", href: `${STORE_PATH}#${SECTION_IDS.campaign}` },
] as const;

/** The rest of the site, for the store's menu and footer. */
export const SITE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "YouInSports Foundation", href: "/foundation" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQ", href: "/faq" },
] as const;
