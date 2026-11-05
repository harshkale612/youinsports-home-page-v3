/**
 * The store's visual recipes, shared so every section speaks one language.
 *
 * Built only from the site's theme tokens (`text-fg`, `tint`, `bg-choice`,
 * `--shadow-*`…), so everything follows the light/dark switch with no
 * merchandise-specific theme of its own.
 */

/** The site's house easing (motion `ease` arrays). */
export const EASE = [0.16, 1, 0.3, 1] as const;

/** A section or block easing in as it scrolls into view, once. */
export const REVEAL = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -12% 0px" },
  transition: { duration: 0.8, ease: EASE },
} as const;

/*
 * Font size comes BEFORE line-height in every recipe: tailwind-merge (`cn`)
 * treats a later `text-[size]` as overriding an earlier `leading-*` and drops
 * the leading. Keep that order when composing (`cn(TYPE.section, "...")`).
 */
export const TYPE = {
  /** The store hero's headline. */
  hero: "text-[clamp(3.5rem,21vw,6.5rem)] md:text-[clamp(5rem,12.5vw,7.25rem)] lg:text-[clamp(4.5rem,8.4vw,8.5rem)] font-display font-bold uppercase leading-[0.84] tracking-[-0.045em]",
  /** Section headlines: "BUILT FOR THE LOVE OF SPORTS." */
  section:
    "text-[clamp(2.4rem,5.6vw,5.4rem)] font-display font-bold uppercase leading-[0.9] tracking-[-0.035em] text-balance",
  /** A smaller section headline ("You may also like", page headers). Use this rather than resizing `section`. */
  sectionSm:
    "text-[clamp(2rem,4.4vw,3.9rem)] font-display font-bold uppercase leading-[0.92] tracking-[-0.03em] text-balance",
  /** Panel and page titles (product name, "Your bag", "Checkout"). */
  title: "text-[clamp(1.75rem,3vw,2.6rem)] font-display font-semibold leading-[1.02] tracking-[-0.03em] text-balance",
  /** Small orange label that opens a block. */
  eyebrow: "font-display text-[0.68rem] font-semibold tracking-[0.3em] text-orange uppercase",
  /** Field labels, table heads, meta. */
  label: "font-display text-[0.6rem] font-semibold tracking-[0.22em] text-faint uppercase",
  body: "text-pretty text-base leading-relaxed text-muted md:text-[1.075rem]",
  /** Prices: tabular so they don't jitter as quantities change. */
  price: "tabular font-display font-semibold tracking-[-0.01em] text-fg",
} as const;

/**
 * A round control (wishlist heart, bag, close). `rounded-full!` keeps it round
 * when keyboard-focused: the site's global `:focus-visible` rule is unlayered
 * and would otherwise square it off.
 */
export const ICON_BUTTON =
  "relative inline-flex size-10 shrink-0 items-center justify-center rounded-full! border border-tint/10 bg-control text-fg shadow-[var(--shadow-float)] backdrop-blur-md transition-[border-color,color,background-color,scale] duration-300 hover:border-accent/60 active:scale-95 disabled:pointer-events-none disabled:opacity-40";

/** Selectable pill (category filters, sizes): blue when chosen, as across the site. */
export const CHOICE = {
  base: "relative isolate inline-flex items-center justify-center gap-2 rounded-full! border font-display font-semibold transition-[color,border-color,background-color,box-shadow] duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
  idle: "border-[var(--glass-border)] bg-choice text-muted shadow-[var(--shadow-choice)] hover:border-border-strong hover:bg-choice-hover hover:text-fg",
  selected:
    "border-accent-line bg-[image:var(--surface-choice-selected)] text-fg shadow-[var(--shadow-choice-selected)]",
} as const;

/* Text fields. The global `:focus-visible` rule would square the corners and
   add an outline, so fields opt out with `!` and draw their own focus ring. */
export const FIELD =
  "w-full border bg-field px-5 text-[0.95rem] text-fg shadow-[var(--shadow-tile)] outline-none! transition-[border-color,box-shadow] duration-200 placeholder:text-faint";
export const FIELD_OK =
  "border-[var(--glass-border)] focus:border-accent focus:shadow-[0_0_0_4px_rgb(var(--accent-rgb)/0.18)]";
export const FIELD_ERROR =
  "border-error-line focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-error)_20%,transparent)]";

/** A raised surface for panels that sit on the page (newsletter, order summary). */
export const PANEL =
  "rounded-3xl border border-[var(--glass-border)] bg-panel shadow-[var(--shadow-card)]";

/** `sizes` for product cards in the standard 2 → 3 → 4 column grid. */
export const CARD_IMAGE_SIZES = "(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw";
