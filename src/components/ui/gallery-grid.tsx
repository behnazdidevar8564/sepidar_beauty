"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, CloseIcon } from "@/components/ui/icons";
import { cn } from "@/lib/format";

interface GalleryGridProps {
  images: string[];
  alt?: string;
  className?: string;
  aspect?: "square" | "portrait" | "landscape";
}

export function GalleryGrid({
  images,
  alt = "نمونه کار سالن زیبایی سپیدار",
  className,
  aspect = "square",
}: GalleryGridProps) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (dir: number) => {
      setIndex((current) => {
        if (current === null) return current;
        return (current + dir + images.length) % images.length;
      });
    },
    [images.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(1);
      if (e.key === "ArrowRight") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, step]);

  return (
    <>
      <div
        className={cn(
          "grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4",
          className,
        )}
      >
        {images.map((src, i) => (
          <button
            key={`${src}-${i}`}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`مشاهده تصویر ${i + 1}`}
            className={cn(
              "group relative overflow-hidden rounded-[14px] bg-rose-soft shadow-[0_6px_18px_rgba(60,35,30,0.08)]",
              aspect === "square" && "aspect-square",
              aspect === "portrait" && "aspect-[3/4]",
              aspect === "landscape" && "aspect-[4/3]",
            )}
          >
            <img
              src={src}
              alt={`${alt} ${i + 1}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
            <span className="absolute bottom-2.5 right-2.5 flex h-8 w-8 translate-y-1 items-center justify-center rounded-full bg-white/90 text-rose opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
              +
            </span>
          </button>
        ))}
      </div>

      {index !== null && (
        <div
          className="animate-fade fixed inset-0 z-[120] flex items-center justify-center bg-black/88 p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label="نمایش تصویر"
          onClick={close}
        >
          <button
            type="button"
            aria-label="بستن"
            onClick={close}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 md:right-7 md:top-7"
          >
            <CloseIcon size={24} />
          </button>

          <button
            type="button"
            aria-label="تصویر قبلی"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 md:right-7 md:h-12 md:w-12"
          >
            <ChevronRight size={24} />
          </button>

          <figure onClick={(e) => e.stopPropagation()} className="flex max-h-full flex-col items-center">
            <img
              src={images[index]}
              alt={`${alt} ${index + 1}`}
              className="max-h-[80vh] max-w-[86vw] rounded-xl object-contain shadow-2xl"
            />
            <figcaption className="mt-4 text-[13px] text-white/80">
              {index + 1} / {images.length}
            </figcaption>
          </figure>

          <button
            type="button"
            aria-label="تصویر بعدی"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 md:left-7 md:h-12 md:w-12"
          >
            <ChevronLeft size={24} />
          </button>
        </div>
      )}
    </>
  );
}
