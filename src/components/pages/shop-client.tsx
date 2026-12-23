"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { toFaDigits } from "@/lib/format";
import { ProductCard } from "@/components/ui/product-card";
import { SearchIcon } from "@/components/ui/icons";

const PAGE_SIZE = 16;

type SortKey = "default" | "newest" | "cheap" | "expensive" | "name";

export function ShopClient({
  products,
  recent,
}: {
  products: Product[];
  recent: Product[];
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("default");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = q
      ? products.filter((p) =>
          `${p.name} ${p.categories.join(" ")} ${p.shortDescription}`.toLowerCase().includes(q),
        )
      : [...products];
    switch (sort) {
      case "newest":
        list = list.sort((a, b) => b.id - a.id);
        break;
      case "cheap":
        list = list.sort((a, b) => a.price - b.price);
        break;
      case "expensive":
        list = list.sort((a, b) => b.price - a.price);
        break;
      case "name":
        list = list.sort((a, b) => a.name.localeCompare(b.name, "fa"));
        break;
      default:
        break;
    }
    return list;
  }, [products, query, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const visible = filtered.slice(startIndex, startIndex + PAGE_SIZE);

  const goPage = (next: number) => {
    setPage(Math.max(1, Math.min(next, totalPages)));
    const el = document.getElementById("shop-top");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="shop-top" className="mx-auto w-full max-w-[1280px] scroll-mt-24 px-4 pb-12 pt-7 md:px-5 lg:px-0">
      <div className="grid gap-7 lg:grid-cols-[300px_minmax(0,1fr)]">
        {/* sidebar (right) */}
        <aside className="order-1 space-y-7">
          <div className="flex h-[56px] items-center overflow-hidden rounded-[16px] bg-[#f074a5] px-4 text-white shadow-[0_8px_20px_rgba(240,116,165,0.22)]">
            <SearchIcon size={19} className="shrink-0 text-white/90" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="جستجوی محصول..."
              aria-label="جستجوی محصول"
              className="h-full min-w-0 flex-1 bg-transparent px-3 text-[14px] text-white outline-none placeholder:text-white/85"
            />
          </div>

          <div className="rounded-[16px] border border-[#eadfdb] bg-white p-5 shadow-[0_8px_22px_rgba(120,70,60,0.05)]">
            <h2 className="text-center text-[17px] font-semibold text-[#2d2a2a]">
              آخرین محصولات
              <span className="mx-auto mt-2 block h-[2px] w-9 rounded-full bg-[#e9a0a0]" />
            </h2>
            <ul className="mt-4 space-y-1">
              {recent.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/product/${p.slug}/`}
                    className="group flex items-center justify-between gap-3 rounded-xl px-1 py-2 transition hover:bg-[#fdf8f7]"
                  >
                    <span className="text-[13px] font-medium leading-[1.9] text-[#3a3635] transition group-hover:text-rose">
                      {p.name}
                    </span>
                    <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white">
                      <img
                        src={p.featured}
                        alt={p.name}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/shop/"
              className="mt-4 flex h-[38px] items-center justify-center rounded-lg bg-[#fdf4f2] text-[12.5px] font-medium text-[#8a5a56] transition hover:bg-rose hover:text-white"
            >
              مشاهده همه محصولات
            </Link>
          </div>

          <div className="hidden rounded-[16px] bg-[linear-gradient(160deg,#fdf6f4,#f8ebe8)] p-5 text-center text-[12.5px] leading-[2] text-[#6f615e] lg:block">
            <p className="font-bold text-[#3e3432]">مشاوره خرید محصولات آرایشی</p>
            <p className="mt-1">
              برای انتخاب محصول مناسب پوست و موی خود، با کارشناسان سپیدار در تماس باشید.
            </p>
            <Link
              href="/مشاوره-رایگان/"
              className="mt-3 inline-flex h-[38px] items-center rounded-lg bg-rose px-5 text-[12.5px] text-white transition hover:bg-rose-dark"
            >
              مشاوره رایگان
            </Link>
          </div>
        </aside>

        {/* products (left) */}
        <div className="order-2 min-w-0">
          <div dir="ltr" className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div dir="rtl" className="relative">
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as SortKey);
                  setPage(1);
                }}
                aria-label="مرتب‌سازی محصولات"
                className="h-[56px] w-[240px] appearance-none rounded-[4px] border border-[#ded6d3] bg-white px-5 pe-10 text-[14px] text-[#3f3a39] outline-none transition focus:border-rose"
              >
                <option value="default">مرتب‌سازی پیش‌فرض</option>
                <option value="newest">جدیدترین محصولات</option>
                <option value="cheap">ارزان‌ترین</option>
                <option value="expensive">گران‌ترین</option>
                <option value="name">مرتب‌سازی بر اساس نام</option>
              </select>
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[11px] text-[#6c615f]">
                ▾
              </span>
            </div>
            <p dir="rtl" className="text-[14px] font-medium text-[#2f2b2a]">
              {filtered.length === 0
                ? "نتیجه‌ای یافت نشد"
                : `نمایش ${toFaDigits(startIndex + 1)}–${toFaDigits(
                    Math.min(startIndex + PAGE_SIZE, filtered.length),
                  )} از ${toFaDigits(filtered.length)} نتیجه`}
            </p>
          </div>

          {visible.length === 0 ? (
            <div className="rounded-[18px] border border-dashed border-[#e6d4d0] bg-[#fdfaf9] px-6 py-16 text-center">
              <p className="text-[17px] font-bold text-[#3b3331]">محصولی با این عنوان پیدا نشد</p>
              <p className="mt-2 text-[13px] text-[#7a6c69]">
                عبارت دیگری را جستجو کنید تا محصولات مرتبط را ببینید.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setPage(1);
                }}
                className="btn-sp mt-5 rounded-xl px-6"
              >
                نمایش همه محصولات
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 xl:grid-cols-4">
              {visible.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav aria-label="صفحه‌بندی محصولات" className="mt-9 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goPage(i + 1)}
                  aria-current={safePage === i + 1 ? "page" : undefined}
                  className={`flex h-8 w-8 items-center justify-center rounded-[3px] border text-[12px] transition ${
                    safePage === i + 1
                      ? "border-rose bg-white font-bold text-rose"
                      : "border-[#ded6d3] bg-white text-[#554846] hover:border-rose hover:text-rose"
                  }`}
                >
                  {toFaDigits(i + 1)}
                </button>
              ))}
            </nav>
          )}

          {products.length > 0 && (
            <p className="mt-5 text-center text-[12px] text-[#9b8c89]">
              قیمت‌ها به تومان است. برای ثبت سفارش یا اطلاع از موجود شدن محصولات با سالن تماس بگیرید.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
