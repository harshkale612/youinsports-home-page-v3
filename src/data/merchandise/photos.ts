import type { CampaignPhotoId, CategoryTileId, MerchPhoto, Product, ProductPhotos } from "@/types/merchandise";

/**
 * NOT IN USE: since 2026-11-18 the store shows each product as a designed
 * name tile (`ui/ProductArt.tsx`) instead of a photograph, at the owner's
 * request, and nothing imports this file. It is kept, with the files under
 * `public/merchandise/`, so real photography can return later: see
 * "Photography" in this folder's README.
 *
 * Every photograph in the merchandise store, in one place.
 *
 * Each slot starts as `src: null`, which renders a designed placeholder at the
 * slot's exact size. To add a photograph:
 *
 *   1. Put the file in `public/` at the path shown in the slot's comment.
 *   2. Set `src` to that path (it starts with `/merchandise/…`, no `public`).
 *
 * Nothing else changes: cards, the gallery, the cart and the campaign sections
 * all read from here. A path that doesn't load falls back to the placeholder,
 * so a typo never shows a broken image. Full guide: `README.md` in this folder.
 *
 * Shapes: product shots are 4:5 portrait (1600 × 2000 px recommended).
 * Campaign sizes are listed on each slot below.
 *
 * Current photos are concept images from `assets/youinsports-merchandise-assets/`
 * (crops of one AI contact sheet, most under 750 px wide, with AI-drawn logo
 * patches), with the pack's blurred filler bands cut away. The `-v2` files are
 * the same shots white-balanced to one studio grey so the grid reads as one
 * shoot. Treat them all as placeholders until a real shoot: replace a file
 * under a new name (see the README's "Replacing a photo later").
 */

const PRODUCT_DIR = "/merchandise/products";
const CAMPAIGN_DIR = "/merchandise/campaign";

/** Paths are documented next to each slot; keep files under these folders. */
export const PHOTO_FOLDERS = { products: PRODUCT_DIR, campaign: CAMPAIGN_DIR } as const;

