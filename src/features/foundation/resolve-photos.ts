import "server-only";

import { existsSync } from "node:fs";
import path from "node:path";
import {
  FOUNDATION_PHOTOS,
  type FoundationPhotoId,
  type FoundationPhotoSources,
} from "@/data/foundation";

/**
 * Which of the page's photographs are actually in `public/`, so a frame only
 * asks for a photograph that's there and shows its placeholder otherwise
 * (never a broken image).
 *
 * The page is static, so this runs when it's built. In `next dev` it runs on
 * every request: drop a file in and refresh.
 */
export function resolveFoundationPhotos(): FoundationPhotoSources {
  const sources = {} as FoundationPhotoSources;
  for (const id of Object.keys(FOUNDATION_PHOTOS) as FoundationPhotoId[]) {
    const { src } = FOUNDATION_PHOTOS[id];
    sources[id] = existsSync(path.join(process.cwd(), "public", src)) ? src : null;
  }
  return sources;
}
