import rawProducts from "@/data/products.json";
import rawPosts from "@/data/posts.json";
import rawCategories from "@/data/categories.json";
import rawServices from "@/data/services.json";
import rawGalleries from "@/data/galleries.json";
import type {
  Category,
  GalleryPage,
  Post,
  Product,
  ServicePage,
} from "./types";

export const products = rawProducts as Product[];
export const posts = rawPosts as Post[];
export const categories = rawCategories as Category[];
export const services = rawServices as ServicePage[];
export const galleries = rawGalleries as GalleryPage[];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getService(slug: string): ServicePage | undefined {
  return services.find((s) => s.slug === slug);
}

export function getGallery(slug: string): GalleryPage | undefined {
  return galleries.find((g) => g.slug === slug);
}

export function getPostsByCategory(slug: string): Post[] {
  return posts.filter((p) => p.categories.some((c) => c.slug === slug));
}

export function getRelatedPosts(post: Post, limit = 3): Post[] {
  const catSlugs = new Set(post.categories.map((c) => c.slug));
  const scored = posts
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      post: p,
      score: p.categories.reduce(
        (sum, c) => sum + (catSlugs.has(c.slug) ? 1 : 0),
        0,
      ),
    }))
    .sort((a, b) => b.score - a.score || +new Date(b.post.date) - +new Date(a.post.date));
  return scored.slice(0, limit).map((s) => s.post);
}

/**
 * Shop page ordering mirrors the original storefront: the first page is a
 * curated mix (newest skincare + best-selling hair care), followed by the
 * remaining catalogue in its original order.
 */
const SHOP_FIRST_PAGE_IDS = [
  4414, 8819, 4220, 4190, 4428, 4878, 6605, 6602, 4407, 4882, 4884, 4880, 4770, 4768,
  4761, 8837,
];

export const shopProducts: Product[] = (() => {
  const first = SHOP_FIRST_PAGE_IDS.map((id) => products.find((p) => p.id === id)).filter(
    (p): p is Product => Boolean(p),
  );
  const firstIds = new Set(first.map((p) => p.id));
  return [...first, ...products.filter((p) => !firstIds.has(p.id))];
})();

const RECENT_IDS = [8837, 8831, 8819, 6611, 6605];

export function getRecentProducts(limit = 5): Product[] {
  const ordered = RECENT_IDS.map((id) => products.find((p) => p.id === id)).filter(
    (p): p is Product => Boolean(p),
  );
  const ids = new Set(ordered.map((p) => p.id));
  return [...ordered, ...products.filter((p) => !ids.has(p.id))].slice(0, limit);
}

/** Blog archive search helper (matches title, excerpt and plain content). */
export function searchPosts(query: string, source: Post[] = posts): Post[] {
  const q = query.trim().toLowerCase();
  if (!q) return source;
  return source.filter((p) => {
    const hay = `${p.title} ${p.excerpt} ${p.categories.map((c) => c.name).join(" ")}`.toLowerCase();
    return hay.includes(q);
  });
}
