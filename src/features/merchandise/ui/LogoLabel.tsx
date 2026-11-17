import Image from "next/image";
import { cn } from "@/lib/utils";

/** The user's logo artwork, cut from `youinsports-logo-original.png` with its pixels unchanged. */
const LOGO = { src: "/brand/youinsports-logo-transparent.png", width: 1414, height: 1033 };

const SIZES = {
  sm: { plate: "rounded-[0.55rem] px-2.5 py-1.5", logo: "h-6", stitch: "before:inset-[3px] before:rounded-[0.4rem]", px: "64px" },
  md: { plate: "rounded-[0.8rem] px-4 py-3", logo: "h-11", stitch: "before:inset-[4px] before:rounded-[0.6rem]", px: "120px" },
  lg: { plate: "rounded-[1.1rem] px-6 py-5", logo: "h-[4.5rem]", stitch: "before:inset-[5px] before:rounded-[0.85rem]", px: "200px" },
} as const;

/**
 * The official YouInSports logo on a woven-label plate.
 *
 * The artwork is used exactly as supplied — never redrawn or recoloured. Its
 * navy "SPORTS" disappears against the dark theme's navy-black, so the logo
 * always sits on this paper-coloured label (the same in both themes, like a
 * clothing tag), with a stitched edge to make the merchandise reference.
 */
export function LogoLabel({
  size = "md",
  decorative = false,
  className,
}: {
  size?: keyof typeof SIZES;
  /** True when the brand name is already in nearby text. */
  decorative?: boolean;
  className?: string;
}) {
  const s = SIZES[size];
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center bg-[#f6f4ef]",
        "shadow-[0_1px_2px_rgb(13_27_38/0.12),0_10px_28px_-14px_rgb(0_0_0/0.45)] ring-1 ring-[#0a2f42]/10",
        "before:pointer-events-none before:absolute before:border before:border-dashed before:border-[#0a2f42]/20",
        s.plate,
        s.stitch,
        className,
      )}
    >
      <Image
        src={LOGO.src}
        width={LOGO.width}
        height={LOGO.height}
        alt={decorative ? "" : "YouInSports"}
        sizes={s.px}
        className={cn("relative w-auto", s.logo)}
      />
    </span>
  );
}

/**
 * The logo for the store's bars and footer: the artwork itself, with no
 * label around it.
 *
 * `auto` sits straight on the page by day and on a small warm-white plate at
 * night (`--logo-plate`), where the artwork's navy "SPORTS" would otherwise
 * vanish. `plate` always has the plate, for navy surfaces in either theme.
 * The artwork is never redrawn or recoloured.
 */
export function LogoMark({
  ground = "auto",
  decorative = false,
  priority = false,
  className,
  imageClassName = "h-9",
}: {
  ground?: "auto" | "plate";
  decorative?: boolean;
  /** For the logo in the first screen's bar. */
  priority?: boolean;
  className?: string;
  /** The artwork's height, e.g. "h-8". Width follows the artwork's shape. */
  imageClassName?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[4px] px-1.5 py-1",
        ground === "plate" ? "bg-[#f7f7f5]" : "bg-[var(--logo-plate)]",
        className,
      )}
    >
      <Image
        src={LOGO.src}
        width={LOGO.width}
        height={LOGO.height}
        alt={decorative ? "" : "YouInSports"}
        sizes="96px"
        loading={priority ? "eager" : "lazy"}
        className={cn("w-auto", imageClassName)}
      />
    </span>
  );
}
