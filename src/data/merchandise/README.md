# Merchandise store: photos and product data

The store (`/merchandise`) is fully built. A photograph slot shows a designed placeholder
(the studio grey with the shot's name) until it has a photo. Today every slot except the
gym bag's "Carried" shot holds a concept photo; replace them with real photography before
launch (see [Missing and interim photography](#missing-and-interim-photography)). Adding
or replacing a photo takes two steps and never touches a component:

1. Put the file in `public/` at the path listed below.
2. In [`photos.ts`](./photos.ts), set that slot's `src` to the same path, without `public`.

```diff
  "gym-bag": {
    …
-     { src: null, label: "Carried", alt: "YouInSports Gym Bag carried over the shoulder" },
+     { src: "/merchandise/products/gym-bag/carried.webp", label: "Carried", alt: "YouInSports Gym Bag carried over the shoulder" },
```

That's all. Product cards, quick view, the product page gallery, the bag, checkout, the
wishlist and the header's search all read from `photos.ts`. If a path is wrong or the file
is missing, the slot falls back to its placeholder, so you'll never see a broken-image
icon. If a photo doesn't appear, check the path first.

## The store page, top to bottom

| Section | What it shows | Photos from |
|---|---|---|
| Header | A slim row with the rest of the site (Home, Products, Merchandise, Foundation, About Us, Contact Us; scrolls away), then the sticky store bar: logo (goes home), Shop All · Apparel · Training · Accessories · Collection, search, saved items, bag, theme, menu | — |
| Hero | "Built for the game." on a Midnight Navy panel beside two portraits | `CAMPAIGN_PHOTOS.hero`, `.heroSecondary` |
| Brand statement | "Made to move. Built together." | — |
| Shop by category | Apparel, Training, Accessories, Sports Essentials (the full range) | `CATEGORY_PHOTOS` |
| Best sellers | The whole collection as a horizontal rail, in `rank` order | product `main` photos |
| Campaign | "Sport is more than a game." | `CAMPAIGN_PHOTOS.campaign` |
| The collection | Department tabs, search, colour filter, sort, live count | product `main` photos |
| Community | "One community. Every sport." on Midnight Navy | `CAMPAIGN_PHOTOS.community` |
| Newsletter | "Stay in the game." (demo, see below) | — |
| Footer | Store footer in deep navy | — |

Product cards cross-fade to a second photograph on hover: the product's "On model" shot,
or its next real view (back, side) when there's no on-model shot. Close-ups are never
used for this. See `getHoverPhoto` in `photos.ts`.

## Photo specs

| | Shape | Recommended size | Notes |
|---|---|---|---|
| Product photos | 4:5 portrait | 1600 × 2000 px | Same neutral background and framing for every product; product centred |
| `hero`, `heroSecondary` | Tall portrait | 1600 × 2000 px or larger | Cropped to about 3:5 on desktop and 4:5 on phones (phones show `hero` only). Keep the athlete central |
| `campaign` | Wide | 2880 × 1440 px or larger | 2:1 on desktop, 16:9 on tablets, 4:5 centre crop on phones |
| `community` | 4:5 portrait | 1600 × 2000 px | Beside "One community. Every sport." |
| Category tiles | 4:5 portrait | 1600 × 2000 px | One lifestyle or product photograph per department |

- **Format:** WebP is best; JPEG or PNG also work. Aim for under ~500 KB per file. Next.js
  resizes and converts automatically for each screen.
- **Alt text:** every slot already has an `alt` describing the shot. Update it if your photo
  shows something different (for example a colour or a pose).
- **Cropping:** frames fill their shape (`object-fit: cover`). If a crop cuts off something
  important, add `position` to the slot, for example `position: "50% 30%"` to keep more of
  the top. For isolated product shots on a transparent or differently shaped canvas,
  `MerchImage` also takes `fit="contain"`, which shows the whole picture on the studio grey.
- **Text never sits on photos.** You can use any photograph without worrying about
  legibility.
- **Shoppable hero:** a campaign photo can name the product it shows (`product: "<slug>"`),
  and the hero puts a small link to it on the photo.

## Where every photo goes

Product photos live in `public/merchandise/products/<product>/`; campaign photos in
`public/merchandise/campaign/`.

| Product | Slot | File |
|---|---|---|
| Performance T-Shirt | main | `/merchandise/products/performance-tee/front-v2.webp` |
| | gallery: Back | `/merchandise/products/performance-tee/back-v2.webp` |
| | gallery: Detail | `/merchandise/products/performance-tee/detail.webp` |
| | gallery: On model | `/merchandise/products/performance-tee/on-model-v2.webp` |
| Oversized T-Shirt | main | `/merchandise/products/oversized-tee/front-v2.webp` |
| | gallery: Back | `/merchandise/products/oversized-tee/back-v2.webp` |
| | gallery: Detail | `/merchandise/products/oversized-tee/detail.webp` |
| | gallery: On model | `/merchandise/products/oversized-tee/on-model-v2.webp` |
| Training Hoodie | main | `/merchandise/products/training-hoodie/front-v2.webp` |
| | gallery: Back | `/merchandise/products/training-hoodie/back-v2.webp` |
| | gallery: Detail | `/merchandise/products/training-hoodie/detail.webp` |
| | gallery: On model | `/merchandise/products/training-hoodie/on-model-v2.webp` |
| Sports Cap | main | `/merchandise/products/sports-cap/front-v2.webp` |
| | gallery: Side | `/merchandise/products/sports-cap/side-v2.webp` |
| | gallery: Detail | `/merchandise/products/sports-cap/detail.webp` |
| Gym Bottle | main | `/merchandise/products/gym-bottle/front-v2.webp` |
| | gallery: Side | `/merchandise/products/gym-bottle/side-v2.webp` |
| | gallery: Detail | `/merchandise/products/gym-bottle/detail.webp` |
| Training Shorts | main | `/merchandise/products/training-shorts/front-v2.webp` |
| | gallery: Back | `/merchandise/products/training-shorts/back-v2.webp` |
| | gallery: Detail | `/merchandise/products/training-shorts/detail.webp` |
| | gallery: On model | `/merchandise/products/training-shorts/on-model.webp` |
| Sports Socks | main | `/merchandise/products/sports-socks/front-v2.webp` |
| | gallery: Detail | `/merchandise/products/sports-socks/detail.webp` |
| | gallery: On model | `/merchandise/products/sports-socks/on-model.webp` |
| Gym Bag | main | `/merchandise/products/gym-bag/front-v2.webp` |
| | gallery: Side | `/merchandise/products/gym-bag/side-v2.webp` |
| | gallery: Inside | `/merchandise/products/gym-bag/inside.webp` |
| | gallery: Carried | **missing**: add `/merchandise/products/gym-bag/carried.webp` |

| Store slot (`photos.ts`) | File today |
|---|---|
| `CAMPAIGN_PHOTOS.hero` | `/merchandise/products/performance-tee/on-model-v2.webp` (shared with the gallery) |
| `CAMPAIGN_PHOTOS.heroSecondary` | `/merchandise/products/training-hoodie/on-model-v2.webp` (shared with the gallery) |
| `CAMPAIGN_PHOTOS.campaign` | `/merchandise/campaign/campaign.webp` |
| `CAMPAIGN_PHOTOS.community` | `/merchandise/campaign/hero.webp` |
| `CATEGORY_PHOTOS.apparel` | `/merchandise/products/oversized-tee/on-model-v2.webp` |
| `CATEGORY_PHOTOS.training` | `/merchandise/products/training-shorts/on-model.webp` |
| `CATEGORY_PHOTOS.accessories` | `/merchandise/products/sports-cap/side-v2.webp` |
| `CATEGORY_PHOTOS.all` | `/merchandise/campaign/featured.webp` |

`/merchandise/campaign/detail.webp` (the logo-patch close-up) is no longer used by the page.

The file names are suggestions. Any name works as long as `src` matches it. You can
also add or remove gallery shots: the product page shows the `main` photo first, then
each `gallery` entry, in order.

### A different cover photo per colour (optional)

To make the main photo change when a shopper picks a colour, add `byColor`, keyed by the
colour ids in `products.ts`:

```ts
"training-hoodie": {
  main: { src: "/merchandise/products/training-hoodie/front-v2.webp", label: "Front", alt: "…" },
  byColor: {
    graphite: { src: "/merchandise/products/training-hoodie/front-graphite.webp", label: "Front", alt: "YouInSports Training Hoodie in Graphite, front view" },
  },
  gallery: [ … ],
},
```

### Replacing a photo later

Next.js caches optimised images by URL for 4 hours. When you **replace** a photo that is
already live, give the new file a new name (for example `front-v3.webp`) and update `src`.
Otherwise the old version may keep showing for a while.

## Missing and interim photography

Everything here is concept imagery: crops of one AI-generated contact sheet (the pack in
`assets/youinsports-merchandise-assets/`), most under 750 px wide, with AI-drawn logo
patches rather than the official artwork. It is soft on large screens and must be replaced
by a real shoot before launch. Specifically:

- **Hero:** no campaign photography exists for it. It borrows the two sharpest on-model
  product shots (about 600 px wide). Wanted: cinematic athletes in YouInSports kit in a
  natural athletic setting.
- **Campaign band:** the brief's multi-sport campaign photography (football, cricket,
  basketball, running, training) does not exist. The current image is a 744 px concept
  shot of three people standing, so the band is held to about three-fifths of the screen
  width (it turns visibly soft when stretched edge to edge). With a real 2880 px+ photo,
  `CampaignSection.tsx` explains how to run it full width.
- **Community portrait:** a 374 px concept image, shown no wider than 26rem for that reason.
- **Category tiles:** no dedicated lifestyle shots; they reuse product gallery photos and
  the collection flat-lay.
- **Gym Bag "Carried":** no photo yet (shows the placeholder).

**Colour-matched files (`-v2`).** The concept shots were lit inconsistently: the studio
grey behind them ranged from `#cfc7bf` to `#e3dedc`, so neighbouring tiles visibly
differed. The 18 studio shots whose border is mostly backdrop (fronts, backs, sides and
the three upper-body on-model shots) were white-balanced so their backdrop matches one
grey (`#dcd7d3`): one gain per colour channel per photo (between about −4% and +10%),
with highlights eased rather than clipped. Nothing was added or removed from any picture. They were saved
under new names (`-v2`) because of the image cache above; the originals are in git
history and in the asset pack. Close-ups, the gym bag's inside shot and the two leg shots
(shorts and socks on model) were left as they were.

## Shopping groups (header, tiles, tabs)

The header's links, the "Shop by category" tiles and the collection's tabs all come from
[`collections.ts`](./collections.ts). Each group is a list of the categories in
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
- **Colours** come from the shared `COLORS` list. Add new colourways there; the
  collection's colour filter picks them up automatically.
- **Order:** `rank` drives the best sellers rail and the "Featured" sort; `addedAt`
  drives "Newest". (`featured` is kept in the data but the current layout doesn't use it.)
- **Badges** ("New", "Essential") show on cards and the product page exactly as set here.
- **New products** show placeholder photos automatically until you add a `photos.ts` entry.

## Placeholder content to confirm before launch

These were written so the store looks complete. They are not decisions:

- **"Best sellers":** the section heading is the brief's, but the store has no sales yet,
  so nothing backs it up; the rail shows the collection in `rank` order. Change the
  heading (`TITLE` in `store/BestSellers.tsx`) if it shouldn't claim that before launch.
- All photography (see above), including AI-drawn logo patches rather than the official
  artwork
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
- **Quick add:** with a mouse, hovering a card shows its sizes (or "Add to bag" for
  one-size pieces) in the browsed colour; on touch screens the card's "+" opens quick view.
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

The official logo files are in `public/brand/`: `youinsports-logo-original.png` (your
original) and `youinsports-logo-transparent.png` (the same artwork with the background
removed). The store shows the logo through `LogoMark` (the store bar, the menu and the
footer) and `LogoLabel` (a woven-label plate, on the policy pages and the product 404).
By day the artwork sits straight on the page; at night, and on the navy footer, it sits on
a small warm-white plate so its navy "SPORTS" stays visible. The artwork itself is never
redrawn or recoloured.
