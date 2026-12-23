import type { ReactNode } from "react";
import { cn } from "@/lib/format";

interface PageBannerProps {
  title: ReactNode;
  subtitle?: string;
  variant?: "soft" | "petals";
  className?: string;
}

/** The two page-title treatments used across the site. */
export function PageBanner({ title, subtitle, variant = "soft", className }: PageBannerProps) {
  if (variant === "petals") {
    return (
      <section
        className={cn(
          "relative flex min-h-[210px] items-center justify-center bg-cover bg-center md:min-h-[313px]",
          className,
        )}
        style={{ backgroundImage: "url('/images/key/page-hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-[#fff5f2]/10" />
        <div className="container-sp relative text-center">
          <h1 className="text-[26px] font-bold leading-[1.6] text-rose md:text-[34px]">
            {title}
          </h1>
          {subtitle && (
            <p className="mx-auto mt-2 max-w-[620px] text-[14px] text-[#6b5754] md:text-[16px]">
              {subtitle}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className={cn("bg-[#faf7f6] py-7 md:py-8", className)}>
      <div className="container-sp text-center">
        <h1 className="text-[20px] font-bold leading-[1.7] text-[#222] md:text-[24px]">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-2 max-w-[680px] text-[13.5px] leading-8 text-[#6f6462] md:text-[15px]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
