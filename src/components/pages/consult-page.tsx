import { PageBanner } from "@/components/ui/page-banner";
import { SITE, SOCIALS } from "@/lib/site";
import { PhoneIcon, TelegramIcon, WhatsappIcon } from "@/components/ui/icons";

export function ConsultPage() {
  return (
    <>
      <PageBanner title="دریافت مشاوره رایگان" variant="petals" />

      <section className="container-sp py-10 md:py-14">
        <div className="mx-auto max-w-[800px] rounded-[22px] border-2 border-dashed border-[#3b3635] bg-[#fdf7f6] px-5 py-9 text-center md:px-10 md:py-11">
          <h2 className="text-[17px] font-semibold leading-[2.1] text-rose md:text-[20px]">
            سالن زیبایی سپیداربیوتی آماده ارائه ی خدمات متنوع به شما مشتریان محترم می باشد.
          </h2>
          <p className="mt-2 text-[16px] font-medium leading-[2.1] text-rose md:text-[18px]">
            جهت دریافت مشاوره رایگان می توان از راه های ارتباطی زیر اقدام نمایید:
          </p>
          <div className="mt-4 flex items-center justify-center gap-3">
            <a
              href="https://t.me/sepidarbeauty"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="مشاوره در تلگرام"
              className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#3aa6dc] text-white shadow-sm transition hover:-translate-y-0.5 hover:brightness-95"
            >
              <TelegramIcon size={20} />
            </a>
            <a
              href={SITE.phoneHref}
              aria-label="مشاوره تلفنی"
              className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#6d6d6d] text-white shadow-sm transition hover:-translate-y-0.5 hover:brightness-95"
            >
              <PhoneIcon size={19} />
            </a>
            <a
              href={SOCIALS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="مشاوره در واتساپ"
              className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#48d166] text-white shadow-sm transition hover:-translate-y-0.5 hover:brightness-95"
            >
              <WhatsappIcon size={21} />
            </a>
          </div>
          <p className="mt-5 text-[13px] leading-7 text-[#7a6a67]">
            شماره تماس مستقیم مشاوره:{" "}
            <a href={SITE.phoneHref} className="font-bold text-rose" dir="ltr">
              {SITE.phoneDisplay}
            </a>
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-[980px] grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              title: "مشاوره تلفنی",
              desc: "کارشناسان ما همه‌روزه از ساعت ۱۰ تا ۱۹ پاسخگوی سوالات شما هستند.",
            },
            {
              title: "مشاوره واتساپ",
              desc: "تصاویر یا توضیحات خود را ارسال کنید تا مناسب‌ترین خدمات به شما پیشنهاد شود.",
            },
            {
              title: "مشاوره حضوری",
              desc: "با مراجعه به سالن در پاسداران، از نزدیک مشاوره تخصصی دریافت کنید.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-[#f0e2df] bg-[#fdfaf9] p-5 text-center">
              <h3 className="text-[16px] font-bold text-rose">{item.title}</h3>
              <p className="mt-2 text-[13px] leading-[2] text-[#6a5d5a]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
