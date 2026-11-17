import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreFooter } from "@/features/merchandise/nav/StoreFooter";
import { PRODUCTS, getProduct } from "@/data/merchandise/products";
import { getProductPhotos } from "@/data/merchandise/photos";
import { productPath } from "@/features/merchandise/lib/routes";
import { jsonLd, productJsonLd } from "@/features/merchandise/lib/seo";
import { ProductExperience } from "@/features/merchandise/product/ProductExperience";

/** Every product page is built ahead of time; an unknown slug renders this segment's not-found page. */
export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata(props: PageProps<"/merchandise/products/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };

  const { main } = getProductPhotos(product);
  const description = `${product.summary} The ${product.name}, from the official YouInSports collection.`;
  return {
    title: product.shortName,
    description,
    alternates: { canonical: productPath(product.slug) },
    openGraph: {
      title: `${product.name} — YouInSports Merchandise`,
      description,
      url: productPath(product.slug),
      type: "website",
      ...(main.src ? { images: [{ url: main.src, alt: main.alt }] } : {}),
    },
  };
}

export default async function ProductPage(props: PageProps<"/merchandise/products/[slug]">) {
  const { slug } = await props.params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(productJsonLd(product)) }} />
      <ProductExperience slug={product.slug} />
      <StoreFooter />
    </>
  );
}
