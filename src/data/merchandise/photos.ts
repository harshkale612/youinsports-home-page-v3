import type { CampaignPhotoId, MerchPhoto, Product, ProductPhotos } from "@/types/merchandise";

/**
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
 */

const PRODUCT_DIR = "/merchandise/products";
const CAMPAIGN_DIR = "/merchandise/campaign";

/** Paths are documented next to each slot; keep files under these folders. */
export const PHOTO_FOLDERS = { products: PRODUCT_DIR, campaign: CAMPAIGN_DIR } as const;

export const PRODUCT_PHOTOS: Record<string, ProductPhotos> = {
  "performance-tee": {
    // public/merchandise/products/performance-tee/front.webp
    main: { src: null, label: "Front", alt: "YouInSports Performance T-Shirt, front view" },
    gallery: [
      // …/performance-tee/back.webp
      { src: null, label: "Back", alt: "YouInSports Performance T-Shirt, back view" },
      // …/performance-tee/detail.webp
      { src: null, label: "Detail", alt: "Close-up of the YouInSports Performance T-Shirt fabric and logo" },
      // …/performance-tee/on-model.webp
      { src: null, label: "On model", alt: "Athlete wearing the YouInSports Performance T-Shirt" },
    ],
  },
  "oversized-tee": {
    // public/merchandise/products/oversized-tee/front.webp
    main: { src: null, label: "Front", alt: "YouInSports Oversized T-Shirt, front view" },
    gallery: [
      // …/oversized-tee/back.webp
      { src: null, label: "Back", alt: "YouInSports Oversized T-Shirt, back view" },
      // …/oversized-tee/detail.webp
      { src: null, label: "Detail", alt: "Close-up of the YouInSports Oversized T-Shirt logo" },
      // …/oversized-tee/on-model.webp
      { src: null, label: "On model", alt: "Person wearing the YouInSports Oversized T-Shirt" },
    ],
  },
  "training-hoodie": {
    // public/merchandise/products/training-hoodie/front.webp
    main: { src: null, label: "Front", alt: "YouInSports Training Hoodie, front view" },
    gallery: [
      // …/training-hoodie/back.webp
      { src: null, label: "Back", alt: "YouInSports Training Hoodie, back view" },
      // …/training-hoodie/detail.webp
      { src: null, label: "Detail", alt: "Close-up of the YouInSports Training Hoodie hood and logo" },
      // …/training-hoodie/on-model.webp
      { src: null, label: "On model", alt: "Athlete wearing the YouInSports Training Hoodie" },
    ],
  },
  "sports-cap": {
    // public/merchandise/products/sports-cap/front.webp
    main: { src: null, label: "Front", alt: "YouInSports Sports Cap, front view" },
    gallery: [
      // …/sports-cap/side.webp
      { src: null, label: "Side", alt: "YouInSports Sports Cap, side view" },
      // …/sports-cap/detail.webp
      { src: null, label: "Detail", alt: "Close-up of the logo on the YouInSports Sports Cap" },
    ],
  },
  "gym-bottle": {
    // public/merchandise/products/gym-bottle/front.webp
    main: { src: null, label: "Front", alt: "YouInSports Gym Bottle, front view" },
    gallery: [
      // …/gym-bottle/side.webp
      { src: null, label: "Side", alt: "YouInSports Gym Bottle, side view" },
      // …/gym-bottle/detail.webp
      { src: null, label: "Detail", alt: "Close-up of the YouInSports Gym Bottle lid and logo" },
    ],
  },
  "training-shorts": {
    // public/merchandise/products/training-shorts/front.webp
    main: { src: null, label: "Front", alt: "YouInSports Training Shorts, front view" },
    gallery: [
      // …/training-shorts/back.webp
      { src: null, label: "Back", alt: "YouInSports Training Shorts, back view" },
      // …/training-shorts/detail.webp
      { src: null, label: "Detail", alt: "Close-up of the YouInSports Training Shorts waistband" },
      // …/training-shorts/on-model.webp
      { src: null, label: "On model", alt: "Athlete training in the YouInSports Training Shorts" },
    ],
  },
  "sports-socks": {
    // public/merchandise/products/sports-socks/front.webp
    main: { src: null, label: "Front", alt: "YouInSports Sports Socks" },
    gallery: [
      // …/sports-socks/detail.webp
      { src: null, label: "Detail", alt: "Close-up of the YouInSports Sports Socks logo" },
      // …/sports-socks/on-model.webp
      { src: null, label: "On model", alt: "YouInSports Sports Socks worn with trainers" },
    ],
  },
  "gym-bag": {
    // public/merchandise/products/gym-bag/front.webp
    main: { src: null, label: "Front", alt: "YouInSports Gym Bag, front view" },
    gallery: [
      // …/gym-bag/side.webp
      { src: null, label: "Side", alt: "YouInSports Gym Bag, side view" },
      // …/gym-bag/inside.webp
      { src: null, label: "Inside", alt: "Inside the YouInSports Gym Bag" },
      // …/gym-bag/carried.webp
      { src: null, label: "Carried", alt: "YouInSports Gym Bag carried over the shoulder" },
    ],
  },
};

/**
 * The store's campaign photography.
 *
 * `hero`           public/merchandise/campaign/hero.webp       4:5 portrait, 1600 × 2000 px
 * `featured`       public/merchandise/campaign/featured.webp   4:5 portrait, 1600 × 2000 px
 * `campaign`       public/merchandise/campaign/campaign.webp   wide 21:9, 2520 × 1080 px (phones crop the centre to 4:5)
 * `campaignDetail` public/merchandise/campaign/detail.webp     square 1:1, 1200 × 1200 px
 */
export const CAMPAIGN_PHOTOS: Record<CampaignPhotoId, MerchPhoto> = {
  hero: {
    src: null,
    label: "Campaign photograph",
    alt: "Athletes wearing the YouInSports collection",
  },
  featured: {
    src: null,
    label: "Collection photograph",
    alt: "The YouInSports essentials collection",
  },
  campaign: {
    src: null,
    label: "Lifestyle campaign",
    alt: "YouInSports athletes in training",
  },
  campaignDetail: {
    src: null,
    label: "Detail shot",
    alt: "Close-up of YouInSports merchandise",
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