export const PRODUCT_PHOTOS: Record<string, ProductPhotos> = {
  "performance-tee": {
    // public/merchandise/products/performance-tee/front-v2.webp
    main: { src: "/merchandise/products/performance-tee/front-v2.webp", label: "Front", alt: "YouInSports Performance T-Shirt, front view" },
    gallery: [
      // …/performance-tee/back-v2.webp
      { src: "/merchandise/products/performance-tee/back-v2.webp", label: "Back", alt: "YouInSports Performance T-Shirt, back view" },
      // …/performance-tee/detail.webp
      { src: "/merchandise/products/performance-tee/detail.webp", label: "Detail", alt: "Close-up of the YouInSports Performance T-Shirt fabric and logo" },
      // …/performance-tee/on-model-v2.webp
      { src: "/merchandise/products/performance-tee/on-model-v2.webp", label: "On model", alt: "Athlete wearing the YouInSports Performance T-Shirt" },
    ],
  },
  "oversized-tee": {
    // public/merchandise/products/oversized-tee/front-v2.webp
    main: { src: "/merchandise/products/oversized-tee/front-v2.webp", label: "Front", alt: "YouInSports Oversized T-Shirt, front view" },
    gallery: [
      // …/oversized-tee/back-v2.webp
      { src: "/merchandise/products/oversized-tee/back-v2.webp", label: "Back", alt: "YouInSports Oversized T-Shirt, back view" },
      // …/oversized-tee/detail.webp
      { src: "/merchandise/products/oversized-tee/detail.webp", label: "Detail", alt: "Close-up of the YouInSports Oversized T-Shirt logo" },
      // …/oversized-tee/on-model-v2.webp
      { src: "/merchandise/products/oversized-tee/on-model-v2.webp", label: "On model", alt: "Person wearing the YouInSports Oversized T-Shirt" },
    ],
  },
  "training-hoodie": {
    // public/merchandise/products/training-hoodie/front-v2.webp
    main: { src: "/merchandise/products/training-hoodie/front-v2.webp", label: "Front", alt: "YouInSports Training Hoodie, front view" },
    gallery: [
      // …/training-hoodie/back-v2.webp
      { src: "/merchandise/products/training-hoodie/back-v2.webp", label: "Back", alt: "YouInSports Training Hoodie, back view" },
      // …/training-hoodie/detail.webp
      { src: "/merchandise/products/training-hoodie/detail.webp", label: "Detail", alt: "Close-up of the logo on the YouInSports Training Hoodie" },
      // …/training-hoodie/on-model-v2.webp
      { src: "/merchandise/products/training-hoodie/on-model-v2.webp", label: "On model", alt: "Athlete wearing the YouInSports Training Hoodie" },
    ],
  },
  "sports-cap": {
    // public/merchandise/products/sports-cap/front-v2.webp
    main: { src: "/merchandise/products/sports-cap/front-v2.webp", label: "Front", alt: "YouInSports Sports Cap, front view" },
    gallery: [
      // …/sports-cap/side-v2.webp
      { src: "/merchandise/products/sports-cap/side-v2.webp", label: "Side", alt: "YouInSports Sports Cap, side view" },
      // …/sports-cap/detail.webp
      { src: "/merchandise/products/sports-cap/detail.webp", label: "Detail", alt: "Close-up of the logo on the YouInSports Sports Cap" },
    ],
  },
  "gym-bottle": {
    // public/merchandise/products/gym-bottle/front-v2.webp
    main: { src: "/merchandise/products/gym-bottle/front-v2.webp", label: "Front", alt: "YouInSports Gym Bottle, front view" },
    gallery: [
      // …/gym-bottle/side-v2.webp
      { src: "/merchandise/products/gym-bottle/side-v2.webp", label: "Side", alt: "YouInSports Gym Bottle, side view" },
      // …/gym-bottle/detail.webp
      { src: "/merchandise/products/gym-bottle/detail.webp", label: "Detail", alt: "Close-up of the logo on the YouInSports Gym Bottle" },
    ],
  },
  "training-shorts": {
    // public/merchandise/products/training-shorts/front-v2.webp
    main: { src: "/merchandise/products/training-shorts/front-v2.webp", label: "Front", alt: "YouInSports Training Shorts, front view" },
    gallery: [
      // …/training-shorts/back-v2.webp
      { src: "/merchandise/products/training-shorts/back-v2.webp", label: "Back", alt: "YouInSports Training Shorts, back view" },
      // …/training-shorts/detail.webp
      { src: "/merchandise/products/training-shorts/detail.webp", label: "Detail", alt: "Close-up of the YouInSports Training Shorts waistband" },
      // …/training-shorts/on-model.webp
      { src: "/merchandise/products/training-shorts/on-model.webp", label: "On model", alt: "Athlete wearing the YouInSports Training Shorts" },
    ],
  },
  "sports-socks": {
    // public/merchandise/products/sports-socks/front-v2.webp
    main: { src: "/merchandise/products/sports-socks/front-v2.webp", label: "Front", alt: "YouInSports Sports Socks" },
    gallery: [
      // …/sports-socks/detail.webp
      { src: "/merchandise/products/sports-socks/detail.webp", label: "Detail", alt: "Close-up of the YouInSports Sports Socks logo" },
      // …/sports-socks/on-model.webp
      { src: "/merchandise/products/sports-socks/on-model.webp", label: "On model", alt: "Athlete wearing YouInSports Sports Socks" },
    ],
  },
  "gym-bag": {
    // public/merchandise/products/gym-bag/front-v2.webp
    main: { src: "/merchandise/products/gym-bag/front-v2.webp", label: "Front", alt: "YouInSports Gym Bag, front view" },
    gallery: [
      // …/gym-bag/side-v2.webp
      { src: "/merchandise/products/gym-bag/side-v2.webp", label: "Side", alt: "YouInSports Gym Bag, side view" },
      // …/gym-bag/inside.webp
      { src: "/merchandise/products/gym-bag/inside.webp", label: "Inside", alt: "Inside the YouInSports Gym Bag" },
      // …/gym-bag/carried.webp — still a placeholder: the concept pack has no
      // carried-bag shot (its carried.webp is the collection flat-lay).
      { src: null, label: "Carried", alt: "YouInSports Gym Bag carried over the shoulder" },
    ],
  },
};

