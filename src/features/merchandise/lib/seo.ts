import type { Product } from "@/types/merchandise";
import { SITE_URL } from "@/data/faq";
import { BRAND, PRODUCTS } from "@/data/merchandise/products";
import { getProductPhotos } from "@/data/merchandise/photos";
import { categoryLabel } from "@/features/merchandise/lib/catalog";
import { STORE_PATH, categoryPath, productPath } from "@/features/merchandise/lib/routes";

/**
 * Structured data for the store's pages.
 *
 * Products are described as products — name, brand, category, picture once
 * there is one — but without `offers`: nothing can be bought yet, and prices
 * or availability published to search engines before launch would be
 * claims the store can't honour. Add `offers` when checkout is real.
 */

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

/** JSON for a `<script type="application/ld+json">`, with `<` escaped so nothing can close the tag early. */
export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function storeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${BRAND} Merchandise`,
    url: absoluteUrl(STORE_PATH),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: PRODUCTS.map((product, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: product.name,
        url: absoluteUrl(productPath(product.slug)),
      })),
    },
  };
}

export function productJsonLd(product: Product) {
  const { main } = getProductPhotos(product);
  return [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.description,
      sku: product.slug,
      category: categoryLabel(product.category),
      brand: { "@type": "Brand", name: BRAND },
      url: absoluteUrl(productPath(product.slug)),
      ...(main.src ? { image: absoluteUrl(main.src) } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Merchandise", item: absoluteUrl(STORE_PATH) },
        {
          "@type": "ListItem",
          position: 2,
          name: categoryLabel(product.category),
          item: absoluteUrl(categoryPath(product.category).split("#")[0]),
        },
        { "@type": "ListItem", position: 3, name: product.shortName, item: absoluteUrl(productPath(product.slug)) },
      ],
    },
  ];
}
