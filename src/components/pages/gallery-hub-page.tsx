import Link from "next/link";
import type { ReactNode } from "react";
import { ABOUT_PARAGRAPH } from "@/lib/site";
import { cn } from "@/lib/format";

function Tile({
  href,
  image,
  label,
  className,
  children,
}: {
  href: string;
  image: string;
  label: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative block overflow-hidden bg-[#e9e6e5] outline-offset-4",
        className,
      )}
    >
      <img
        src={image}
        alt={label}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-[1.035]"
      />
      <span className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/15" />
      <span className="absolute inset-x-0 bottom-0 flex h-[50px] items-center justify-center bg-black px-4 text-center text-[17px] font-bold text-white md:h-[58px] md:text-[20px]">
        {label}
      </span>
      {children}
    </Link>
  );
}

export function GalleryHubPage() {
  return (
    <>
      {/* hero video */}
      <section className="relative h-[270px] overflow-hidden bg-[#8f8c8a] md:h-[500px] xl:h-[590px]">
        <video
          className="absolute inset-0 h-full w-full object-cover grayscale"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/key/gh-salon.webp"
          aria-hidden
        >
          <source src="/images/key/salon-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/20" />
        <div className="container-sp absolute inset-x-0 bottom-8 z-10 text-center text-white md:bottom-12">
          <p className="text-[12px] tracking-[0.35em] text-white/80">SEPIDAR BEAUTY</p>
          <h1 className="mt-2 text-[24px] font-bold drop-shadow md:text-[36px]">نمونه کارهای سپیدار</h1>
        </div>
      </section>

      {/* colour & keratin */}
      <section className="container-sp py-3 md:py-5">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          <Tile
            href="/نمونه-کارهای-انواع-خدمات-مو/"
            image="/images/key/gh-light.webp"
            label="رنگ و لایت"
            className="h-[290px] md:h-[470px]"
          />
          <Tile
            href="/کراتین-و-احیای-مو/"
            image="/images/key/gh-keratin.webp"
            label="تراپی و کراتین"
            className="h-[290px] md:h-[470px]"
          />
        </div>
      </section>

      {/* intro */}
      <section className="container-sp py-3 md:py-5">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-0 lg:grid-cols-[750px_minmax(0,1fr)]">
          <div
            className="order-2 flex flex-col justify-end border border-[#e8ddda] bg-white px-6 pb-8 pt-[150px] lg:order-none lg:col-start-2 lg:row-start-1 lg:px-9 lg:pt-[165px]"
            style={{
              backgroundImage: "url('/images/key/gh-bg.webp')",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "top center",
              backgroundSize: "90% auto",
            }}
          >
            <p className="text-justify text-[14px] leading-[2.1] text-[#555] md:text-[15px]">
              {ABOUT_PARAGRAPH}
            </p>
          </div>
          <div className="order-1 lg:order-none lg:col-start-1 lg:row-start-1">
            <img
              src="/images/key/gh-salon.webp"
              alt="سالن زیبایی سپیدار"
              loading="lazy"
              className="h-[300px] w-full object-cover grayscale md:h-[430px]"
            />
          </div>
        </div>
      </section>

      {/* bridal & extension */}
      <section className="container-sp py-3 md:py-5">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-5 md:grid-cols-[1fr_1.68fr] md:gap-6">
          <Tile
            href="/نمونه-کارهای-انواع-خدمات-مو/"
            image="/images/key/gh-extension.webp"
            label="اکستنشن مو"
            className="h-[340px] md:h-[560px] lg:h-[620px]"
          />
          <Tile
            href="/نمونه-کارهای-میکاپ/"
            image="/images/key/gh-makeup.webp"
            label="میکاپ عروس"
            className="h-[340px] md:h-[560px] lg:h-[620px]"
          />
        </div>
      </section>

      {/* sepideh azmoun */}
      <section className="container-sp py-10 md:py-16">
        <div className="relative mx-auto max-w-[1260px]">
          <div className="absolute inset-x-0 bottom-[56px] top-[66px] hidden bg-[#efefef] md:block" />
          <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_350px] md:gap-10 lg:gap-16">
            <div className="relative z-10 bg-[#efefef] py-9 text-center md:bg-transparent md:py-0 md:ps-10">
              <h2 className="text-[26px] font-bold leading-[1.7] text-rose md:text-[32px]">
                سپیده آزمون
              </h2>
              <p className="mt-1 text-[16px] font-medium text-rose md:text-[20px]">
                بهترین میکاپ آرتیست
              </p>
              <p className="mx-auto mt-3 max-w-[420px] text-[13.5px] leading-[2] text-[#666]">
                سال‌ها تجربه، عشق به هنر زیبایی و نگاه تخصصی به چهره بانوان ایرانی؛ سپیده آزمون در
                سالن زیبایی سپیدار زیبایی را متناسب با شخصیت شما خلق می‌کند.
              </p>
            </div>
            <div className="relative z-10 flex justify-center md:justify-end">
              <img
                src="/images/key/gh-portrait.webp"
                alt="سپیده آزمون، بهترین میکاپ آرتیست"
                loading="lazy"
                className="h-[400px] w-[300px] object-cover grayscale md:h-[492px] md:w-[350px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* facial & permanent */}
      <section className="container-sp py-3 md:py-5">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-5 md:grid-cols-[1.21fr_1fr] md:gap-7">
          <Tile
            href="/category/آرایش-دائم/"
            image="/images/key/gh-permanent-1.webp"
            label="آرایش دائم"
            className="h-[350px] md:h-[620px] lg:h-[655px]"
          />
          <Tile
            href="/نمونه-کارهای-فیشیال-و-پاکسازی-پوست/"
            image="/images/key/gh-permanent-2.webp"
            label="فیشیال"
            className="h-[350px] md:h-[620px] lg:h-[655px]"
          />
        </div>
      </section>

      {/* bento mosaic */}
      <section className="container-sp pb-12 pt-5 md:pb-16">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-5 md:grid-cols-[1fr_1.9fr] md:gap-6">
          {/* right column (first in RTL) */}
          <div className="flex flex-col gap-5 md:gap-6">
            <Tile
              href="/کوتاهی-و-بافت-مو/"
              image="/images/key/gh-cut.webp"
              label="کوتاهی مو"
              className="h-[340px] md:h-[510px] lg:h-[540px]"
            />
            <Tile
              href="/نمونه-کارهای-مژه-و-ابرو/"
              image="/images/key/gh-lashes.webp"
              label="خدمات مژه"
              className="h-[360px] md:h-[520px] lg:h-[560px]"
            />
          </div>
          {/* left column */}
          <div className="flex flex-col gap-5 md:gap-6">
            <Tile
              href="/نمونه-کارهای-میکاپ/"
              image="/images/key/gh-makeup-2.webp"
              label="میکاپ"
              className="h-[380px] md:h-[740px] lg:h-[820px]"
            />
            <Tile
              href="/نمونه-کارهای-کاشت-و-طراحی-ناخن/"
              image="/images/key/gh-nail.webp"
              label="خدمات ناخن"
              className="h-[320px] md:h-[340px] lg:h-[372px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
