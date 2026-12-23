"use client";

import Link from "next/link";
import { PageBanner } from "@/components/ui/page-banner";
import { useStore } from "@/components/providers/store-provider";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ui/product-card";
import { HeartIcon, CloseIcon } from "@/components/ui/icons";

export function WishlistClient() {
  const { wishlist, hydrated, toggleWishlist } = useStore();
  const items = products.filter((p) => wishlist.includes(p.id));

  return (
    <>
      <PageBanner
        title="علاقه مندی"
        subtitle="محصولاتی که دوست دارید را اینجا ذخیره کنید تا بعداً راحت‌تر پیدا شوند."
        variant="petals"
      />

      <section className="mx-auto w-full max-w-[1220px] px-4 py-10 md:px-5 md:py-14">
        {!hydrated ? (
          <div className="h-[160px] animate-pulse rounded-2xl bg-[#faf4f2]" />
        ) : items.length === 0 ? (
          <>
            <div className="border-t-[3px] border-[#2e6da4] bg-[#f7f7f7] px-5 py-5 text-[15px] font-medium text-[#3a3a3a]">
              <span className="flex items-center gap-2">
                <HeartIcon size={19} className="text-[#2e6da4]" />
                هیچ محصولی در لیست علاقه‌مندی‌ها وجود ندارد.
              </span>
            </div>
            <div className="mt-5 flex justify-start">
              <Link
                href="/shop/"
                className="inline-flex h-[46px] items-center justify-center rounded-[3px] bg-[#e9e6e5] px-6 text-[14px] font-medium text-[#333] transition hover:bg-[#dcd7d5]"
              >
                بازگشت به فروشگاه
              </Link>
            </div>
            <div className="mx-auto mt-10 max-w-[760px] rounded-[20px] border border-dashed border-[#e6d4d0] bg-[#fdfaf9] px-6 py-8 text-center text-[13px] leading-[2] text-[#6f615e]">
              برای افزودن محصول به علاقه‌مندی‌ها، در صفحه هر محصول روی آیکون قلب کلیک کنید.
            </div>
          </>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[14px] font-medium text-[#3b3432]">
                {items.length.toLocaleString("fa-IR")} محصول در لیست علاقه‌مندی‌های شما
              </p>
              <Link href="/shop/" className="text-[13px] font-medium text-rose underline underline-offset-4">
                مشاهده همه محصولات
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 xl:grid-cols-4">
              {items.map((p) => (
                <div key={p.id} className="relative">
                  <ProductCard product={p} />
                  <button
                    type="button"
                    onClick={() => toggleWishlist(p.id)}
                    aria-label={`حذف ${p.name} از علاقه‌مندی‌ها`}
                    className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-rose shadow-md transition hover:bg-rose hover:text-white"
                  >
                    <CloseIcon size={16} />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
