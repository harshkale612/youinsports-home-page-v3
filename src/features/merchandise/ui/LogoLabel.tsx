import Image from "next/image";
import { cn } from "@/lib/utils";

/** The user's logo artwork, cut from `youinsports-logo-original.png` with its pixels unchanged. */
const LOGO = { src: "/brand/youinsports-logo-transparent.png", width: 1414, height: 1033 };

const SIZES = {
  sm: { plate: "rounded-[0.55rem] px-2.5 py-1.5", logo: "h-6", stitch: "before:inset-[3px] before:rounded-[0.4rem]" },
  md: { plate: "rounded-[0.8rem] px-4 py-3", logo: "h-11", stitch: "before:inset-[4px] before:rounded-[0.6rem]" },
  lg: { plate: "rounded-[1.1rem] px-6 py-5", logo: "h-[4.5rem]", stitch: "before:inset-[5px] before:rounded-[0.85rem]" },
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
        sizes={size === "lg" ? "200px" : size === "md" ? "120px" : "64px"}
        className={cn("relative w-auto", s.logo)}
      />
    </span>
  );
}
