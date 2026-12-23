import Link from "next/link";
import { PageBanner } from "@/components/ui/page-banner";
import { ImageCarousel } from "@/components/ui/image-carousel";
import {
  ABOUT_BENEFITS,
  ABOUT_CAROUSEL,
  ABOUT_PARAGRAPH,
  ABOUT_SERVICES,
  SITE,
} from "@/lib/site";
import {
  CalendarIcon,
  ClockIcon,
  HeartIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/ui/icons";

const contactRows = [
  { icon: PhoneIcon, text: "09002670270" },
  { icon: PhoneIcon, text: "09002670280" },
  { icon: PhoneIcon, text: "۰۲۱-۲۶۷۰۲۷۰۰" },
  { icon: PhoneIcon, text: "021-26702800" },
  { icon: MailIcon, text: "مشاور عروس" },
  { icon: PhoneIcon, text: "09002670290" },
  { icon: ClockIcon, text: "ساعت کاری: 10 تا 19" },
  { icon: MapPinIcon, text: SITE.address },
];

export function AboutPage() {
  return (
    <>
      <PageBanner title="درباره ما" />

      {/* why us */}
      <section className="container-sp py-12 md:py-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="order-1 max-w-[600px]">
            <h2 className="text-[21px] font-semibold leading-[1.8] text-[#222] md:text-[23px]">
              چرا سالن زیبایی سپیدار؟
            </h2>
            <p className="mt-4 text-justify text-[15px] leading-[2.15] text-[#3a3a3a] md:mt-5 md:text-[16px]">
              {ABOUT_PARAGRAPH}
            </p>
            <p className="mt-5 text-[15px] font-bold leading-[2] text-[#2b2b2b] md:text-[16px]">
              ساعت کاری ما: هر روز هفته از 9:30 الی 18:30 (شنبه‌ها تعطیل)
            </p>
            <a
              href="tel:+982126702700"
              className="mt-6 inline-flex h-[48px] items-center gap-2.5 rounded-full bg-rose px-7 text-[14px] font-medium text-white transition hover:bg-rose-dark md:text-[15px]"
            >
              <CalendarIcon size={18} />
              برای گرفتن نوبت اینجا کلیک کنید
            </a>
          </div>

          <div className="order-2 flex justify-center md:justify-end">
            <img
              src="/images/key/about-interior.jpg"
              alt="محوطه سالن زیبایی سپیدار"
              loading="lazy"
              className="h-[420px] w-full max-w-[390px] object-cover md:h-[530px]"
            />
          </div>
        </div>
      </section>

      {/* address & phones */}
      <section className="container-sp pb-10 pt-2 md:pb-14">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="order-1 flex justify-center md:justify-start">
            <img
              src="/images/key/about-manicure.jpg"
              alt="محوطه مانیکور سالن زیبایی سپیدار"
              loading="lazy"
              className="h-[420px] w-full max-w-[420px] object-cover md:h-[520px]"
            />
          </div>
          <div className="order-2 mx-auto max-w-[460px] text-center">
            <h2 className="text-[20px] font-semibold leading-[1.8] text-[#222] md:text-[23px]">
              آدرس و شماره تماس سالن سپیدار
            </h2>
            <ul className="mt-5 space-y-1.5 text-[14px] text-[#444] md:text-[15px]">
              {contactRows.map((row, i) => {
                const Icon = row.icon;
                return (
                  <li key={i} className="flex items-start justify-center gap-2 leading-[2]">
                    <Icon size={16} className="mt-[7px] shrink-0 text-rose" />
                    <span>{row.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* map */}
      <section className="container-sp pb-14">
        <div className="text-center">
          <span className="inline-block rounded-xl border border-rose px-4 py-1.5 text-[15px] font-medium text-rose">
            آدرس سالن زیبایی سپیدار در مسیریاب بلد
          </span>
        </div>
        <div
          className="relative mx-auto mt-7 h-[300px] max-w-[980px] overflow-hidden rounded-[20px] border border-[#f0e2df] bg-[#f1f1ef] bg-cover bg-center shadow-[0_10px_28px_rgba(90,55,50,0.08)] md:h-[360px]"
          style={{ backgroundImage: "url('/images/key/map-preview.jpg')" }}
        >
          <iframe
            src={SITE.mapEmbed}
            title="نقشه موقعیت سالن زیبایی سپیدار"
            loading="lazy"
            className="h-full w-full border-0"
            allowFullScreen
          />
        </div>
      </section>

      {/* services strip */}
      <section className="bg-[#fdf9f8] py-12 md:py-16">
        <div className="container-sp">
          <h2 className="text-center text-[23px] font-semibold text-rose md:text-[26px]">خدمات ما</h2>
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 md:mt-10 md:grid-cols-3">
            {ABOUT_SERVICES.map((item) => (
              <div key={item.title} className="flex flex-col items-center text-center">
                <img
                  src={item.icon}
                  alt={item.title}
                  loading="lazy"
                  className="h-[60px] w-[60px] object-contain"
                />
                <h3 className="mt-2 text-[17px] font-semibold text-[#4a4a4a] md:text-[18px]">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-[310px] text-[13.5px] leading-[2] text-[#7b7472]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* benefits */}
      <section className="container-sp py-14 md:py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="order-1 flex justify-center">
            <img
              src="/images/key/about-benefits.webp"
              alt="مزایای استفاده از سالن زیبایی سپیدار"
              loading="lazy"
              className="h-auto w-full max-w-[430px] object-contain"
            />
          </div>
          <div className="order-2">
            <h2 className="text-[21px] font-semibold leading-[1.8] text-[#222] md:text-[24px]">
              مزایای استفاده از سالن زیبایی سپیدار
            </h2>
            <ul className="mt-5 space-y-2.5">
              {ABOUT_BENEFITS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14.5px] leading-[2] text-[#454545] md:text-[15.5px]">
                  <HeartIcon filled size={15} className="mt-[9px] shrink-0 text-rose" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* gallery carousel */}
      <section className="bg-[#faf7f6] py-12 md:py-14">
        <div className="mx-auto w-full max-w-[1180px] px-5">
          <h2 className="text-center text-[22px] font-medium text-rose md:text-[25px]">
            زیبایی شما حرفه ماست
          </h2>
          <ImageCarousel images={ABOUT_CAROUSEL} alt="نمونه کار سالن زیبایی سپیدار" className="mt-7" />
          <div className="mt-8 text-center">
            <Link href="/نمونه-کارها/" className="btn-sp-outline inline-flex items-center gap-1.5">
              مشاهده همه نمونه کارها
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
