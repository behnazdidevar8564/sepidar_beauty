import Link from "next/link";
import type { GalleryPage } from "@/lib/types";
import { PageBanner } from "@/components/ui/page-banner";
import { GalleryGrid } from "@/components/ui/gallery-grid";
import { BeforeAfter } from "@/components/ui/before-after";

export function GalleryCategoryPage({ gallery }: { gallery: GalleryPage }) {
  const isBeforeAfter = gallery.type === "beforeafter";

  return (
    <>
      <PageBanner title={gallery.title} />

      <section className="container-sp py-10 md:py-14">
        <div className="mx-auto max-w-[1120px]">
          <p className="mx-auto max-w-[760px] text-center text-[14.5px] leading-[2] text-[#665b59]">
            {isBeforeAfter
              ? "در این بخش می‌توانید نمونه کارهای قبل و بعد مشتریان سالن زیبایی سپیدار را مشاهده کنید. برای مقایسه هر تصویر، دستگیره را بکشید."
              : `گزیده‌ای از نمونه کارهای ${gallery.title.replace("نمونه کارهای ", "")} در سالن زیبایی سپیدار. برای مشاهده تصویر در اندازه بزرگ‌تر روی آن کلیک کنید.`}
          </p>

          {isBeforeAfter ? (
            <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.pairs.map((pair, i) => (
                <BeforeAfter
                  key={`${pair.before}-${i}`}
                  before={pair.before}
                  after={pair.after}
                  alt={`نمونه کار قبل و بعد ${i + 1}`}
                />
              ))}
            </div>
          ) : (
            <div className="mt-9">
              <GalleryGrid
                images={gallery.images}
                alt={gallery.title}
                aspect="square"
                className="md:grid-cols-3 xl:grid-cols-4"
              />
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link href="/رزرو-نوبت/" className="btn-sp rounded-xl px-7">
              رزرو نوبت
            </Link>
            <Link href="/نمونه-کارها/" className="btn-sp-outline inline-flex items-center gap-1.5">
              بازگشت به نمونه کارها
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
