"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "@/components/ui/icons";

interface ImageCarouselProps {
  images: string[];
  alt?: string;
  className?: string;
}

export function ImageCarousel({ images, alt = "سالن زیبایی سپیدار", className }: ImageCarouselProps) {
  const [visible, setVisible] = useState(3);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setVisible(w >= 1024 ? 3 : w >= 640 ? 2 : 1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, images.length - visible);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- keep the current slide valid when the viewport changes
    if (index > maxIndex) setIndex(maxIndex);
  }, [index, maxIndex]);

  const go = useCallback(
    (dir: number) => {
      setIndex((current) => (current + dir < 0 ? maxIndex : current + dir > maxIndex ? 0 : current + dir));
    },
    [maxIndex],
  );

  return (
    <div className={className}>
      <div className="relative">
        <div className="overflow-hidden">
          <div
            className="flex gap-[10px] transition-transform duration-500 ease-out"
            style={{ transform: `translateX(${index * (100 / visible)}%)` }}
          >
            {images.map((src, i) => (
              <div
                key={src}
                className="shrink-0 overflow-hidden"
                style={{ width: `calc((100% - ${(visible - 1) * 10}px) / ${visible})` }}
              >
                <img
                  src={src}
                  alt={`${alt} ${i + 1}`}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          aria-label="تصویر قبلی"
          onClick={() => go(-1)}
          className="absolute right-0 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#e8d5d2] bg-white/95 text-rose shadow-md transition hover:bg-rose hover:text-white md:-right-4"
        >
          <ChevronRight size={20} />
        </button>
        <button
          type="button"
          aria-label="تصویر بعدی"
          onClick={() => go(1)}
          className="absolute left-0 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#e8d5d2] bg-white/95 text-rose shadow-md transition hover:bg-rose hover:text-white md:-left-4"
        >
          <ChevronLeft size={20} />
        </button>
      </div>

      <div className="mt-5 flex items-center justify-center gap-2">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`نمایش اسلاید ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-[7px] rounded-full transition-all ${
              i === index ? "w-6 bg-rose" : "w-[7px] bg-[#dcc7c3] hover:bg-[#c9a7a2]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
