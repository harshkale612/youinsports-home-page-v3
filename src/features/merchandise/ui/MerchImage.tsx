"use client";

import { useState } from "react";
import Image from "next/image";
import type { MerchPhoto } from "@/types/merchandise";
import { PhotoPlaceholder, type PlaceholderSize } from "@/features/merchandise/ui/PhotoPlaceholder";
import { cn } from "@/lib/utils";

type MerchImageProps = {
  photo: MerchPhoto;
  /** Responsive `sizes` for next/image — how wide the slot renders. */
  sizes: string;
  /**
   * The frame: aspect ratio, width. The slot keeps this size whether it
   * shows a photo or the placeholder, so nothing shifts when photos land.
   */
  className?: string;
  /** Applied to the layer holding the photo/placeholder, e.g. a hover zoom. */
  mediaClassName?: string;
  placeholder?: PlaceholderSize;
  /** Ratio note for large placeholders, e.g. "4:5". */
  ratio?: string;
  /**
   * `cover` fills the frame (campaign and on-model photography). `contain`
   * shows the whole picture on the studio grey, for isolated product shots
   * that don't share the frame's shape.
   */
  fit?: "cover" | "contain";
  /**
   * For the one above-the-fold image that is the page's largest paint: loads
   * eagerly at high priority (Next 16 recommends this over `preload`), and
   * paints the moment it arrives instead of fading in once React is running.
   */
  priority?: boolean;
  /**
   * Loads straight away at normal priority: for a small image that shares a
   * file with the page's priority image (a gallery's first thumbnail), so it
   * doesn't wait for scrolling but doesn't compete for bandwidth either.
   */
  eager?: boolean;
  children?: React.ReactNode;
};

/**
 * A photograph slot: the photo from `src/data/merchandise/photos.ts` when
 * there is one, the designed placeholder until then.
 *
 * The placeholder sits underneath and the photo fades in over it once it has
 * actually loaded, so a slow photo shows the placeholder rather than a blank,
 * and a path that doesn't exist never shows a broken-image icon.
 */
export function MerchImage(props: MerchImageProps) {
  // Keyed by the source so a new photo (another colour, another gallery shot)
  // starts from "loading" instead of inheriting the last one's state.
  return <MerchImageFrame key={props.photo.src ?? "placeholder"} {...props} />;
}

function MerchImageFrame({
  photo,
  sizes,
  className,
  mediaClassName,
  placeholder = "md",
  ratio,
  fit = "cover",
  priority = false,
  eager = false,
  children,
}: MerchImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "failed">("loading");
  const showPhoto = Boolean(photo.src) && status !== "failed";

  return (
    <div className={cn("relative isolate overflow-hidden bg-[var(--store-photo)]", className)}>
      <div className={cn("absolute inset-0", mediaClassName)}>
        <PhotoPlaceholder
          label={photo.label}
          size={placeholder}
          ratio={ratio}
          // While a photo is on its way (or behind a loaded one) only the
          // grey shows: the caption is for slots with no photo at all.
          hideContent={showPhoto}
        />
        {showPhoto && photo.src && (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            loading={priority || eager ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            onLoad={() => setStatus("loaded")}
            onError={() => setStatus("failed")}
            style={photo.position ? { objectPosition: photo.position } : undefined}
            className={cn(
              fit === "contain" ? "object-contain" : "object-cover",
              !priority && "transition-opacity duration-500 ease-out",
              !priority && (status === "loaded" ? "opacity-100" : "opacity-0"),
            )}
          />
        )}
      </div>
      {children}
    </div>
  );
}
