"use client";

import { useState } from "react";
import { cn } from "@/lib/format";

interface BeforeAfterProps {
  before: string;
  after: string;
  alt?: string;
  className?: string;
  labels?: boolean;
}

/** Interactive before/after comparison card. Drag the handle to compare. */
export function BeforeAfter({
  before,
  after,
  alt = "نمونه کار قبل و بعد سالن زیبایی سپیدار",
  className,
  labels = true,
}: BeforeAfterProps) {
  const [value, setValue] = useState(50);

  return (
    <div
      className={cn(
        "group relative aspect-[4/3] w-full select-none overflow-hidden rounded-[18px] bg-[#f3ece9] shadow-[0_8px_24px_rgba(70,40,35,0.1)]",
        className,
      )}
    >
      {/* after (full) */}
      <img
        src={after}
        alt={`${alt} - بعد`}
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      {/* before clipped */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 0 0 ${value}%)` }}
      >
        <img
          src={before}
          alt={`${alt} - قبل`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      {labels && (
        <>
          <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/55 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            قبل
          </span>
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-rose/90 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            بعد
          </span>
        </>
      )}

      {/* divider + handle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-[2px] bg-white/95 shadow-[0_0_10px_rgba(0,0,0,0.35)]"
        style={{ left: `${value}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-rose text-white shadow-lg">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        aria-label="مقایسه تصویر قبل و بعد"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        dir="ltr"
      />
    </div>
  );
}
