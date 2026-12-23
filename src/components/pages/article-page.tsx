import Link from "next/link";
import type { Post } from "@/lib/types";
import { getRelatedPosts } from "@/lib/data";
import { toFaDigits, slugHref } from "@/lib/format";
import { CalendarIcon, ChevronLeft, ClockIcon, HeadsetIcon } from "@/components/ui/icons";

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

function buildToc(html: string) {
  let i = 0;
  const toc: Array<{ id: string; text: string }> = [];
  const withIds = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_m, inner: string) => {
    const text = stripTags(inner);
    if (!text) return _m;
    i += 1;
    const id = `section-${i}`;
    toc.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: withIds, toc };
}

export function ArticlePage({ post }: { post: Post }) {
  const { html, toc } = buildToc(post.contentHtml);
  const related = getRelatedPosts(post, 3);
  const primaryCat = post.categories[0];
  const hasFaq = html.includes('class="faq-item"');

  return (
    <>
      {/* breadcrumb strip */}
      <div className="bg-[#fbf8f7]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-3 text-[12.5px] md:px-5">
          <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-1.5 text-[#5d514f]">
            <Link href="/" className="transition hover:text-rose">
              خانه
            </Link>
            <span className="text-[#b5a5a2]">»</span>
            {primaryCat ? (
              <>
                <Link href={`/category/${primaryCat.slug}/`} className="transition hover:text-rose">
                  {primaryCat.name}
                </Link>
                <span className="text-[#b5a5a2]">»</span>
              </>
            ) : null}
            <span className="text-[#2b2726]">{post.title}</span>
          </nav>
          <span className="rounded-full bg-white px-3 py-1 text-[11.5px] text-[#665b59] shadow-sm">
            تاریخ به روزرسانی: {post.modifiedFa || post.dateFa}
          </span>
        </div>
      </div>

      {/* title banner */}
      <div className="mx-auto max-w-[1280px] px-3 pt-0 md:px-5">
        <div className="flex min-h-[80px] items-center justify-center rounded-[12px] bg-[linear-gradient(90deg,#b17d74_0%,#b9827a_55%,#b17d74_100%)] px-4 py-4 md:min-h-[90px]">
          <h1 className="text-center text-[22px] font-bold leading-[1.8] text-white md:text-[32px]">
            {post.title}
          </h1>
        </div>
      </div>

      <article className="pb-12 pt-6 md:pb-16">
        {/* featured image */}
        <div className="mx-auto max-w-[820px] px-4">
          <div className="overflow-hidden rounded-[18px] bg-[#f8eeeb] shadow-[0_12px_34px_rgba(90,55,50,0.12)]">
            <img
              src={post.image}
              alt={post.title}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>

        {/* meta */}
        <div className="container-sp mt-5">
          <div className="mx-auto flex max-w-[960px] flex-wrap items-center justify-center gap-2 text-[12px]">
            {post.categories.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}/`}
                className="rounded-full bg-[#fbf1ef] px-3 py-1.5 font-medium text-rose transition hover:bg-rose hover:text-white"
              >
                {c.name}
              </Link>
            ))}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#faf7f6] px-3 py-1.5 text-[#6e6260]">
              <CalendarIcon size={14} className="text-rose" />
              {post.dateFa}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#faf7f6] px-3 py-1.5 text-[#6e6260]">
              <ClockIcon size={14} className="text-rose" />
              {toFaDigits(post.readingTime)} دقیقه مطالعه
            </span>
          </div>
        </div>

        {/* body */}
        <div className="container-sp mt-6">
          <div className="mx-auto max-w-[1020px]">
            {toc.length >= 3 && !hasFaq && (
              <details className="mb-5 rounded-[18px] border border-[#f0e3df] bg-[#fdf9f8] px-5 py-4" open>
                <summary className="cursor-pointer text-[15px] font-bold text-[#3d3331]">
                  فهرست مطالب
                </summary>
                <ol className="mt-3 grid gap-x-6 gap-y-1.5 pe-5 text-[13.5px] leading-[2] text-[#5f5350] sm:grid-cols-2">
                  {toc.map((item, idx) => (
                    <li key={item.id} className="list-decimal marker:text-rose">
                      <a href={`#${item.id}`} className="transition hover:text-rose">
                        {item.text}
                      </a>
                      <span className="sr-only">{idx + 1}</span>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            <div className="rounded-[22px] border border-[#f3e8e4] bg-white px-4 py-6 shadow-[0_10px_30px_rgba(120,70,60,0.05)] md:px-10 md:py-9">
              <div className="article-content" dangerouslySetInnerHTML={{ __html: html }} />
            </div>

            {/* cta */}
            <div className="mt-7 flex flex-col items-center justify-between gap-4 rounded-[22px] bg-[linear-gradient(120deg,#fbf2ef_0%,#f5e2dd_100%)] px-6 py-6 text-center md:flex-row md:px-8 md:text-start">
              <div className="flex items-center gap-4">
                <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-rose shadow-sm sm:flex">
                  <HeadsetIcon size={26} />
                </span>
                <div>
                  <h2 className="text-[18px] font-bold text-[#2f2928] md:text-[21px]">
                    سوالی دارید یا می‌خواهید مشاوره بگیرید؟
                  </h2>
                  <p className="mt-1 text-[13px] leading-[2] text-[#6a5b58]">
                    کارشناسان سالن زیبایی سپیدار آماده پاسخگویی و ارائه مشاوره رایگان به شما هستند.
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 flex-wrap justify-center gap-3">
                <Link href="/مشاوره-رایگان/" className="btn-sp h-[44px] rounded-xl px-6 text-[14px]">
                  مشاوره رایگان
                </Link>
                <Link
                  href="/رزرو-نوبت/"
                  className="btn-sp btn-sp-light h-[44px] rounded-xl px-6 text-[14px]"
                >
                  رزرو نوبت
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* related */}
        {related.length > 0 && (
          <div className="container-sp mt-12">
            <div className="mx-auto max-w-[1220px]">
              <div className="mb-5 flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-[20px] font-bold text-[#272424] md:text-[23px]">
                  <span className="inline-block h-6 w-[3px] rounded-full bg-rose" />
                  مقالات پیشنهادی
                </h2>
                <Link
                  href={primaryCat ? `/category/${primaryCat.slug}/` : "/وبلاگ/"}
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-rose transition hover:text-rose-dark"
                >
                  مشاهده مقالات بیشتر
                  <ChevronLeft size={15} />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                  <article
                    key={p.id}
                    className="group flex flex-col overflow-hidden rounded-[14px] border border-[#f0e4e1] bg-white transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(120,70,60,0.09)]"
                  >
                    <Link href={slugHref(p.slug)} className="block h-[190px] overflow-hidden bg-[#f8eeeb]">
                      <img
                        src={p.image}
                        alt={p.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col p-4 text-center">
                      <h3 className="text-[15px] font-semibold leading-[1.9] text-[#282525]">
                        <Link href={slugHref(p.slug)} className="transition hover:text-rose">
                          {p.title}
                        </Link>
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-[1.9] text-[#7b6d6a]">
                        {p.excerpt}
                      </p>
                      <Link
                        href={slugHref(p.slug)}
                        className="mx-auto mt-3 inline-flex rounded-full border border-[#ead8d4] px-4 py-1 text-[12px] text-[#826b67] transition hover:border-rose hover:bg-rose hover:text-white"
                      >
                        مشاهده بیشتر
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}
      </article>
    </>
  );
}
