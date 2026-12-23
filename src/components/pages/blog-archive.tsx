"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import type { Post } from "@/lib/types";
import { BLOG_SIDEBAR_COURSES, SITE } from "@/lib/site";
import { toFaDigits } from "@/lib/format";
import {
  ChevronLeft,
  ChevronRight,
  CloseIcon,
  HeadsetIcon,
  PhoneIcon,
  SearchIcon,
} from "@/components/ui/icons";

const PAGE_SIZE = 15;

function ArticleCard({ post }: { post: Post }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[12px] border border-[#f0e4e1] bg-[#fdfdfd] transition duration-200 hover:-translate-y-0.5 hover:border-[#e6cbc6] hover:shadow-[0_12px_28px_rgba(120,70,60,0.09)]">
      <Link href={`/${post.slug}/`} className="block overflow-hidden bg-[#f8eeeb]">
        <div className="relative h-[180px] w-full overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col items-center px-4 pb-5 pt-4 text-center">
        <h3 className="text-[15.5px] font-semibold leading-[1.9] text-[#262424]">
          <Link href={`/${post.slug}/`} className="transition hover:text-rose">
            {post.title}
          </Link>
        </h3>
        <span className="mt-2 line-clamp-2 text-[12px] leading-[1.9] text-[#8b7d7a]">
          {post.excerpt}
        </span>
        <Link
          href={`/${post.slug}/`}
          className="mt-3 inline-flex items-center justify-center rounded-full border border-[#ead8d4] bg-white px-5 py-1 text-[12.5px] text-[#826b67] transition hover:border-rose hover:bg-rose hover:text-white"
        >
          مشاهده بیشتر
        </Link>
      </div>
    </article>
  );
}

function ArticleCardLtr({ post }: { post: Post }) {
  return (
    <div dir="rtl" className="h-full">
      <ArticleCard post={post} />
    </div>
  );
}

