# Merchandise store: product data and how the store shows it

The store (`/merchandise`) is fully built. It shows no photographs: each product appears
as a **name tile**, its name set large on its colourway, designed in `ui/ProductArt.tsx`.
That was the owner's call on 2026-11-18, replacing the concept photos that were there
before (see [Photography](#photography-switched-off) to bring photos back later).

## The store page, top to bottom

| Section | What it shows |
|---|---|
| Main navbar | The site's own navbar, as on every page (wordmark home, Home · Products · Merchandise · Foundation · About Us · Contact Us, theme switch, menu on phones). Scrolls away |
| Merch navbar | Pinned: "Merchandise", Shop All · Apparel · Training · Accessories · Collection (the filtered department is marked; a swipeable row on phones), search, saved items, bag |
| Hero | "Built for the game." on a Midnight Navy panel beside two lead pieces as solid colour posters (the Performance T-Shirt in Signal Orange, the Training Hoodie in Graphite; `HERO_PIECES` in `store/StoreHero.tsx`) |
| Brand statement | "Made to move. Built together." |
| Shop by category | Apparel, Training, Accessories, Sports Essentials as colour blocks, each listing its products by name |
| Best sellers | The whole collection as a horizontal rail of name tiles, in `rank` order |
| Campaign | "Sport is more than a game." beside a panel of the sports in large type |
| The collection | Department tabs, search, colour filter, sort, live count, name tiles |
| Community | "One community. Every sport." on Midnight Navy |
| Newsletter | "Stay in the game." (demo, see below) |
| Footer | Store footer in deep navy |

## Name tiles

`ProductArt` draws a product from its data alone, so a new product gets a tile the moment
it is added to `products.ts`:

- **The name** (`shortName`), one word to a line, sized to the tile so the longest word
  fills about four-fifths of its width. Tiles below about 7.5rem wide (the bag, checkout,
  the sticky add bar) show just the kind of piece ("HOODIE", "BAG"). From 10rem a small
  category line sits on top; on the product page and in quick view it also names the
  colour.
- **The colour** comes from the colourway being shown. Grids use a *tint*: the brief's soft
  grey washed with the colourway, with type in the colourway itself (charcoal for light
  ones). The hero, the product page and quick view use *solid* tiles: the colourway itself
  with white or dark type, whichever reads. At night tints turn deep and their type pale.
- **Motion:** picking another colour eases the tile into it (two registered CSS colour
  properties, "Product name tiles" in `src/app/globals.css`); hovering a card eases the
  name forward a touch. Both respect reduced motion.
- On the product page, a tile per colourway under the big one switches the colour, in
  step with the colour picker.

## Shopping groups (header, tiles, tabs)

The merch navbar's links, the "Shop by category" tiles and the collection's tabs all come
from [`collections.ts`](./collections.ts). Each group is a list of the categories in
`products.ts`, so a product's place follows its own `category`:

| Group | Categories | Products today |
|---|---|---|
| Apparel | T-Shirts, Hoodies, Training Gear | Performance Tee, Oversized Tee, Training Hoodie, Training Shorts |
| Training | Training Gear | Training Shorts |
| Accessories | Accessories | Sports Cap, Gym Bottle, Sports Socks, Gym Bag |

"Sports Essentials" (the fourth tile) opens the whole range. These groupings are a
merchandising choice made for this layout, not a business decision; Training holds one
piece until more training gear is added. Edit the lists in `collections.ts` to change them.

## Editing products

Everything about a product (name, price, category, colours, sizes, copy, badge, order)
lives in [`products.ts`](./products.ts):

- **Prices** are whole Indian rupees (`price: 1499` → ₹1,499).
- **Sizes:** remove `sizes` (and `sizeChart`) for one-size products. The size picker
  disappears automatically, and quick add puts the piece straight in the bag.
- **Colours** come from the shared `COLORS` list; a colourway's `hex` is also the colour of
  its name tile. Add new colourways there; the collection's colour filter picks them up.
- **Names:** `shortName` is what the tiles set large, so keep it short (two words read
  best).
- **Order:** `rank` drives the best sellers rail and the "Featured" sort; `addedAt`
  drives "Newest". (`featured` is kept in the data but the current layout doesn't use it.)
- **Badges** ("New", "Essential") show on cards and the product page exactly as set here.

## Placeholder content to confirm before launch

These were written so the store looks complete. They are not decisions:

- **"Best sellers":** the section heading is the brief's, but the store has no sales yet,
  so nothing backs it up; the rail shows the collection in `rank` order. Change the
  heading (`TITLE` in `store/BestSellers.tsx`) if it shouldn't claim that before launch.
- Product descriptions, summaries and highlights
- Colour names and swatch colours
- Badges ("New", "Essential") and the `addedAt` dates behind "Newest"
- Size charts (marked "indicative" in the size guide)
- Detail fields marked "Details coming soon" or "To be confirmed"
- Shipping & returns pages (`/merchandise/shipping`, `/merchandise/returns`), which are placeholders
- Shipping and taxes show "To be confirmed" in the bag and at checkout
- There are no official social accounts on record, so the footer shows none

The INR prices are the demo prices from the store brief.

## How the store works today

- **Bag and wishlist** are saved in the visitor's browser (localStorage keys
  `youinsports-cart` and `youinsports-wishlist`). They survive reloads and stay in sync
  across tabs. They store only product ids, colours, sizes and quantities, so price
  changes in `products.ts` apply immediately.
- **Quick add:** with a mouse, hovering a card drops its sizes (or "Add to bag" for
  one-size pieces) into the tile's open space, in the browsed colour; on touch screens the
  card's "+" opens quick view.
- **Checkout** (`/merchandise/checkout`) validates contact and delivery details but is a
  labelled demo. Nothing is charged, sent or stored. The real order and payment hook-up
  goes in `src/features/merchandise/checkout/order.ts` (`submitOrder`).
- **Newsletter** sign-up is a labelled demo too: it validates the address and says plainly
  that nothing was stored or sent. Connect a mailing-list provider in
  `src/features/merchandise/store/NewsletterSection.tsx` (`subscribe`); a failure there
  shows an error instead of the confirmation.
- **URLs:** the store is `/merchandise`, products are `/merchandise/products/<slug>`, and
  `/shop` and `/shop/products/<slug>` redirect there. The collection's state is in the URL:
  `?category=` (`apparel`, `training`, `accessories`, or a single category such as
  `hoodies`), `?color=` (comma-separated colour ids), `?q=` and `?sort=`, so
  `/merchandise?category=apparel&color=graphite#shop` opens the collection filtered.

## Look and palette

In the light theme the store wears the brief's palette (Warm White `#F7F7F5`, Soft Grey
`#ECEAE6`, Charcoal `#17191C`, Midnight Navy `#0C2B3D`, orange `#F06B28` for the main
actions). These are set under "Merchandise store" in `src/app/globals.css` and apply only
to store pages; the dark theme keeps the site's night palette. Shared recipes (type,
buttons, fields) are in `src/features/merchandise/ui/styles.ts`.

## Logo

The store pages don't show the logo artwork: the main navbar carries the site's usual
wordmark, the merch navbar says "Merchandise" and the footer names the store in text. The
artwork (`public/brand/`) still appears on the shipping and returns placeholder pages, in
their woven-label motif (`info/StoreInfoMotif.tsx`).

## Photography (switched off)

Nothing on the store reads photographs any more. [`photos.ts`](./photos.ts) (every photo
slot, with notes) and the files under `public/merchandise/` are kept, unused, so real
photography can return. The last version of the store that showed photos is commit
`cbc06a2` ("Merch page redesigned"); its `ui/MerchImage.tsx` was the component that drew
them. Bringing photos back means drawing a photo where a `ProductArt` sits today.
