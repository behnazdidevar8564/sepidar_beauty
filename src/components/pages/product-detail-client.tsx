"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatToman, toFaDigits } from "@/lib/format";
import { useStore } from "@/components/providers/store-provider";
import { ProductCard } from "@/components/ui/product-card";
import {
  BoxIcon,
  CartIcon,
  CheckIcon,
  ChevronLeft,
  HeartIcon,
  ShieldIcon,
  TruckIcon,
} from "@/components/ui/icons";

const guarantees = [
  { Icon: ShieldIcon, title: "ضمانت", desc: "ضمانت اصل بودن کالا" },
  { Icon: TruckIcon, title: "ارسال رایگان", desc: "سفارش بیش از یک میلیون و پانصد هزار تومان" },
  { Icon: BoxIcon, title: "ارسال سریع", desc: "بین ۴ تا ۷ روز کاری" },
];

export function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { addItem, lastAdded, toggleWishlist, isWishlisted } = useStore();
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const added = lastAdded === product.id;
  const wished = isWishlisted(product.id);
  const images = product.images.length ? product.images : [{ src: product.featured, alt: product.name }];

  return (
    <>
      <section className="mx-auto w-full max-w-[1280px] px-4 pb-10 pt-6 md:px-5 lg:px-0">
        {/* breadcrumb */}
        <nav
          aria-label="مسیر صفحه"
          className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-[#8c7f7c]"
        >
          <Link href="/" className="transition hover:text-rose">
            خانه
          </Link>
          <span>/</span>
          <Link href="/shop/" className="transition hover:text-rose">
            فروشگاه
          </Link>
          {product.categories.map((c) => (
            <span key={c} className="inline-flex items-center gap-1.5">
              <span>/</span>
              <span>{c}</span>
            </span>
          ))}
          <span>/</span>
          <span className="text-[#554a48]">{product.name}</span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {/* gallery (right on desktop) */}
          <div className="order-1">
            <div className="relative flex h-[360px] items-center justify-center overflow-hidden rounded-[22px] border border-[#f2e8e5] bg-white md:h-[520px]">
              <img
                src={images[activeImage]?.src || product.featured}
                alt={images[activeImage]?.alt || product.name}
                className="max-h-[88%] max-w-[88%] object-contain"
              />
            </div>
            {images.length > 1 && (
              <div className="mt-3 flex items-center justify-center gap-2.5">
                {images.map((img, i) => (
                  <button
                    key={`${img.src}-${i}`}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    aria-label={`نمایش تصویر ${i + 1}`}
                    className={`flex h-[70px] w-[70px] items-center justify-center overflow-hidden rounded-xl border-2 bg-white p-1 transition ${
                      activeImage === i ? "border-rose" : "border-[#f0e3df] hover:border-[#d9bcb6]"
                    }`}
                  >
                    <img src={img.src} alt={img.alt} className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* info (left on desktop) */}
          <div className="order-2 flex flex-col">
            <h1 className="text-[21px] font-bold leading-[1.8] text-[#262424] md:text-[25px]">
              {product.name}
            </h1>
            <p className="mt-3 text-[14.5px] font-medium leading-[2.1] text-[#3c3837] md:text-[15.5px]">
              {product.shortDescription}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <p className="text-[23px] font-bold text-[#232121]">{formatToman(product.price)}</p>
              {product.onSale && product.regularPrice > product.price && (
                <p className="text-[14px] text-[#9b8c89] line-through">
                  {formatToman(product.regularPrice)}
                </p>
              )}
            </div>
            <p className="mt-1.5 text-[13px] font-medium text-[#c4463c]">ناموجود</p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="flex h-[46px] items-center overflow-hidden rounded-xl border border-[#e9d9d5] bg-white">
                <button
                  type="button"
                  aria-label="کاهش تعداد"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-full w-10 items-center justify-center text-[18px] text-rose transition hover:bg-[#fdf3f1]"
                >
                  −
                </button>
                <span className="w-9 text-center text-[14px] font-bold text-[#3c3433]">
                  {toFaDigits(qty)}
                </span>
                <button
                  type="button"
                  aria-label="افزایش تعداد"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  className="flex h-full w-10 items-center justify-center text-[18px] text-rose transition hover:bg-[#fdf3f1]"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => addItem(product, qty)}
                className={`inline-flex h-[46px] items-center justify-center gap-2 rounded-xl px-6 text-[14px] font-medium text-white transition ${
                  added ? "bg-[#2f9e5b]" : "bg-rose hover:bg-rose-dark"
                }`}
              >
                {added ? <CheckIcon size={18} /> : <CartIcon size={18} />}
                {added ? "به سبد اضافه شد" : "افزودن به سبد خرید"}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wished ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
                aria-pressed={wished}
                className={`flex h-[46px] w-[46px] items-center justify-center rounded-xl border transition ${
                  wished
                    ? "border-rose bg-rose text-white"
                    : "border-[#e9d9d5] bg-white text-rose hover:border-rose"
                }`}
              >
                <HeartIcon size={20} filled={wished} />
              </button>
            </div>

            {wished && (
              <p className="mt-2 text-[12px] text-[#6f605d]">
                این محصول به{" "}
                <Link href="/علاقه-مندی/" className="font-bold text-rose underline underline-offset-4">
                  لیست علاقه‌مندی‌ها
                </Link>{" "}
                اضافه شد.
              </p>
            )}

            <div className="mt-7 grid grid-cols-3 border-y border-[#eee4e1] py-5">
              {guarantees.map(({ Icon, title, desc }, i) => (
                <div
                  key={title}
                  className={`flex flex-col items-center px-1.5 text-center ${
                    i > 0 ? "border-s border-[#eee4e1]" : ""
                  }`}
                >
                  <Icon size={40} strokeWidth={1.1} className="text-[#c7bab7]" />
                  <p className="mt-1.5 text-[13px] font-medium text-rose">{title}</p>
                  <p className="mt-0.5 text-[10.5px] leading-[1.8] text-[#8e817e]">{desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl bg-[#fdf8f7] px-4 py-3 text-[12px] leading-[2] text-[#6d5f5c]">
              کد محصول: <span dir="ltr">{product.id}</span> — برای اطلاع از موجود شدن این محصول یا
              ثبت سفارش تلفنی با شماره{" "}
              <a href="tel:09002670270" className="font-bold text-rose" dir="ltr">
                09002670270
              </a>{" "}
              در تماس باشید.
            </div>
          </div>
        </div>

        {/* description */}
        <div className="mx-auto mt-12 max-w-[1040px] rounded-[22px] border border-[#f1e6e2] bg-white px-5 py-7 shadow-[0_10px_28px_rgba(120,70,60,0.05)] md:px-9">
          <h2 className="flex items-center gap-2 text-[20px] font-bold text-[#292626] md:text-[22px]">
            <span className="inline-block h-6 w-[3px] rounded-full bg-rose" />
            توضیحات محصول
          </h2>
          <div
            className="article-content mt-4 !text-[15px]"
            dangerouslySetInnerHTML={{ __html: product.description }}
          />
          {product.categories.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#f4ece9] pt-4 text-[12.5px] text-[#6f615e]">
              <span className="font-bold text-[#3c3432]">دسته‌بندی:</span>
              {product.categories.map((c) => (
                <span key={c} className="rounded-full bg-[#fbf3f1] px-3 py-1 text-rose">
                  {c}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* related */}
        {related.length > 0 && (
          <div className="mx-auto mt-12 max-w-[1260px]">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 text-[20px] font-bold text-[#292626] md:text-[23px]">
                <span className="inline-block h-6 w-[3px] rounded-full bg-rose" />
                محصولات مشابه
              </h2>
              <Link
                href="/shop/"
                className="inline-flex items-center gap-1 text-[13px] font-medium text-rose transition hover:text-rose-dark"
              >
                مشاهده همه محصولات
                <ChevronLeft size={15} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 xl:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
