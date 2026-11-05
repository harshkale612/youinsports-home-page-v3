/**
 * The merchandise store's data model.
 *
 * Products, colourways and size charts live in `src/data/merchandise/products.ts`;
 * every photograph slot lives in `src/data/merchandise/photos.ts`. Components
 * only ever read these shapes, so swapping demo data for an inventory API later
 * means producing the same objects from a fetch instead of a file.
 */

export type CategoryId = "t-shirts" | "hoodies" | "accessories" | "training-gear";

/** "all" is the catalogue's own filter value; it is never stored on a product. */
export type CategoryFilter = CategoryId | "all";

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

export type CampaignPhotoId = "hero" | "featured" | "campaign" | "campaignDetail";

export type SortId = "featured" | "newest" | "price-asc" | "price-desc";

export type CatalogueQuery = {
  category: CategoryFilter;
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
