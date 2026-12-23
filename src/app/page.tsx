import { Hero } from "@/components/home/hero";
import { Features } from "@/components/home/features";
import { ServicesCarousel } from "@/components/home/services-carousel";
import { GalleryTabs } from "@/components/home/gallery-tabs";
import { AboutBanner } from "@/components/home/about-banner";
import { Academy } from "@/components/home/academy";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <ServicesCarousel />
      <GalleryTabs />
      <AboutBanner />
      <Academy />
    </>
  );
}
