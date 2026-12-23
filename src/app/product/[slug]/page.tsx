import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/pages/product-detail-client";
import { getProduct, products } from "@/lib/data";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

function decodeSlug(raw: string): string {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(decodeSlug(slug));
  if (!product) return { title: "محصول پیدا نشد" };
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/product/${product.slug}/` },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(decodeSlug(slug));
  if (!product) notFound();

  const related = products
    .filter((p) => p.id !== product.id)
    .map((p) => ({
      product: p,
      score: p.categories.filter((c) => product.categories.includes(c)).length,
    }))
    .sort((a, b) => b.score - a.score || a.product.id - b.product.id)
    .slice(0, 4)
    .map((x) => x.product);

  return <ProductDetailClient product={product} related={related} />;
}
