/**
 * The merchandise store's data model.
 *
 * Products, colourways and size charts live in `src/data/merchandise/products.ts`;
 * the photograph slots in `photos.ts` are kept but not in use (the store shows
 * name tiles instead). Components
 * only ever read these shapes, so swapping demo data for an inventory API later
 * means producing the same objects from a fetch instead of a file.
 */

export type CategoryId = "t-shirts" | "hoodies" | "accessories" | "training-gear";

/**
 * The store's shopping groups (header, category tiles, collection tabs). Each
 * is a set of categories, configured in `src/data/merchandise/collections.ts`.
 */
export type ShopGroupId = "apparel" | "training" | "accessories";

/**
 * What the collection is filtered to: everything, one shopping group, or one
 * category. "all" and the group ids are the catalogue's own values; single
 * categories still work for older links such as `?category=hoodies`.
 */
export type CategoryFilter = "all" | ShopGroupId | CategoryId;

export type Category = {
  id: CategoryId;
  label: string;
};

export type ProductBadge = "New" | "Essential";

export type Colorway = {
  id: string;
  name: string;
  /** Swatch colour. Only used for the swatch itself, never as a text colour. */
  hex: string;
};

export type SizeChartId = "tops" | "shorts" | "socks";

export type SizeChart = {
  title: string;
  /** Column headings after "Size", e.g. ["Chest", "Length"]. */
  columns: string[];
  unit: string;
  rows: { size: string; values: string[] }[];
  /** How to measure, one short sentence per column. */
  howToMeasure: string[];
};

export type ProductDetail = { label: string; value: string };

export type Product = {
  /** URL segment and stable id: `/merchandise/products/{slug}`. */
  slug: string;
  /** Full product name, e.g. "YouInSports Performance T-Shirt". */
  name: string;
  /** The name without the brand, for tight spaces: "Performance T-Shirt". */
  shortName: string;
  category: CategoryId;
  /** Whole Indian rupees. */
  price: number;
  badge?: ProductBadge;
  /** One line for cards and quick view. */
  summary: string;
  /** The product page's opening paragraph. */
  description: string;
  highlights: string[];
  details: ProductDetail[];
  /** At least one. The first is the default selection. */
  colors: Colorway[];
  /** Omitted for products that don't come in sizes (bottle, bag, cap). */
  sizes?: string[];
  sizeChart?: SizeChartId;
  /** Position in the Featured collection; omitted = not featured. */
  featured?: number;
  /** Position under the catalogue's default "Featured" sort. */
  rank: number;
  /** ISO date the product joined the collection; drives the "Newest" sort. */
  addedAt: string;
  /** Extra words search should match, e.g. "tee" for a T-shirt. */
  keywords?: string[];
};

/** One photograph slot. `src: null` renders the designed placeholder. */
export type MerchPhoto = {
  /** A path under `/public`, e.g. "/merchandise/products/performance-tee/front.webp". */
  src: string | null;
  /** Describes the photograph for screen readers and search engines. */
  alt: string;
  /** The shot's name, shown on the placeholder and the gallery thumbnails. */
  label: string;
  /** CSS `object-position` for the crop, e.g. "50% 30%". Defaults to centre. */
  position?: string;
  /** The product this photograph shows (its slug), for a shoppable caption on editorial shots. */
  product?: string;
};

export type ProductPhotos = {
  /** The cover shot: product cards, cart, the gallery's first image. */
  main: MerchPhoto;
  /** Further shots shown on the product page after `main`. */
  gallery: MerchPhoto[];
  /**
   * Optional cover shot per colourway, keyed by colourway id. When the shopper
   * picks that colour, its cover replaces `main`.
   */
  byColor?: Record<string, MerchPhoto>;
};

/**
 * The store page's editorial photographs: the hero pair, the campaign band
 * and the community section. See `CAMPAIGN_PHOTOS` in `photos.ts`.
 */
export type CampaignPhotoId = "hero" | "heroSecondary" | "campaign" | "community";

/** The four "Shop by category" tiles: the three shopping groups and the full range. */
export type CategoryTileId = ShopGroupId | "all";

export type SortId = "featured" | "newest" | "price-asc" | "price-desc";

export type CatalogueQuery = {
  category: CategoryFilter;
  /** Colourway ids; a product matches when it comes in any of them. Empty = any colour. */
  colors: string[];
  query: string;
  sort: SortId;
};

export type CartLine = {
  /** `slug:colorId:size` — one line per variant. */
  key: string;
  slug: string;
  colorId: string;
  /** null for products without sizes. */
  size: string | null;
  quantity: number;
  /** Epoch ms; newest lines are listed first. */
  addedAt: number;
};

export type WishlistItem = {
  slug: string;
  /** The colour the shopper was looking at when they saved it. */
  colorId: string | null;
  addedAt: number;
};
