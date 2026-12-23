import Link from "next/link";
import type { ServicePage as ServicePageData } from "@/lib/types";
import { GalleryGrid } from "@/components/ui/gallery-grid";
import { BeforeAfter } from "@/components/ui/before-after";
import { CalendarIcon, ChevronLeft, PhoneIcon } from "@/components/ui/icons";
import { SITE } from "@/lib/site";

export function ServicePage({ service }: { service: ServicePageData }) {
  const allImages = [
    ...service.gallery,
    ...service.pairs.flatMap((p) => [p.before, p.after]),
  ];

  return (
    <>
      {/* hero */}
      <section className="overflow-hidden pb-12 pt-8 md:pb-16 md:pt-10">
        <div className="container-sp">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="order-1">
              <h1 className="text-[21px] font-semibold leading-[1.8] text-[#222] md:text-[24px]">
                {service.heading}
              </h1>
              <p className="mt-4 text-justify text-[15px] leading-[2.15] text-[#444] md:text-[15.5px]">
                {service.description}
              </p>
              <p className="mt-4 text-justify text-[14.5px] leading-[2.1] text-[#666]">
                در سالن زیبایی سپیدار، تمام خدمات با مشاوره تخصصی، مواد باکیفیت و توسط آرایشگران
                مجرب انجام می‌شود تا بهترین نتیجه را متناسب با چهره و سلیقه شما دریافت کنید. برای
                انتخاب خدمات مناسب و اطلاع از شرایط و تعرفه‌ها، همین حالا مشاوره رایگان بگیرید.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/مشاوره-رایگان/"
                  className="inline-flex h-[46px] items-center justify-center rounded-[4px] bg-[#e7c65a] px-7 text-[14px] font-medium text-[#2e2e2e] transition hover:bg-[#dcb746]"
                >
                  دریافت مشاوره رایگان
                </Link>
                <Link
                  href="/رزرو-نوبت/"
                  className="inline-flex h-[46px] items-center gap-2 rounded-[4px] border border-[#e7c65a] px-6 text-[14px] font-medium text-[#7a6521] transition hover:bg-[#e7c65a] hover:text-[#2e2e2e]"
                >
                  <CalendarIcon size={17} />
                  رزرو نوبت
                </Link>
              </div>
            </div>

            <div className="order-2 flex justify-center">
              <div className="relative w-full max-w-[390px] pb-2 pe-2">
                <div
                  className="absolute bottom-0 right-0 h-[94%] w-[92%] rounded-t-[230px] bg-[linear-gradient(180deg,#e7c65a_0%,#f3e1a2_100%)]"
                  aria-hidden
                />
                {service.heroImage ? (
                  <img
                    src={service.heroImage}
                    alt={service.title}
                    className="relative z-10 h-[420px] w-full rounded-t-[230px] object-cover md:h-[520px]"
                  />
                ) : (
                  <div className="relative z-10 h-[420px] w-full rounded-t-[230px] bg-rose-soft md:h-[520px]" />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* before / after */}
      {service.pairs.length > 0 && (
        <section className="relative overflow-hidden py-12 md:py-16">
          <div
            className="absolute inset-y-0 left-0 hidden w-[48%] bg-[linear-gradient(130deg,#e3bd42_0%,#efdc8f_55%,#f7efc9_100%)] md:block"
            aria-hidden
          />
          <div className="container-sp relative">
            <h2 className="text-center text-[22px] font-semibold leading-[1.8] text-[#2b2b2b] md:text-[25px]">
              نمونه هایی از خدمات سپیدار بیوتی
            </h2>
            <div className="mx-auto mt-8 grid max-w-[960px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {service.pairs.map((pair, i) => (
                <BeforeAfter
                  key={`${pair.before}-${i}`}
                  before={pair.before}
                  after={pair.after}
                  alt={`${service.title} - نمونه ${i + 1}`}
                />
              ))}
            </div>
            <p className="mt-5 text-center text-[12.5px] text-[#6d625d]">
              دستگیره را بکشید تا نتیجه قبل و بعد از خدمات را مقایسه کنید.
            </p>
          </div>
        </section>
      )}

      {/* gallery */}
      {service.gallery.length > 0 && (
        <section className="bg-[#fdfaf9] py-12 md:py-16">
          <div className="container-sp">
            <h2 className="text-center text-[22px] font-semibold leading-[1.8] text-[#2b2b2b] md:text-[25px]">
              تصاویری از خدمات سپیدار بیوتی
            </h2>
            <div className="mx-auto mt-8 max-w-[1060px]">
              <GalleryGrid images={service.gallery} alt={service.title} aspect="landscape" />
            </div>
          </div>
        </section>
      )}

      {/* cta */}
      <section className="container-sp py-12 md:py-16">
        <div className="flex flex-col items-center justify-between gap-5 rounded-[24px] bg-[linear-gradient(120deg,#fbf3f0_0%,#f6e5e0_100%)] px-6 py-8 text-center md:flex-row md:px-10 md:text-start">
          <div>
            <h2 className="text-[20px] font-bold text-[#332b2a] md:text-[24px]">
              آماده‌اید زیبایی خود را به سپیدار بسپارید؟
            </h2>
            <p className="mt-2 text-[14px] leading-[1.9] text-[#6a5a57]">
              برای دریافت مشاوره رایگان و رزرو نوبت، همین حالا با ما تماس بگیرید.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap justify-center gap-3">
            <a
              href={SITE.phoneHref}
              className="inline-flex h-[46px] items-center gap-2 rounded-xl bg-rose px-6 text-[14px] text-white transition hover:bg-rose-dark"
              dir="ltr"
            >
              <PhoneIcon size={17} />
              {SITE.phoneDisplay}
            </a>
            <Link
              href="/رزرو-نوبت/"
              className="inline-flex h-[46px] items-center gap-2 rounded-xl border border-rose bg-white px-6 text-[14px] text-rose transition hover:bg-rose hover:text-white"
            >
              رزرو نوبت
              <ChevronLeft size={16} />
            </Link>
          </div>
        </div>
      </section>

      <span className="hidden">{allImages.length}</span>
    </>
  );
}
