import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

export type PlaceholderSize = "xs" | "sm" | "md" | "lg";

/**
 * What a photograph slot shows until its photograph arrives: a studio
 * backdrop — a soft key light above, a hint of floor below — with a small
 * camera mark and the shot's name, so the slot reads as "photo goes here"
 * rather than as something broken.
 *
 * It is decorative (`aria-hidden`): there is no picture to describe yet, and
 * the product's name is always in the text beside it.
 *
 * `xs` is for thumbnails (mark only); `lg` adds crop marks and a ratio note
 * for the big campaign frames.
 */
export function PhotoPlaceholder({
  label,
  size = "md",
  ratio,
  note = "Photo coming soon",
  hideContent = false,
  className,
}: {
  /** The shot's name: "Front", "Campaign photograph"… */
  label?: string;
  size?: PlaceholderSize;
  /** Shown on `lg` frames, e.g. "4:5". */
  ratio?: string;
  note?: string;
  /** Keeps the backdrop but drops the mark, e.g. behind a photo with transparency. */
  hideContent?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "absolute inset-0 overflow-hidden bg-tint/[0.045]",
        // Key light from above: white by day, a lift of navy at night.
        "before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_75%_58%_at_50%_26%,color-mix(in_oklab,var(--color-bg-elevated)_78%,transparent),transparent_72%)]",
        // Where a product would stand.
        "after:absolute after:inset-x-[18%] after:bottom-[9%] after:h-[9%] after:rounded-[50%] after:bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--tint)_7%,transparent),transparent)]",
        className,
      )}
    >
      <span className="absolute inset-0 rounded-[inherit] ring-1 ring-tint/[0.06] ring-inset" />

      {size === "lg" && !hideContent && <CropMarks />}

      {!hideContent && (
        <div
          className={cn(
            "relative z-[1] flex h-full flex-col items-center justify-center text-center",
            size === "xs" ? "gap-0" : "gap-3",
          )}
        >
          <span
            className={cn(
              "flex items-center justify-center rounded-full border border-tint/10 bg-[color-mix(in_oklab,var(--color-bg)_55%,transparent)] text-faint",
              size === "xs" && "size-7",
              size === "sm" && "size-9",
              size === "md" && "size-11",
              size === "lg" && "size-14",
            )}
          >
            <Camera
              strokeWidth={1.5}
              className={cn(size === "xs" ? "size-3" : size === "lg" ? "size-5" : "size-4")}
            />
          </span>

          {size !== "xs" && (
            <span className="flex flex-col items-center gap-1 px-4">
              {label && (
                <span
                  className={cn(
                    "font-display font-semibold tracking-[0.22em] text-muted uppercase",
                    size === "lg" ? "text-[0.66rem]" : "text-[0.56rem]",
                  )}
                >
                  {label}
                </span>
              )}
              {size !== "sm" && (
                <span className={cn("text-faint", size === "lg" ? "text-[0.8rem]" : "text-[0.7rem]")}>
                  {note}
                </span>
              )}
            </span>
          )}
        </div>
      )}

      {size === "lg" && ratio && !hideContent && (
        <span className="absolute right-6 bottom-5 z-[1] font-display text-[0.56rem] font-semibold tracking-[0.22em] text-faint uppercase">
          {ratio}
        </span>
      )}
    </div>
  );
}

/** A photographer's frame guides in the four corners. */
function CropMarks() {
  const corner = "absolute size-5 border-tint/25";
  return (
    <>
      <span className={cn(corner, "top-5 left-5 border-t border-l")} />
      <span className={cn(corner, "top-5 right-5 border-t border-r")} />
      <span className={cn(corner, "bottom-5 left-5 border-b border-l")} />
      <span className={cn(corner, "right-5 bottom-5 border-r border-b")} />
    </>
  );
}
