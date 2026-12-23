"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HOME_GALLERY_TABS } from "@/lib/site";
import { ChevronLeft, CloseIcon } from "@/components/ui/icons";

export function GalleryTabs() {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const tab = HOME_GALLERY_TABS[active];

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  return (
    <section className="bg-white pb-[58px] pt-[52px] md:pb-[64px] md:pt-[58px]">
      <div className="container-sp">
        <h2 className="section-title text-[24px] md:text-[28px]">نمونه کارهای تخصصی سپیدار</h2>

        <div
          role="tablist"
          aria-label="دسته‌بندی نمونه کارها"
          className="mx-auto mt-7 flex w-fit items-center gap-0 rounded-[33px] bg-[#fbf7f4] p-[5px] md:mt-9"
        >
          {HOME_GALLERY_TABS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`home-gallery-tab-${item.id}`}
              aria-selected={active === i}
              aria-controls={`home-gallery-panel-${item.id}`}
              onClick={() => setActive(i)}
              className={`relative px-[20px] py-2 text-[15px] font-medium leading-[1.6] transition-colors md:px-[30px] md:text-[17px] ${
                active === i ? "text-rose" : "text-[#6c5855] hover:text-rose"
              }`}
            >
              {item.label}
              {active === i && (
                <span className="absolute inset-x-[16%] -bottom-[3px] h-[3.6px] rounded-b-[18px] bg-rose md:inset-x-[11%]" />
              )}
            </button>
          ))}
        </div>

        <div
          key={tab.id}
          id={`home-gallery-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`home-gallery-tab-${tab.id}`}
          className="animate-fade mx-auto mt-5 max-w-[1260px]"
        >
          <div className="flex flex-wrap justify-center gap-2.5 sm:flex-nowrap">
            {tab.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setLightbox(src)}
                aria-label={`مشاهده تصویر ${i + 1} از ${tab.label}`}
                className="group relative aspect-[4/3] w-[calc(50%-5px)] shrink-0 overflow-hidden rounded-[15px] bg-rose-soft sm:w-[calc((100%-20px)/3)]"
              >
                <img
                  src={src}
                  alt={`نمونه کار ${tab.label} سالن زیبایی سپیدار ${i + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
              </button>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-0 md:mt-7">
            <span className="hidden h-px w-[42px] bg-[#ead9d6] md:block" />
            <Link
              href={tab.href}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#c98d86] bg-white px-5 text-[14px] font-medium text-rose transition hover:bg-rose hover:text-white md:text-[15px]"
            >
              <span>{tab.button}</span>
              <ChevronLeft size={15} />
            </Link>
            <span className="hidden h-px w-[42px] bg-[#ead9d6] md:block" />
          </div>
        </div>
      </div>

      {lightbox && (
        <div
          className="animate-fade fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="نمایش تصویر"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label="بستن تصویر"
            onClick={() => setLightbox(null)}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30"
          >
            <CloseIcon size={24} />
          </button>
          <img
            src={lightbox}
            alt="نمونه کار سالن زیبایی سپیدار"
            className="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