export function BlogArchive({ source, categoryLabel }: { source: Post[]; categoryLabel?: string }) {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return source;
    return source.filter((p) => {
      const hay = `${p.title} ${p.excerpt} ${p.contentHtml.replace(/<[^>]+>/g, " ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [source, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    setQuery(searchInput);
    setPage(1);
  };

  const clearSearch = () => {
    setSearchInput("");
    setQuery("");
    setPage(1);
  };

  const goPage = (next: number) => {
    setPage(Math.max(1, Math.min(next, totalPages)));
    if (typeof window !== "undefined") {
      const top = document.getElementById("blog-grid-top");
      if (top) top.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="blog-grid-top" className="container-sp scroll-mt-24 py-9 md:py-10">
      <div className="mx-auto grid max-w-[1220px] gap-6 lg:grid-cols-[290px_minmax(0,1fr)]">
        {/* sidebar (right side in RTL) */}
        <aside className="order-1 space-y-5 self-start lg:sticky lg:top-[88px]">
          {/* search */}
          <div className="rounded-[16px] border border-[#f0e4e1] bg-white p-5 shadow-[0_8px_22px_rgba(120,70,60,0.05)]">
            <h3 className="flex items-center gap-2 text-[17px] font-bold text-[#252323]">
              <span className="inline-block h-5 w-[3px] rounded-full bg-rose" />
              جستجو در آموزش‌ها
            </h3>
            <form onSubmit={submitSearch} className="mt-4 flex h-[46px] items-center overflow-hidden rounded-[10px] bg-[#fbf7f4]">
              <button
                type="submit"
                aria-label="جستجو"
                className="flex h-full w-[46px] shrink-0 items-center justify-center bg-rose text-white transition hover:bg-rose-dark"
              >
                <SearchIcon size={19} />
              </button>
              <input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="دنبال چه آموزشی هستید؟"
                aria-label="جستجو در مقالات"
                className="h-full min-w-0 flex-1 bg-transparent px-3 text-[13px] text-[#3a3331] outline-none placeholder:text-[#a39591]"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="پاک کردن جستجو"
                  className="me-2 flex h-7 w-7 items-center justify-center rounded-full text-[#a08f8b] hover:bg-white"
                >
                  <CloseIcon size={15} />
                </button>
              )}
            </form>
          </div>

          {/* course links */}
          <div className="rounded-[16px] border border-[#f0e4e1] bg-white p-5 shadow-[0_8px_22px_rgba(120,70,60,0.05)]">
            <h3 className="flex items-center gap-2 text-[17px] font-bold text-[#252323]">
              <span className="inline-block h-5 w-[3px] rounded-full bg-rose" />
              دوره‌های آموزشی
            </h3>
            <ul className="mt-3">
              {BLOG_SIDEBAR_COURSES.map((item) => (
                <li key={item.href} className="border-b border-[#f5eeec] last:border-0">
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between gap-2 py-2.5 text-[13px] text-[#4a4341] transition hover:text-rose"
                  >
                    <span>{item.label}</span>
                    <ChevronLeft size={14} className="text-[#b9a7a3] transition group-hover:-translate-x-0.5 group-hover:text-rose" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/category/آموزش/"
              className="mt-4 flex h-[40px] items-center justify-center rounded-lg bg-[#fbf3f1] text-[13px] font-medium text-[#6c5652] transition hover:bg-rose hover:text-white"
            >
              مشاهده تمام آموزش‌ها
            </Link>
          </div>

          {/* consultation card */}
          <div className="rounded-[18px] bg-[linear-gradient(160deg,#fdf6f4_0%,#f8ebe8_100%)] p-5 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-[14px] border border-[#f1ded9] bg-white text-rose shadow-sm">
              <HeadsetIcon size={22} />
            </span>
            <h3 className="mt-3 text-[16px] font-bold text-[#2e2a29]">مشاوره آموزشی سپیدار</h3>
            <p className="mt-2 text-[12px] leading-[2] text-[#6f615e]">
              برای انتخاب دوره مناسب و اطلاع از شرایط ثبت‌نام، با کارشناسان آکادمی زیبایی سپیدار در
              ارتباط باشید.
            </p>
            <Link
              href="/مشاوره-رایگان/"
              className="mt-4 flex h-[42px] items-center justify-center rounded-lg bg-rose text-[13px] font-medium text-white transition hover:bg-rose-dark"
            >
              دریافت مشاوره رایگان
            </Link>
            <a
              href={SITE.phoneHref}
              className="mt-3 inline-flex items-center gap-2 text-[12.5px] font-bold text-[#6f5f5c]"
              dir="ltr"
            >
              <PhoneIcon size={15} className="text-rose" />
              {SITE.phoneDisplay}
            </a>
          </div>
        </aside>

        {/* main */}
        <div className="order-2 min-w-0">
          {query && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#f0e2df] bg-[#fdf8f7] px-4 py-3 text-[13px] text-[#5f514e]">
              <span>
                نتایج جستجو برای «<strong className="text-rose">{query}</strong>»:{" "}
                {toFaDigits(filtered.length)} مقاله
              </span>
              <button
                type="button"
                onClick={clearSearch}
                className="rounded-full border border-[#e7d3cf] bg-white px-3 py-1 text-[12px] text-rose transition hover:bg-rose hover:text-white"
              >
                نمایش همه مقالات
              </button>
            </div>
          )}

          {visible.length === 0 ? (
            <div className="rounded-[18px] border border-dashed border-[#e6d4d0] bg-[#fdfaf9] px-6 py-16 text-center">
              <p className="text-[17px] font-bold text-[#3b3331]">مقاله‌ای با این عنوان پیدا نشد</p>
              <p className="mt-2 text-[13px] text-[#7a6c69]">
                عبارت دیگری را جستجو کنید یا همه مقالات {categoryLabel ? categoryLabel : "وبلاگ"} را ببینید.
              </p>
              <button type="button" onClick={clearSearch} className="btn-sp mt-5 rounded-xl px-6">
                نمایش همه مقالات
              </button>
            </div>
          ) : (
            <div dir="ltr" className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((post) => (
                <ArticleCardLtr key={post.id} post={post} />
              ))}
            </div>
          )}

          {filtered.length > 0 && totalPages > 1 && (
            <nav aria-label="صفحه‌بندی مقالات" className="mt-8 flex items-center justify-center gap-1.5">
              <button
                type="button"
                aria-label="صفحه قبلی"
                disabled={safePage === 1}
                onClick={() => goPage(safePage - 1)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-rose transition hover:bg-[#fbf1ef] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronRight size={18} />
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goPage(i + 1)}
                  aria-current={safePage === i + 1 ? "page" : undefined}
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-[14px] transition ${
                    safePage === i + 1
                      ? "bg-rose font-bold text-white"
                      : "text-[#514644] hover:bg-[#fbf1ef] hover:text-rose"
                  }`}
                >
                  {toFaDigits(i + 1)}
                </button>
              ))}
              <button
                type="button"
                aria-label="صفحه بعدی"
                disabled={safePage === totalPages}
                onClick={() => goPage(safePage + 1)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-rose transition hover:bg-[#fbf1ef] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft size={18} />
              </button>
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}
