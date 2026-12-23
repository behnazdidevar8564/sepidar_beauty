import Link from "next/link";
import { SITE } from "@/lib/site";

export function EventsPage() {
  return (
    <section className="mx-auto w-full max-w-[1140px] px-4 pb-12 pt-10 md:px-5 md:pt-12">
      <div className="rounded-[14px] border-y-2 border-[#ef83b0] bg-[linear-gradient(180deg,rgba(253,238,244,0.75)_0%,rgba(255,255,255,0)_100%)] px-4 py-4 text-center text-[19px] font-medium leading-[1.8] text-[#ef83b0] md:text-[26px]">
        سپیدار، همراه شما در تمامی لحظات زیبایی
      </div>

      <h1 className="mx-auto mt-10 max-w-[960px] text-center text-[22px] font-semibold leading-[1.9] text-[#e84f99] md:mt-12 md:text-[31px]">
        سالن زیبایی سپیدار با افتخار جشنواره پاییزه خود را برگزار می‌کند
      </h1>

      <p className="mx-auto mt-5 max-w-[1100px] text-justify text-[14px] leading-[2.2] text-[#333] md:text-[16px]">
        در این فصل از زیبایی و طراوت، سالن سپیدار با ارائه خدمات حرفه‌ای و تخفیف‌های ویژه، شما را
        به تجربه‌ای تازه از زیبایی دعوت می‌کند. تأثیر یک سالن زیبایی خوب فقط به لحظه‌هایی که در آن
        سپری می‌کنید محدود نمی‌شود، بلکه با شما در همه لحظات زندگی همراه است؛ از اعتماد به نفس
        بیشتر تا حس آرامشی که در رفتار و ارتباطات روزمره‌تان دیده می‌شود.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
        <Link
          href="/رزرو-نوبت/"
          className="inline-flex min-w-[160px] items-center justify-center rounded-[3px] border border-[#d94f8b] bg-[#ef6fa7] px-6 py-2.5 text-[14px] font-medium text-white transition hover:bg-[#e35a96]"
        >
          شرکت در جشنواره
        </Link>
        <a
          href={SITE.phoneHref}
          className="inline-flex min-w-[148px] items-center justify-center rounded-[3px] border border-black bg-black px-6 py-2.5 text-[14px] font-medium text-[#f06aa5] transition hover:bg-[#1d1d1d]"
        >
          ارتباط با مجموعه
        </a>
      </div>

      <div className="mx-auto mt-10 max-w-[1040px] rounded-[16px] border-[1.5px] border-[#1b1b1b] bg-[#fdfbfb] px-5 py-6 text-center text-[16px] font-medium leading-[2.2] text-[#222] md:px-10 md:py-7 md:text-[20px]">
        🎁 در جشنواره پاییزه سپیدار، شما می‌توانید از تخفیف‌های ویژه‌ای که فقط تا پایان مهر ماه
        برقرار است، بهره‌مند شوید و این فرصت بی‌نظیر را برای درخشش بیشتر از دست ندهید. 🎁
      </div>

      <div className="mx-auto mt-10 grid max-w-[1140px] grid-cols-1 gap-4 sm:grid-cols-3 md:gap-5">
        {["/images/key/events-1.webp", "/images/key/events-2.webp", "/images/key/events-3.webp"].map(
          (src, i) => (
            <img
              key={src}
              src={src}
              alt={`جشنواره پاییزه سالن زیبایی سپیدار ${i + 1}`}
              loading="lazy"
              className="aspect-[3/4] w-full rounded-[18px] object-cover"
            />
          ),
        )}
      </div>

      <div className="mx-auto mt-12 w-full max-w-[540px] overflow-hidden rounded-[18px] bg-black shadow-[0_12px_32px_rgba(0,0,0,0.15)]">
        <video
          controls
          playsInline
          preload="metadata"
          poster="/images/key/events-2.webp"
          className="aspect-square w-full bg-black object-cover"
        >
          <source src="/images/key/events-video.mov" type="video/quicktime" />
          مرورگر شما امکان پخش این ویدئو را ندارد.
        </video>
      </div>
    </section>
  );
}
