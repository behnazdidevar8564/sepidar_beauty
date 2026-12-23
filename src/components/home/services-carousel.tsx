"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HOME_SERVICES } from "@/lib/site";
import { ChevronLeft, ChevronRight } from "@/components/ui/icons";

function getVisibleCount() {
  if (typeof window === "undefined") return 4;
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 768) return 3;
  return 2;
}

export function ServicesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(4);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const maxIndex = Math.max(0, HOME_SERVICES.length - visible);

  useEffect(() => {
    const update = () => setVisible(getVisibleCount());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (index > maxIndex) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- keep pagination in range after a resize
      setIndex(maxIndex);
      const track = trackRef.current;
      if (track) track.scrollTo({ left: 0 });
    }
  }, [index, maxIndex]);

  const goTo = useCallback(
    (next: number, smooth = true) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(next, maxIndex));
      const card = track.firstElementChild as HTMLElement | null;
      const gap = parseFloat(getComputedStyle(track).columnGap || "20") || 20;
      const step = card ? card.offsetWidth + gap : 0;
      const distance = Math.min(clamped * step, track.scrollWidth - track.clientWidth);
      track.scrollTo({
        left: -distance,
        behavior: smooth ? "smooth" : "auto",
      });
      setIndex(clamped);
    },
    [maxIndex],
  );

  useEffect(() => {
    if (paused || maxIndex === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const timer = window.setInterval(() => {
      setIndex((current) => {
        const next = current >= maxIndex ? 0 : current + 1;
        const track = trackRef.current;
        if (track) {
          const card = track.firstElementChild as HTMLElement | null;
          const gap = parseFloat(getComputedStyle(track).columnGap || "20") || 20;
          const step = card ? card.offsetWidth + gap : 0;
          const distance = Math.min(next * step, track.scrollWidth - track.clientWidth);
          track.scrollTo({ left: -distance, behavior: "smooth" });
        }
        return next;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, maxIndex]);

  // Keep the controls in sync when the visitor swipes/scrolls manually.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const card = track.firstElementChild as HTMLElement | null;
        if (!card) return;
        const gap = parseFloat(getComputedStyle(track).columnGap || "20") || 20;
        const step = card.offsetWidth + gap;
        if (step <= 0) return;
        const current = Math.round(Math.abs(track.scrollLeft) / step);
        setIndex(Math.max(0, Math.min(current, maxIndex)));
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("scroll", onScroll);
    };
  }, [maxIndex, visible]);

  return (
    <section className="relative overflow-hidden bg-white pb-[68px] pt-[72px] md:pb-20 md:pt-20">
      <img
        src="/images/key/bg-shape.webp"
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 w-[230px] select-none opacity-90 md:w-[280px] xl:w-[309px]"
      />

      <div className="container-sp relative">
        <h2 className="section-title text-[25px] md:text-[28px]">خدمات تخصصی سپیدار</h2>

        <div
          className="mt-8 md:mt-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-[10px] overflow-x-auto overscroll-x-contain pb-5 pt-2 md:gap-[15px] lg:gap-5"
            style={{ scrollBehavior: "smooth" }}
            aria-label="خدمات تخصصی سپیدار"
          >
            {HOME_SERVICES.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group flex min-h-[235px] w-[calc((100%-10px)/2)] shrink-0 snap-start flex-col items-center justify-center rounded-2xl border border-[#e8cecc] bg-[#f9f5f3] px-2 py-6 text-center transition duration-200 hover:border-rose hover:bg-[#fcf8f6] hover:shadow-[0_10px_24px_rgba(193,124,122,0.09)] md:min-h-[290px] md:w-[calc((100%-30px)/3)] md:px-3 md:py-7 lg:min-h-[340px] lg:w-[calc((100%-60px)/4)] lg:rounded-[22px] lg:px-[15px] lg:pb-8 lg:pt-[38px]"
              >
                <span className="mb-3 flex h-[105px] w-[105px] items-center justify-center md:mb-4 md:h-[125px] md:w-[125px] lg:mb-[18px] lg:h-[145px] lg:w-[145px]">
                  <img
                    src={service.image}
                    alt={service.alt}
                    width={240}
                    height={240}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </span>
                <h3 className="text-[15px] font-bold leading-[1.8] text-[#414141] md:text-[17px] lg:text-[19px]">
                  {service.title}
                </h3>
                <img
                  src="/images/key/sep.svg"
                  alt=""
                  loading="lazy"
                  className="my-2 h-[15px] w-[90px] object-contain md:my-2.5 md:w-[110px] lg:my-3 lg:h-5 lg:w-[130px]"
                />
                <p className="text-[12px] font-normal leading-[1.9] text-[#777] md:text-[13px] lg:text-[14px]">
                  {service.desc}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-0.5 flex items-center justify-center gap-3 md:mt-1.5 md:gap-[18px]">
            <button
              type="button"
              aria-label="خدمات قبلی"
              onClick={() => goTo(index - 1)}
              className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#e8cecc] text-[#c17c7a] transition hover:border-[#c17c7a] hover:bg-[#c17c7a] hover:text-white md:h-10 md:w-10"
            >
              <ChevronRight size={18} />
            </button>

            <div className="flex items-center justify-center gap-1.5" aria-label="موقعیت اسلایدها">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`نمایش موقعیت ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => goTo(i)}
                  className={`block h-[7px] rounded-[20px] p-0 transition-all duration-300 ${
                    i === index ? "w-[23px] bg-[#c17c7a]" : "w-[7px] bg-[#e8d4d1] hover:bg-[#dbb9b6]"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="خدمات بعدی"
              onClick={() => goTo(index + 1)}
              className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#e8cecc] text-[#c17c7a] transition hover:border-[#c17c7a] hover:bg-[#c17c7a] hover:text-white md:h-10 md:w-10"
            >
              <ChevronLeft size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
