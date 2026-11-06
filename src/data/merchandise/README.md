# Merchandise store: photos and product data

The store (`/merchandise`) is fully built. A photograph slot shows a designed placeholder
until it has a photo. Today every slot except the gym bag's "Carried" shot holds a concept
photo from `assets/youinsports-merchandise-assets/`; replace them with real photography
before launch. Adding or replacing a photo takes two steps and never touches a component:

1. Put the file in `public/` at the path listed below.
2. In [`photos.ts`](./photos.ts), set that slot's `src` to the same path, without `public`.

```diff
  "performance-tee": {
-   main: { src: null, label: "Front", alt: "YouInSports Performance T-Shirt, front view" },
+   main: { src: "/merchandise/products/performance-tee/front.webp", label: "Front", alt: "YouInSports Performance T-Shirt, front view" },
```

That's all. Product cards, quick view, the product page gallery, the bag, checkout and the
wishlist all read from `photos.ts`. If a path is wrong or the file is missing, the slot
falls back to its placeholder, so you'll never see a broken-image icon. If a photo
doesn't appear, check the path first.

## Photo specs

| | Shape | Recommended size | Notes |
|---|---|---|---|
| Product photos | 4:5 portrait | 1600 × 2000 px | Same neutral background and framing for every product; product centred |
| `hero` | 4:5 portrait | 1600 × 2000 px | Store hero, beside "Wear your game." |
| `featured` | 4:5 portrait | 1600 × 2000 px | The "Featured collection" tile. It is cropped wider on tablets, so keep the subject central |
| `campaign` | 21:9 wide | 2520 × 1080 px | "Your game. Your identity." Phones crop the centre to 4:5, so keep the subject central |
| `campaignDetail` | 1:1 square | 1200 × 1200 px | Small detail shot beside the campaign line |

- **Format:** WebP is best; JPEG or PNG also work. Aim for under ~500 KB per file. Next.js
  resizes and converts automatically for each screen.
- **Alt text:** every slot already has an `alt` describing the shot. Update it if your photo
  shows something different (for example a colour or a pose).
- **Cropping:** frames always fill their shape (`object-fit: cover`). If a crop cuts off
  something important, add `position` to the slot, for example `position: "50% 30%"`
  to keep more of the top.
- **Text never sits on photos.** You can use any photograph without worrying about
  legibility.

## Where every photo goes

All product photos live in `public/merchandise/products/<product>/`. Campaign photos live in
`public/merchandise/campaign/`. Create the folders as you add files.

| Product | Slot | File |
|---|---|---|
| Performance T-Shirt | main | `/merchandise/products/performance-tee/front.webp` |
| | gallery: Back | `/merchandise/products/performance-tee/back.webp` |
| | gallery: Detail | `/merchandise/products/performance-tee/detail.webp` |
| | gallery: On model | `/merchandise/products/performance-tee/on-model.webp` |
| Oversized T-Shirt | main | `/merchandise/products/oversized-tee/front.webp` |
| | gallery: Back | `/merchandise/products/oversized-tee/back.webp` |
| | gallery: Detail | `/merchandise/products/oversized-tee/detail.webp` |
| | gallery: On model | `/merchandise/products/oversized-tee/on-model.webp` |
| Training Hoodie | main | `/merchandise/products/training-hoodie/front.webp` |
| | gallery: Back | `/merchandise/products/training-hoodie/back.webp` |
| | gallery: Detail | `/merchandise/products/training-hoodie/detail.webp` |
| | gallery: On model | `/merchandise/products/training-hoodie/on-model.webp` |
| Sports Cap | main | `/merchandise/products/sports-cap/front.webp` |
| | gallery: Side | `/merchandise/products/sports-cap/side.webp` |
| | gallery: Detail | `/merchandise/products/sports-cap/detail.webp` |
| Gym Bottle | main | `/merchandise/products/gym-bottle/front.webp` |
| | gallery: Side | `/merchandise/products/gym-bottle/side.webp` |
| | gallery: Detail | `/merchandise/products/gym-bottle/detail.webp` |
| Training Shorts | main | `/merchandise/products/training-shorts/front.webp` |
| | gallery: Back | `/merchandise/products/training-shorts/back.webp` |
| | gallery: Detail | `/merchandise/products/training-shorts/detail.webp` |
| | gallery: On model | `/merchandise/products/training-shorts/on-model.webp` |
| Sports Socks | main | `/merchandise/products/sports-socks/front.webp` |
| | gallery: Detail | `/merchandise/products/sports-socks/detail.webp` |
| | gallery: On model | `/merchandise/products/sports-socks/on-model.webp` |
| Gym Bag | main | `/merchandise/products/gym-bag/front.webp` |
| | gallery: Side | `/merchandise/products/gym-bag/side.webp` |
| | gallery: Inside | `/merchandise/products/gym-bag/inside.webp` |
| | gallery: Carried | `/merchandise/products/gym-bag/carried.webp` |

