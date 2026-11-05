import type {
  CatalogueQuery,
  CategoryFilter,
  CategoryId,
  Product,
  SortId,
} from "@/types/merchandise";
import { CATEGORIES, CURRENCY } from "@/data/merchandise/products";

/**
 * Pure catalogue logic: search, filter, sort, prices and the catalogue's URL
 * state. No React here, so it can move behind an API untouched.
 */

const PRICE_FORMAT = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: CURRENCY,
  maximumFractionDigits: 0,
});

/** "₹1,499". */
export function formatPrice(amount: number) {
  return PRICE_FORMAT.format(amount);
}

export const ALL_CATEGORIES: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All Products" },
  ...CATEGORIES,
];

export const SORT_OPTIONS: { id: SortId; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
];

export const DEFAULT_QUERY: CatalogueQuery = { category: "all", query: "", sort: "featured" };

function isCategoryFilter(value: string | null): value is CategoryFilter {
  return value === "all" || CATEGORIES.some((category) => category.id === value);
}

function isSortId(value: string | null): value is SortId {
  return SORT_OPTIONS.some((option) => option.id === value);
}

/**
 * Lower-case, accents stripped, punctuation turned into spaces — so "T-shirt",
 * "t shirt" and "T‑SHIRT" all read the same.
 */
export function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/**
 * The words a product can be found by: its name, category and keywords, plus
 * each pair of neighbouring words run together, so "tshirt" and "tshirts"
 * find "T-Shirt" as well as "t shirt".
 */
function searchTerms(product: Product) {
  const category = CATEGORIES.find((c) => c.id === product.category)?.label ?? "";
  const words = normalizeText([product.name, category, ...(product.keywords ?? [])].join(" ")).split(" ");
  const joined = words.slice(1).map((word, i) => words[i] + word);
  return [...words, ...joined];
}

/**
 * Every word of the query has to start one of the product's search terms.
 * Matching word starts (not any substring) keeps typing natural — "hoo"
 * finds the hoodie — without false hits like "tshirt" inside "sweatshirt".
 */
export function matchesQuery(product: Product, query: string) {
  const words = normalizeText(query).split(" ").filter(Boolean);
  if (words.length === 0) return true;
  const terms = searchTerms(product);
  return words.every((word) => terms.some((term) => term.startsWith(word)));
}

const SORTERS: Record<SortId, (a: Product, b: Product) => number> = {
  featured: (a, b) => a.rank - b.rank,
  newest: (a, b) => b.addedAt.localeCompare(a.addedAt) || a.rank - b.rank,
  "price-asc": (a, b) => a.price - b.price || a.rank - b.rank,
  "price-desc": (a, b) => b.price - a.price || a.rank - b.rank,
};

export function queryProducts(products: readonly Product[], { category, query, sort }: CatalogueQuery) {
  return products
    .filter((product) => category === "all" || product.category === category)
    .filter((product) => matchesQuery(product, query))
    .sort(SORTERS[sort]);
}

/** How many products each category filter would show (ignoring search). */
export function countByCategory(products: readonly Product[]): Record<CategoryFilter, number> {
  const counts = { all: products.length } as Record<CategoryFilter, number>;
  for (const { id } of CATEGORIES) counts[id] = 0;
  for (const product of products) counts[product.category] += 1;
  return counts;
}

/** Same category first, then the rest of the collection by rank. */
export function getRelatedProducts(products: readonly Product[], product: Product, limit = 4) {
  const others = products.filter((p) => p.slug !== product.slug);
  const sameCategory = others.filter((p) => p.category === product.category).sort(SORTERS.featured);
  const rest = others.filter((p) => p.category !== product.category).sort(SORTERS.featured);
  return [...sameCategory, ...rest].slice(0, limit);
}

/** The catalogue state from the URL. Unknown values fall back to the defaults. */
export function parseCatalogueParams(params: URLSearchParams): CatalogueQuery {
  const category = params.get("category");
  const sort = params.get("sort");
  return {
    category: isCategoryFilter(category) ? category : DEFAULT_QUERY.category,
    query: (params.get("q") ?? "").slice(0, 80),
    sort: isSortId(sort) ? sort : DEFAULT_QUERY.sort,
  };
}

/**
 * Writes the catalogue state into a copy of `params`, leaving any other
 * parameters alone and dropping values that equal the defaults.
 */
export function writeCatalogueParams(params: URLSearchParams, state: CatalogueQuery) {
  const next = new URLSearchParams(params);
  const entries: [string, string, string][] = [
    ["category", state.category, DEFAULT_QUERY.category],
    ["q", state.query.trim(), DEFAULT_QUERY.query],
    ["sort", state.sort, DEFAULT_QUERY.sort],
  ];
  for (const [key, value, fallback] of entries) {
    if (value && value !== fallback) next.set(key, value);
    else next.delete(key);
  }
  return next;
}

export function categoryLabel(id: CategoryId) {
  return CATEGORIES.find((category) => category.id === id)?.label ?? id;
}

/** One bag line per variant. */
export function cartLineKey(slug: string, colorId: string, size: string | null) {
  return `${slug}:${colorId}:${size ?? "one-size"}`;
}

/** "Midnight Navy · M", or just the colour for one-size products. */
export function variantLabel(colorName: string, size: string | null) {
  return size ? `${colorName} · ${size}` : colorName;
}

/** "1 item" / "3 items". */
export function itemCount(count: number) {
  return `${count} ${count === 1 ? "item" : "items"}`;
}
