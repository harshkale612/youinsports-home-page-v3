import type {
  CatalogueQuery,
  CategoryFilter,
  CategoryId,
  Colorway,
  Product,
  SortId,
} from "@/types/merchandise";
import { CATEGORIES, COLORS, CURRENCY } from "@/data/merchandise/products";
import { SHOP_GROUPS, getShopGroup } from "@/data/merchandise/collections";

/**
 * Pure catalogue logic: search, filters, sort, prices and the catalogue's URL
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

/** The collection's tabs: everything, then each shopping group. */
export const CATALOGUE_TABS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "Shop All" },
  ...SHOP_GROUPS.map((group) => ({ id: group.id, label: group.label })),
];

export const SORT_OPTIONS: { id: SortId; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
];

export const DEFAULT_QUERY: CatalogueQuery = { category: "all", colors: [], query: "", sort: "featured" };

/** The longest search the catalogue keeps (the field enforces the same limit). */
export const MAX_QUERY_LENGTH = 80;

function isCategoryFilter(value: string | null): value is CategoryFilter {
  return (
    value === "all" ||
    SHOP_GROUPS.some((group) => group.id === value) ||
    CATEGORIES.some((category) => category.id === value)
  );
}

function isSortId(value: string | null): value is SortId {
  return SORT_OPTIONS.some((option) => option.id === value);
}

/** What a filter is called on screen: "Apparel", "Hoodies"… */
export function filterLabel(filter: CategoryFilter) {
  if (filter === "all") return "All products";
  return getShopGroup(filter)?.label ?? CATEGORIES.find((category) => category.id === filter)?.label ?? filter;
}

export function matchesCategory(product: Product, filter: CategoryFilter) {
  if (filter === "all") return true;
  const group = getShopGroup(filter);
  return group ? group.categories.includes(product.category) : product.category === filter;
}

function matchesColors(product: Product, colors: readonly string[]) {
  return colors.length === 0 || product.colors.some((color) => colors.includes(color.id));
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
 * The words a product can be found by: its name, category, colours and
 * keywords, plus each pair of neighbouring words run together, so "tshirt"
 * and "tshirts" find "T-Shirt" as well as "t shirt".
 */
function searchTerms(product: Product) {
  const category = CATEGORIES.find((c) => c.id === product.category)?.label ?? "";
  const words = normalizeText(
    [product.name, category, ...product.colors.map((color) => color.name), ...(product.keywords ?? [])].join(" "),
  ).split(" ");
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

export function queryProducts(products: readonly Product[], { category, colors, query, sort }: CatalogueQuery) {
  return products
    .filter((product) => matchesCategory(product, category))
    .filter((product) => matchesColors(product, colors))
    .filter((product) => matchesQuery(product, query))
    .sort(SORTERS[sort]);
}

/** The collection's products in its default ("Featured") order. */
export function sortByRank(products: readonly Product[]) {
  return [...products].sort(SORTERS.featured);
}

/** How many products each tab would show with the current colour and search (tabs aside). */
export function countByTab(products: readonly Product[], { colors, query }: Pick<CatalogueQuery, "colors" | "query">) {
  const pool = products.filter((product) => matchesColors(product, colors) && matchesQuery(product, query));
  return Object.fromEntries(
    CATALOGUE_TABS.map((tab) => [tab.id, pool.filter((product) => matchesCategory(product, tab.id)).length]),
  ) as Partial<Record<CategoryFilter, number>>;
}

/** Every colourway in the collection, in the order the catalogue first uses them. */
export function collectionColors(products: readonly Product[]): Colorway[] {
  const seen = new Map<string, Colorway>();
  for (const product of products) for (const color of product.colors) if (!seen.has(color.id)) seen.set(color.id, color);
  return [...seen.values()];
}

/**
 * How many products come in each colour within the current tab and search
 * (the colour filter itself aside), so a swatch can say what it would show.
 */
export function countByColor(products: readonly Product[], { category, query }: Pick<CatalogueQuery, "category" | "query">) {
  const counts: Record<string, number> = {};
  for (const product of products) {
    if (!matchesCategory(product, category) || !matchesQuery(product, query)) continue;
    for (const color of product.colors) counts[color.id] = (counts[color.id] ?? 0) + 1;
  }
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
  const known = new Set(Object.keys(COLORS));
  const colors = (params.get("color") ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter((id, i, all) => known.has(id) && all.indexOf(id) === i);
  return {
    category: isCategoryFilter(category) ? category : DEFAULT_QUERY.category,
    colors,
    query: (params.get("q") ?? "").slice(0, MAX_QUERY_LENGTH),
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
    ["color", state.colors.join(","), ""],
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

/** "1 product" / "8 products". */
export function productCount(count: number) {
  return `${count} ${count === 1 ? "product" : "products"}`;
}
