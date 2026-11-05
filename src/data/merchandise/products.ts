import type { Category, CategoryId, Colorway, Product, SizeChart, SizeChartId } from "@/types/merchandise";

/**
 * The merchandise catalogue — the single place to change a product, a price,
 * a colourway or a size.
 *
 * Prices are whole Indian rupees. They are the illustrative demo prices from
 * the store brief; nothing on the site takes payment yet.
 *
 * Photographs are configured separately, in `photos.ts`, so a product's copy
 * and its pictures can change independently. See `README.md` in this folder.
 *
 * Placeholder copy: colour names, badges, highlights, fits and the size charts
 * below are demo content written for the store's launch layout. Confirm them
 * against the real garments before the store opens.
 */

export const BRAND = "YouInSports";

export const CURRENCY = "INR";

/** The most of one variant a single bag line holds. A UI limit, not a stock level. */
export const MAX_LINE_QUANTITY = 10;

export const CATEGORIES: Category[] = [
  { id: "t-shirts", label: "T-Shirts" },
  { id: "hoodies", label: "Hoodies" },
  { id: "accessories", label: "Accessories" },
  { id: "training-gear", label: "Training Gear" },
];

/** Every colourway used across the collection, by id. */
export const COLORS = {
  "midnight-navy": { id: "midnight-navy", name: "Midnight Navy", hex: "#0c2b3d" },
  "signal-orange": { id: "signal-orange", name: "Signal Orange", hex: "#f06b28" },
  "chalk-white": { id: "chalk-white", name: "Chalk White", hex: "#efece5" },
  graphite: { id: "graphite", name: "Graphite", hex: "#34393e" },
  "heather-grey": { id: "heather-grey", name: "Heather Grey", hex: "#a8acb0" },
  bone: { id: "bone", name: "Bone", hex: "#e3dccd" },
  steel: { id: "steel", name: "Brushed Steel", hex: "#a2abb3" },
} satisfies Record<string, Colorway>;

const APPAREL_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

/**
 * Indicative garment measurements so the size guide has something to show.
 * Placeholder values — replace with the manufacturer's chart before launch.
 */
export const SIZE_CHARTS: Record<SizeChartId, SizeChart> = {
  tops: {
    title: "Tops & hoodies",
    columns: ["Chest", "Length"],
    unit: "cm",
    rows: [
      { size: "XS", values: ["86–91", "66"] },
      { size: "S", values: ["91–96", "68"] },
      { size: "M", values: ["96–101", "70"] },
      { size: "L", values: ["101–106", "72"] },
      { size: "XL", values: ["106–112", "74"] },
      { size: "XXL", values: ["112–118", "76"] },
    ],
    howToMeasure: [
      "Chest: around the fullest part, under the arms, tape kept level.",
      "Length: from the highest point of the shoulder down to the hem.",
    ],
  },
  shorts: {
    title: "Shorts",
    columns: ["Waist", "Hip"],
    unit: "cm",
    rows: [
      { size: "S", values: ["71–76", "89–94"] },
      { size: "M", values: ["76–81", "94–99"] },
      { size: "L", values: ["81–86", "99–104"] },
      { size: "XL", values: ["86–92", "104–110"] },
      { size: "XXL", values: ["92–98", "110–116"] },
    ],
    howToMeasure: [
      "Waist: around your natural waistline, where you normally wear your shorts.",
      "Hip: around the fullest part of your hips, feet together.",
    ],
  },
  socks: {
    title: "Socks",
    columns: ["UK shoe size", "EU shoe size"],
    unit: "",
    rows: [
      { size: "S", values: ["3–5", "36–38"] },
      { size: "M", values: ["6–8", "39–42"] },
      { size: "L", values: ["9–11", "43–46"] },
    ],
    howToMeasure: ["Pick the range that includes your usual shoe size."],
  },
};

/** "Materials & care" until the real fabric and care labels are confirmed. */
const DETAILS_PENDING = "Details coming soon";

