"use client";

import { useEffect, type RefObject } from "react";
import { useSearchParams } from "next/navigation";
import type { CatalogueQuery } from "@/types/merchandise";
import { parseCatalogueParams, writeCatalogueParams } from "@/features/merchandise/lib/catalog";

/**
 * URL → state: the catalogue follows the address bar on arrival and whenever
 * the URL changes underneath the page — a link like
 * `/merchandise?category=apparel#shop` from the store's header or footer,
 * the header's search, Back/Forward.
 *
 * It is the only part of the catalogue that reads the URL, and it renders
 * nothing — so the Suspense boundary that `useSearchParams` needs stays tiny
 * and the product grid itself still prerenders. The other direction is
 * `writeCatalogueUrl`, called from the catalogue's own controls.
 */
export function CatalogueUrlSync({
  written,
  onUrlChange,
}: {
  /** The query string the catalogue last wrote itself, so its echo isn't read back. */
  written: RefObject<string | null>;
  /** Called with the URL's catalogue state; the owner ignores it when it matches. */
  onUrlChange: (next: CatalogueQuery) => void;
}) {
  const params = useSearchParams();
  const search = params.toString();

  useEffect(() => {
    if (search === written.current) return;
    onUrlChange(parseCatalogueParams(new URLSearchParams(search)));
  }, [search, onUrlChange, written]);

  return null;
}

/**
 * State → URL, for a change the shopper made with the catalogue's controls:
 * written with `history.replaceState`, so a filtered view can be shared or
 * reloaded, with no navigation and no new history entries. Called from event
 * handlers rather than an effect, so nothing is ever written on mount (where
 * the default state would wipe a filtered link before it is read).
 */
export function writeCatalogueUrl(state: CatalogueQuery, written: RefObject<string | null>) {
  const current = new URLSearchParams(window.location.search);
  const next = writeCatalogueParams(current, state).toString();
  if (next === current.toString()) return;

  written.current = next;
  const url = new URL(window.location.href);
  url.search = next;
  window.history.replaceState(window.history.state, "", url);
}