/**
 * The store page's editorial photography.
 *
 * `hero` + `heroSecondary`  The hero's pair of portraits, beside "Built for the game."
 *                           Tall frames: 4:5 on phones, about 3:5 on desktop, so keep
 *                           the athlete central. 1600 × 2000 px or larger.
 * `campaign`                "Sport is more than a game." A full-width band: 21:9 on
 *                           desktop, 16:9 on tablets, 4:5 on phones (centre crop).
 *                           2880 × 1234 px or larger.
 * `community`               "One community. Every sport." 4:5 portrait, 1600 × 2000 px.
 *
 * Today these are concept images. None was shot at these sizes: the hero
 * pair reuses the sharpest athlete shots in the pack (the product galleries'
 * on-model photos, about 600 px wide), the campaign band is 744 px wide and
 * the community portrait 374 px, so they look soft on large screens. The
 * brief's multi-sport campaign photography (football, cricket, basketball,
 * running, training) doesn't exist yet; see the README.
 */
export const CAMPAIGN_PHOTOS: Record<CampaignPhotoId, MerchPhoto> = {
  hero: {
    // Shared with the Performance T-Shirt's gallery.
    src: "/merchandise/products/performance-tee/on-model-v2.webp",
    label: "Campaign portrait",
    alt: "Athlete wearing the YouInSports Performance T-Shirt",
    product: "performance-tee",
  },
  heroSecondary: {
    // Shared with the Training Hoodie's gallery.
    src: "/merchandise/products/training-hoodie/on-model-v2.webp",
    label: "Campaign portrait",
    alt: "Athlete wearing the YouInSports Training Hoodie",
    product: "training-hoodie",
  },
  campaign: {
    src: "/merchandise/campaign/campaign.webp",
    label: "Campaign photograph",
    alt: "Three athletes wearing the YouInSports collection outdoors",
    // The concept shot is 2:1 with heads near the top edge; wide frames crop
    // it vertically, so keep the top.
    position: "50% 0%",
  },
  community: {
    src: "/merchandise/campaign/hero.webp",
    label: "Community portrait",
    alt: "Athlete in a YouInSports T-Shirt looking up at an open sky",
    position: "50% 30%",
  },
};

/**
 * The "Shop by category" tiles (4:5 frames). Until there is lifestyle
 * photography for each group, they reuse shots from the product galleries
 * and the collection flat-lay.
 */
export const CATEGORY_PHOTOS: Record<CategoryTileId, MerchPhoto> = {
  apparel: {
    src: "/merchandise/products/oversized-tee/on-model-v2.webp",
    label: "Apparel",
    alt: "Athlete wearing the YouInSports Oversized T-Shirt",
  },
  training: {
    src: "/merchandise/products/training-shorts/on-model.webp",
    label: "Training",
    alt: "Athlete wearing the YouInSports Training Shorts",
  },
  accessories: {
    src: "/merchandise/products/sports-cap/side-v2.webp",
    label: "Accessories",
    alt: "The YouInSports Sports Cap",
  },
  all: {
    src: "/merchandise/campaign/featured.webp",
    label: "Sports Essentials",
    alt: "The YouInSports collection laid out: sweatshirt, hoodie, shorts, cap and bottle",
    // A landscape flat-lay in a portrait frame: keep the hoodie, cap and bottle.
    position: "82% 50%",
  },
};

/**
 * A product's photographs, with the shopper's colour applied to the cover.
 * Falls back to placeholder slots for a product that isn't configured yet,
 * so adding a product to the catalogue never breaks a page.
 */
export function getProductPhotos(product: Product, colorId?: string | null): ProductPhotos {
  const configured = PRODUCT_PHOTOS[product.slug] ?? {
    main: { src: null, label: "Front", alt: `${product.name}, front view` },
    gallery: [],
  };
  const main = (colorId && configured.byColor?.[colorId]) || configured.main;
  return { ...configured, main };
}

/** The cover first, then the rest of the gallery: everything the product page shows. */
export function getProductGallery(product: Product, colorId?: string | null): MerchPhoto[] {
  const { main, gallery } = getProductPhotos(product, colorId);
  return [main, ...gallery];
}

/**
 * The second look a product card cross-fades to on hover: the on-model shot
 * when there is one, otherwise the next real view (back, side). Close-ups
 * are skipped, and so is anything without a photograph yet, so the swap
 * only ever shows a genuine alternate.
 */
export function getHoverPhoto(product: Product): MerchPhoto | null {
  const shots = getProductPhotos(product).gallery.filter((photo) => photo.src);
  return (
    shots.find((photo) => photo.label === "On model") ??
    shots.find((photo) => photo.label !== "Detail") ??
    null
  );
}
