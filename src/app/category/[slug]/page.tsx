import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/ui/page-banner";
import { BlogArchive } from "@/components/pages/blog-archive";
import { categories, getCategory, getPostsByCategory } from "@/lib/data";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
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
  const category = getCategory(decodeSlug(slug));
  if (!category) return { title: "دسته‌بندی پیدا نشد" };
  return {
    title: category.name,
    description:
      category.description ||
      `مقالات، آموزش‌ها و مطالب دسته‌بندی ${category.name} در وبلاگ سالن زیبایی سپیدار`,
    alternates: { canonical: `/category/${category.slug}/` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategory(decodeSlug(slug));
  if (!category) notFound();
  const posts = getPostsByCategory(category.slug);

  return (
    <>
      <PageBanner
        title={`وبلاگ | ${category.name}`}
        subtitle={
          category.description ||
          `مجموعه‌ای از مقالات و آموزش‌های تخصصی ${category.name} در سالن زیبایی سپیدار`
        }
      />
      <BlogArchive source={posts} categoryLabel={category.name} />
    </>
  );
}
