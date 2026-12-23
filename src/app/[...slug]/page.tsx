import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutPage } from "@/components/pages/about-page";
import { ContactPage } from "@/components/pages/contact-page";
import { ServicesHubPage } from "@/components/pages/services-hub-page";
import { GalleryHubPage } from "@/components/pages/gallery-hub-page";
import { GalleryCategoryPage } from "@/components/pages/gallery-category-page";
import { ServicePage } from "@/components/pages/service-page";
import { ConsultPage } from "@/components/pages/consult-page";
import { EventsPage } from "@/components/pages/events-page";
import { BookingClient } from "@/components/pages/booking-client";
import { WheelClient } from "@/components/pages/wheel-client";
import { WishlistClient } from "@/components/pages/wishlist-client";
import { BlogArchive } from "@/components/pages/blog-archive";
import { ArticlePage } from "@/components/pages/article-page";
import { PageBanner } from "@/components/ui/page-banner";
import {
  galleries,
  getGallery,
  getPost,
  getService,
  posts,
  services,
} from "@/lib/data";
import { PAGE_SLUGS } from "@/lib/site";

function decodeSlug(raw: string): string {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

const staticSlugs = [
  PAGE_SLUGS.blog,
  PAGE_SLUGS.gallery,
  PAGE_SLUGS.about,
  PAGE_SLUGS.contact,
  PAGE_SLUGS.services,
  PAGE_SLUGS.wheel,
  PAGE_SLUGS.events,
  PAGE_SLUGS.consult,
  PAGE_SLUGS.booking,
  PAGE_SLUGS.wishlist,
  "گریم-عروسی",
];

export function generateStaticParams() {
  const all = new Set<string>([
    ...staticSlugs,
    ...galleries.map((g) => g.slug),
    ...services.map((s) => s.slug),
    ...posts.map((p) => p.slug),
  ]);
  return Array.from(all).map((slug) => ({ slug: [slug] }));
}

interface RouteProps {
  params: Promise<{ slug: string[] }>;
}

async function resolve(slug: string[] | string) {
  const parts = Array.isArray(slug) ? slug : [slug];
  if (parts.length !== 1) return { kind: "notfound" as const };
  const key = decodeSlug(parts[0]).replace(/^\/+|\/+$/g, "");

  if (key === PAGE_SLUGS.blog) return { kind: "blog" as const };
  if (key === PAGE_SLUGS.about) return { kind: "about" as const };
  if (key === PAGE_SLUGS.contact) return { kind: "contact" as const };
  if (key === PAGE_SLUGS.services) return { kind: "services" as const };
  if (key === PAGE_SLUGS.wheel) return { kind: "wheel" as const };
  if (key === PAGE_SLUGS.events) return { kind: "events" as const };
  if (key === PAGE_SLUGS.consult) return { kind: "consult" as const };
  if (key === PAGE_SLUGS.booking) return { kind: "booking" as const };
  if (key === PAGE_SLUGS.wishlist) return { kind: "wishlist" as const };
  if (key === PAGE_SLUGS.gallery) return { kind: "galleryHub" as const };

  const gallery = getGallery(key);
  if (gallery) return { kind: "gallery" as const, gallery };

  // legacy link found in some articles
  if (key === "گریم-عروسی") {
    const makeup = getService("میکاپ-و-شینیون");
    if (makeup) return { kind: "service" as const, service: makeup };
  }

  const service = getService(key);
  if (service) return { kind: "service" as const, service };

  const post = getPost(key);
  if (post) return { kind: "post" as const, post };

  return { kind: "notfound" as const };
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const route = await resolve(slug);
  switch (route.kind) {
    case "about":
      return { title: "درباره ما", alternates: { canonical: `/${PAGE_SLUGS.about}/` } };
    case "contact":
      return { title: "تماس با ما", alternates: { canonical: `/${PAGE_SLUGS.contact}/` } };
    case "services":
      return {
        title: "خدمات سالن زیبایی سپیدار",
        alternates: { canonical: `/${PAGE_SLUGS.services}/` },
      };
    case "wheel":
      return { title: "گردونه شانس سپیدار", alternates: { canonical: `/${PAGE_SLUGS.wheel}/` } };
    case "events":
      return { title: "رویدادهای سپیدار", alternates: { canonical: `/${PAGE_SLUGS.events}/` } };
    case "consult":
      return { title: "مشاوره رایگان", alternates: { canonical: `/${PAGE_SLUGS.consult}/` } };
    case "booking":
      return { title: "رزرو نوبت", alternates: { canonical: `/${PAGE_SLUGS.booking}/` } };
    case "wishlist":
      return { title: "علاقه‌مندی", alternates: { canonical: `/${PAGE_SLUGS.wishlist}/` } };
    case "galleryHub":
      return { title: "نمونه کارها", alternates: { canonical: `/${PAGE_SLUGS.gallery}/` } };
    case "blog":
      return { title: "وبلاگ", alternates: { canonical: `/${PAGE_SLUGS.blog}/` } };
    case "gallery":
      return {
        title: route.gallery.title,
        alternates: { canonical: `/${route.gallery.slug}/` },
      };
    case "service":
      return {
        title: route.service.title,
        description: route.service.description.slice(0, 160),
        alternates: { canonical: `/${route.service.slug}/` },
      };
    case "post":
      return {
        title: route.post.title,
        description: route.post.excerpt,
        alternates: { canonical: `/${route.post.slug}/` },
        openGraph: {
          title: route.post.title,
          description: route.post.excerpt,
          images: [{ url: route.post.image }],
        },
      };
    default:
      return {};
  }
}

export default async function CatchAllPage({ params }: RouteProps) {
  const { slug } = await params;
  const route = await resolve(slug);

  switch (route.kind) {
    case "blog":
      return (
        <>
          <PageBanner title="وبلاگ | سالن زیبایی سپیدار" />
          <BlogArchive source={posts} />
        </>
      );
    case "about":
      return <AboutPage />;
    case "contact":
      return <ContactPage />;
    case "services":
      return <ServicesHubPage />;
    case "galleryHub":
      return <GalleryHubPage />;
    case "gallery":
      return <GalleryCategoryPage gallery={route.gallery} />;
    case "service":
      return <ServicePage service={route.service} />;
    case "post":
      return <ArticlePage post={route.post} />;
    case "consult":
      return <ConsultPage />;
    case "events":
      return <EventsPage />;
    case "booking":
      return <BookingClient />;
    case "wheel":
      return <WheelClient />;
    case "wishlist":
      return <WishlistClient />;
    default:
      notFound();
  }
}
