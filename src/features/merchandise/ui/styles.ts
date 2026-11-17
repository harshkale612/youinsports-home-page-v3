/**
 * The store's visual recipes, shared so every page of it speaks one language:
 * product first, quiet type, square photographs, small-radius controls, and
 * orange only on the actions that matter.
 *
 * Built only from theme tokens (`text-fg`, `tint`, `bg-void`, `--store-*`…),
 * so everything follows the light/dark switch. In daylight the store's tokens
 * take the brief's palette (see "Merchandise store" in `globals.css`).
 */

/** The site's house easing (motion `ease` arrays). */
export const EASE = [0.16, 1, 0.3, 1] as const;

/** A block easing in as it scrolls into view, once. Short and small on purpose. */
export const REVEAL = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -10% 0px" },
  transition: { duration: 0.7, ease: EASE },
} as const;

/*
 * Font size comes BEFORE line-height in every recipe: tailwind-merge (`cn`)
 * treats a later `text-[size]` as overriding an earlier `leading-*` and drops
 * the leading. Keep that order when composing (`cn(TYPE.section, "...")`).
 */
export const TYPE = {
  /** The store hero's headline. */
  hero: "text-[clamp(3rem,13vw,4.75rem)] md:text-[clamp(3.75rem,8vw,5.5rem)] lg:text-[clamp(3.5rem,5.4vw,5.75rem)] font-display font-bold uppercase leading-[0.9] tracking-[-0.03em]",
  /** Section headlines: "BEST SELLERS", "MADE TO MOVE. BUILT TOGETHER." */
  section:
    "text-[clamp(1.9rem,3.6vw,3.1rem)] font-display font-bold uppercase leading-[0.96] tracking-[-0.022em] text-balance",
  /** Smaller headlines (related products, page headers). Use this rather than resizing `section`. */
  sectionSm:
    "text-[clamp(1.6rem,2.6vw,2.3rem)] font-display font-bold uppercase leading-[0.98] tracking-[-0.018em] text-balance",
  /** Panel and page titles (product name, "Your bag", "Checkout"). */
  title: "text-[clamp(1.6rem,2.4vw,2.15rem)] font-display font-semibold leading-[1.06] tracking-[-0.022em] text-balance",
  /** Small label that opens a block. */
  eyebrow: "font-display text-[0.7rem] font-semibold tracking-[0.22em] text-muted uppercase",
  /** Field labels, table heads, meta. */
  label: "font-display text-[0.66rem] font-semibold tracking-[0.18em] text-faint uppercase",
  body: "text-pretty text-[1rem] leading-[1.65] text-muted md:text-[1.0625rem]",
  /** A product's name in grids, the bag and search. */
  name: "font-display text-[0.95rem] font-medium leading-snug tracking-[-0.005em] text-fg",
  /** Prices: tabular so they don't jitter as quantities change. */
  price: "tabular font-display font-medium tracking-[-0.005em] text-fg",
} as const;

/**
 * Buttons. Square-shouldered (4px), flat, uppercase and tracked. `primary`
 * is the orange call to action (navy ink on orange: the logo's pairing, and
 * the one that clears AA); `solid` inverts the page; `outline` is the quiet
 * second choice. `rounded-[4px]!` holds the radius when keyboard-focused,
 * where the site's global `:focus-visible` rule would otherwise reshape it.
 */
export const BUTTON = {
  base: "relative inline-flex shrink-0 items-center justify-center gap-2.5 rounded-[4px]! font-display font-semibold whitespace-nowrap uppercase transition-[background-color,color,border-color,opacity,scale] duration-300 ease-out select-none active:scale-[0.985] disabled:pointer-events-none disabled:opacity-40",
  size: {
    sm: "h-10 px-4 text-[0.66rem] tracking-[0.14em]",
    md: "h-12 px-6 text-[0.7rem] tracking-[0.16em]",
    lg: "h-[3.25rem] px-8 text-[0.72rem] tracking-[0.16em]",
  },
  variant: {
    primary: "bg-[var(--store-orange)] text-ink hover:bg-[var(--store-orange-hover)]",
    solid: "bg-fg text-void hover:opacity-[0.86]",
    outline: "border border-tint/25 text-fg hover:border-fg",
    ghost: "text-muted hover:text-fg",
  },
} as const;

/**
 * A text link with an arrow ("Shop now →"): uppercase and tracked, its hairline
 * underline firming up and the arrow nudging forward on hover. Pair with
 * `ARROW_LINK_LINE` on the label span and `ARROW_LINK_ICON` on the icon.
 */
export const ARROW_LINK =
  "group/link inline-flex items-center gap-2 rounded-[2px]! font-display text-[0.7rem] font-semibold tracking-[0.16em] text-fg uppercase";
export const ARROW_LINK_LINE =
  "underline decoration-current/30 decoration-1 underline-offset-[6px] transition-[text-decoration-color] duration-300 group-hover/link:decoration-current";
export const ARROW_LINK_ICON = "size-3.5 shrink-0 transition-transform duration-300 ease-out group-hover/link:translate-x-1";

/**
 * A round icon control (the gallery's arrows, a dialog's close). Quiet: no
 * ring, no shadow, a light ground so it reads over a photograph.
 * `rounded-full!` keeps it round when keyboard-focused (see BUTTON).
 */
export const ICON_BUTTON =
  "relative inline-flex size-10 shrink-0 items-center justify-center rounded-full! bg-bg/85 text-fg backdrop-blur-md transition-[background-color,color,scale,opacity] duration-300 hover:bg-bg active:scale-95 disabled:pointer-events-none disabled:opacity-35";

/** A bare icon control in a bar or panel: no ground until hovered. */
export const BAR_ICON =
  "relative inline-flex size-10 shrink-0 items-center justify-center rounded-full! text-fg transition-[background-color,color,scale] duration-300 hover:bg-tint/[0.06] active:scale-95";

/**
 * A selectable box (sizes, filter chips): a hairline frame, filled with the
 * page's ink once chosen.
 */
export const CHOICE = {
  base: "relative isolate inline-flex items-center justify-center gap-2 rounded-[4px]! border font-display font-medium transition-[color,border-color,background-color] duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
  idle: "border-tint/15 text-fg hover:border-tint/55",
  selected: "border-fg bg-fg text-void",
} as const;

/* Text fields. The global `:focus-visible` rule would square the corners and
   add an outline, so fields opt out with `!` and draw their own focus ring. */
export const FIELD =
  "w-full rounded-[4px]! border bg-bg px-4 text-[0.95rem] text-fg outline-none! transition-[border-color,box-shadow] duration-200 placeholder:text-faint";
export const FIELD_OK =
  "border-tint/20 hover:border-tint/40 focus:border-fg focus:shadow-[0_0_0_3px_rgb(var(--accent-rgb)/0.16)]";
export const FIELD_ERROR =
  "border-error-line focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-error)_20%,transparent)]";

/** A surface for panels that sit on the page (checkout's form and summary). */
export const PANEL = "rounded-[6px] border border-tint/10 bg-bg";

/** `sizes` for product cards in the standard 2 → 3 → 4 column grid. */
export const CARD_IMAGE_SIZES = "(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw";