| Campaign slot | File |
|---|---|
| `hero` | `/merchandise/campaign/hero.webp` |
| `featured` | `/merchandise/campaign/featured.webp` |
| `campaign` | `/merchandise/campaign/campaign.webp` |
| `campaignDetail` | `/merchandise/campaign/detail.webp` |

The file names are suggestions. Any name works as long as `src` matches it. You can
also add or remove gallery shots: the product page shows the `main` photo first, then
each `gallery` entry, in order.

### A different cover photo per colour (optional)

To make the main photo change when a shopper picks a colour, add `byColor`, keyed by the
colour ids in `products.ts`:

```ts
"training-hoodie": {
  main: { src: "/merchandise/products/training-hoodie/front.webp", label: "Front", alt: "…" },
  byColor: {
    graphite: { src: "/merchandise/products/training-hoodie/front-graphite.webp", label: "Front", alt: "YouInSports Training Hoodie in Graphite, front view" },
  },
  gallery: [ … ],
},
```

### Replacing a photo later

Next.js caches optimised images by URL for 4 hours. When you **replace** a photo that is
already live, give the new file a new name (for example `front-v2.webp`) and update `src`.
Otherwise the old version may keep showing for a while.

## Editing products

Everything about a product (name, price, category, colours, sizes, copy, badge,
featured order) lives in [`products.ts`](./products.ts):

- **Prices** are whole Indian rupees (`price: 1499` → ₹1,499).
- **Sizes:** remove `sizes` (and `sizeChart`) for one-size products. The size picker
  disappears automatically.
- **Colours** come from the shared `COLORS` list. Add new colourways there.
- **Featured collection:** products with a `featured` number appear in the Featured
  section, in that order.
- **Sort orders:** `rank` drives "Featured"; `addedAt` drives "Newest".
- **New products** show placeholder photos automatically until you add a `photos.ts` entry.

## Placeholder content to confirm before launch

These were written so the store looks complete. They are not decisions:

- Product and campaign photos: concept images cropped from one AI contact sheet, with
  AI-drawn logo patches rather than the official artwork
- Product descriptions, summaries and highlights
- Colour names and swatch colours
- Badges ("New", "Essential") and the `addedAt` dates behind "Newest"
- Size charts (marked "indicative" in the size guide)
- Detail fields marked "Details coming soon" or "To be confirmed"
- Shipping & returns pages (`/merchandise/shipping`, `/merchandise/returns`), which are placeholders
- Shipping and taxes show "To be confirmed" in the bag and at checkout

The INR prices are the demo prices from the store brief.

## How the store works today

- **Bag and wishlist** are saved in the visitor's browser (localStorage keys
  `youinsports-cart` and `youinsports-wishlist`). They survive reloads and stay in sync
  across tabs. They store only product ids, colours, sizes and quantities, so price
  changes in `products.ts` apply immediately.
- **Checkout** (`/merchandise/checkout`) validates contact and delivery details but is a
  labelled demo. Nothing is charged, sent or stored. The real order and payment hook-up
  goes in `src/features/merchandise/checkout/order.ts` (`submitOrder`).
- **Newsletter** sign-up is a labelled demo too. Connect a mailing-list provider in
  `src/features/merchandise/store/NewsletterSection.tsx` (`subscribe`).
- **URLs:** the store is `/merchandise`, products are `/merchandise/products/<slug>`, and
  `/shop` and `/shop/products/<slug>` redirect there. Category links such as
  `/merchandise?category=hoodies#shop` open the collection filtered.

## Logo

The official logo files are in `public/brand/`: `youinsports-logo-original.png` (your
original) and `youinsports-logo-transparent.png` (the same artwork with the background
removed). The store shows the logo only through `LogoLabel`, on a paper-coloured label so
the navy "SPORTS" stays visible in dark mode. The artwork itself is never redrawn or
recoloured.