export const PRODUCTS: Product[] = [
  {
    slug: "performance-tee",
    name: "YouInSports Performance T-Shirt",
    shortName: "Performance T-Shirt",
    category: "t-shirts",
    price: 799,
    badge: "New",
    summary: "A training tee for sessions, match days and everything in between.",
    description:
      "Your everyday training tee. An athletic cut that moves with you through the warm-up, the session and the journey home, finished with official YouInSports branding.",
    highlights: ["Athletic fit, made for movement", "Crew neckline", "Official YouInSports branding"],
    details: [
      { label: "Fit", value: "Athletic" },
      { label: "Sizes", value: "XS – XXL" },
      { label: "Materials & care", value: DETAILS_PENDING },
    ],
    colors: [COLORS["midnight-navy"], COLORS["signal-orange"], COLORS["chalk-white"]],
    sizes: APPAREL_SIZES,
    sizeChart: "tops",
    featured: 1,
    rank: 1,
    addedAt: "2026-10-28",
    keywords: ["tee", "tshirt", "top", "shirt", "training"],
  },
  {
    slug: "oversized-tee",
    name: "YouInSports Oversized T-Shirt",
    shortName: "Oversized T-Shirt",
    category: "t-shirts",
    price: 999,
    badge: "Essential",
    summary: "A relaxed, dropped-shoulder tee for rest days and everyday wear.",
    description:
      "Made for the days between sessions. A relaxed, oversized cut with dropped shoulders that wears as easily on the touchline as it does around town.",
    highlights: ["Relaxed oversized fit", "Dropped shoulders", "Official YouInSports branding"],
    details: [
      { label: "Fit", value: "Oversized" },
      { label: "Sizes", value: "XS – XXL" },
      { label: "Materials & care", value: DETAILS_PENDING },
    ],
    colors: [COLORS.bone, COLORS.graphite, COLORS["midnight-navy"]],
    sizes: APPAREL_SIZES,
    sizeChart: "tops",
    rank: 3,
    addedAt: "2026-10-30",
    keywords: ["tee", "tshirt", "top", "shirt", "oversize", "loose", "relaxed"],
  },
  {
    slug: "training-hoodie",
    name: "YouInSports Training Hoodie",
    shortName: "Training Hoodie",
    category: "hoodies",
    price: 1499,
    badge: "New",
    summary: "A warm layer for early sessions, cool-downs and the ride home.",
    description:
      "The layer you reach for before the first whistle and after the last one. A regular fit with room to layer, a roomy hood and official YouInSports branding.",
    highlights: ["Regular fit with room to layer", "Hood and front pocket", "Official YouInSports branding"],
    details: [
      { label: "Fit", value: "Regular" },
      { label: "Sizes", value: "S – XXL" },
      { label: "Materials & care", value: DETAILS_PENDING },
    ],
    colors: [COLORS["midnight-navy"], COLORS.graphite, COLORS["heather-grey"]],
    sizes: ["S", "M", "L", "XL", "XXL"],
    sizeChart: "tops",
    featured: 2,
    rank: 2,
    addedAt: "2026-11-01",
    keywords: ["hoody", "sweatshirt", "jumper", "pullover", "layer"],
  },
  {
    slug: "sports-cap",
    name: "YouInSports Sports Cap",
    shortName: "Sports Cap",
    category: "accessories",
    price: 499,
    summary: "A clean sports cap for training days and sunny sidelines.",
    description:
      "Keep the sun out of your eyes from the first drill to the final whistle. A clean, curved-peak cap with official YouInSports branding, sized to fit most.",
    highlights: ["Curved peak", "One size", "Official YouInSports branding"],
    details: [
      { label: "Size", value: "One size" },
      { label: "Materials & care", value: DETAILS_PENDING },
    ],
    colors: [COLORS["midnight-navy"], COLORS["chalk-white"]],
    rank: 6,
    addedAt: "2026-10-16",
    keywords: ["hat", "headwear", "baseball cap"],
  },
  {
    slug: "gym-bottle",
    name: "YouInSports Gym Bottle",
    shortName: "Gym Bottle",
    category: "accessories",
    price: 399,
    summary: "A reusable bottle to keep you going from warm-up to final whistle.",
    description:
      "Stay topped up through every session. A reusable bottle for the gym, the pitch and the commute, carrying official YouInSports branding.",
    highlights: ["Reusable, for training and travel", "Official YouInSports branding"],
    details: [
      { label: "Capacity", value: "To be confirmed" },
      { label: "Materials & care", value: DETAILS_PENDING },
    ],
    colors: [COLORS.steel, COLORS["midnight-navy"]],
    rank: 7,
    addedAt: "2026-10-12",
    keywords: ["water", "flask", "drink", "hydration", "bottle"],
  },
  {
    slug: "training-shorts",
    name: "YouInSports Training Shorts",
    shortName: "Training Shorts",
    category: "training-gear",
    price: 899,
    summary: "Training shorts for drills, runs and recovery days.",
    description:
      "Shorts that keep up with the session: cut for freedom of movement through sprints, drills and stretches, with official YouInSports branding.",
    highlights: ["Cut for freedom of movement", "Elasticated waist", "Official YouInSports branding"],
    details: [
      { label: "Fit", value: "Regular" },
      { label: "Sizes", value: "S – XXL" },
      { label: "Materials & care", value: DETAILS_PENDING },
    ],
    colors: [COLORS["midnight-navy"], COLORS.graphite],
    sizes: ["S", "M", "L", "XL", "XXL"],
    sizeChart: "shorts",
    featured: 3,
    rank: 4,
    addedAt: "2026-10-24",
    keywords: ["short", "running", "gym", "training"],
  },
  {
    slug: "sports-socks",
    name: "YouInSports Sports Socks",
    shortName: "Sports Socks",
    category: "accessories",
    price: 249,
    summary: "Everyday sports socks for training, matches and the walk home.",
    description:
      "The finishing touch to your kit. Sports socks for training, match days and everyday wear, with official YouInSports branding.",
    highlights: ["Made for training and match days", "Official YouInSports branding"],
    details: [
      { label: "Sizes", value: "S, M, L" },
      { label: "Pack size", value: "To be confirmed" },
      { label: "Materials & care", value: DETAILS_PENDING },
    ],
    colors: [COLORS["chalk-white"], COLORS["midnight-navy"]],
    sizes: ["S", "M", "L"],
    sizeChart: "socks",
    rank: 8,
    addedAt: "2026-10-08",
    keywords: ["sock", "crew socks", "ankle"],
  },
  {
    slug: "gym-bag",
    name: "YouInSports Gym Bag",
    shortName: "Gym Bag",
    category: "accessories",
    price: 1199,
    badge: "Essential",
    summary: "A roomy holdall for your kit, your shoes and everything match day needs.",
    description:
      "Everything for the session, in one bag. Room for a full kit and a pair of shoes, carrying official YouInSports branding from the changing room to the car park.",
    highlights: ["Room for a full kit and shoes", "Official YouInSports branding"],
    details: [
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Materials & care", value: DETAILS_PENDING },
    ],
    colors: [COLORS["midnight-navy"], COLORS.graphite],
    featured: 4,
    rank: 5,
    addedAt: "2026-10-20",
    keywords: ["holdall", "duffel", "duffle", "kit bag", "sports bag", "luggage"],
  },
];

const BY_SLUG = new Map(PRODUCTS.map((product) => [product.slug, product]));

export function getProduct(slug: string): Product | undefined {
  return BY_SLUG.get(slug);
}

export function getCategory(id: CategoryId): Category {
  return CATEGORIES.find((category) => category.id === id) ?? CATEGORIES[0];
}

export function getColor(product: Product, colorId: string | null | undefined): Colorway {
  return product.colors.find((color) => color.id === colorId) ?? product.colors[0];
}

/** Featured products, in their featured order. */
export const FEATURED_PRODUCTS = PRODUCTS.filter((product) => product.featured !== undefined).sort(
  (a, b) => (a.featured ?? 0) - (b.featured ?? 0),
);
