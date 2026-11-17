import type { CategoryId, CategoryTileId, ShopGroupId } from "@/types/merchandise";

/**
 * How the store groups the catalogue for shopping: the links in the store's
 * header, the "Shop by category" tiles and the collection's tabs all read
 * from here.
 *
 * A group is a set of the categories in `products.ts`, so a product's place
 * follows its own `category` and nothing here changes a product. Groups may
 * overlap: the Training Shorts are training gear and also apparel. To move a
 * category into another group, or to add one, edit the lists below.
 *
 * These groupings are a merchandising choice made for the launch layout, not
 * a business decision. With today's eight products, Training holds one piece
 * (the shorts) until more training gear is added.
 */

export type ShopGroup = {
  id: ShopGroupId;
  label: string;
  categories: CategoryId[];
};

export const SHOP_GROUPS: ShopGroup[] = [
  { id: "apparel", label: "Apparel", categories: ["t-shirts", "hoodies", "training-gear"] },
  { id: "training", label: "Training", categories: ["training-gear"] },
  { id: "accessories", label: "Accessories", categories: ["accessories"] },
];

export function getShopGroup(id: string): ShopGroup | undefined {
  return SHOP_GROUPS.find((group) => group.id === id);
}

/**
 * The "Shop by category" tiles, in order. Each opens the collection filtered
 * to its group; "Sports Essentials" opens the whole range. Their photographs
 * live in `CATEGORY_PHOTOS` in `photos.ts`.
 */
export const CATEGORY_TILES: { id: CategoryTileId; label: string }[] = [
  { id: "apparel", label: "Apparel" },
  { id: "training", label: "Training" },
  { id: "accessories", label: "Accessories" },
  { id: "all", label: "Sports Essentials" },
];
