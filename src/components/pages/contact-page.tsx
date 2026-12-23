import { PageBanner } from "@/components/ui/page-banner";
import { SITE, SOCIALS } from "@/lib/site";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  TelegramIcon,
  WhatsappIcon,
  InstagramIcon,
} from "@/components/ui/icons";

export function ContactPage() {
  return (
    <>
      <PageBanner title="تماس با ما" />

      <section className="mx-auto w-full max-w-[1140px] px-4 py-10 md:px-5 md:py-12 lg:px-0">
        <div className="grid gap-8 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-5">
          {/* left column */}
          <div className="order-2 lg:order-2">
            <h2 className="text-center text-[18px] font-semibold leading-[1.9] text-[#222] md:text-[19px]">
              ما را در شبکه های اجتماعی دنبال کنید:
            </h2>
            <div className="mt-3 flex items-center justify-center gap-3">
              <a
                href={SOCIALS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="واتساپ سپیدار"
                className="flex h-[46px] w-[46px] items-center justify-center rounded-[4px] bg-rose-mid text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-rose-dark"
              >
                <WhatsappIcon size={22} />
              </a>
              <a
                href={SOCIALS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="اینستاگرام سپیدار"
                className="flex h-[46px] w-[46px] items-center justify-center rounded-[4px] bg-rose-mid text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-rose-dark"
              >
                <InstagramIcon size={22} />
              </a>
              <a
                href="https://t.me/sepidarbeauty"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تلگرام سپیدار"
                className="flex h-[46px] w-[46px] items-center justify-center rounded-[4px] bg-rose-mid text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-rose-dark"
              >
                <TelegramIcon size={22} />
              </a>
            </div>

            <h2 className="mt-5 text-center text-[18px] font-semibold leading-[1.9] text-[#222] md:text-[19px]">
              راه های ارتباطی:
            </h2>
            <div className="mt-3 flex items-center justify-center gap-4">
              {["app-1.webp", "app-2.webp", "app-3.webp"].map((img, i) => (
                <a
                  key={img}
                  href={i === 2 ? SOCIALS.whatsapp : SITE.phoneHref}
                  target={i === 2 ? "_blank" : undefined}
                  rel={i === 2 ? "noopener noreferrer" : undefined}
                  aria-label={["پیام‌رسان ایتا", "پیام‌رسان روبیکا", "پیام‌رسان گپ"][i]}
                  className="block h-[68px] w-[68px] overflow-hidden rounded-[16px] shadow-sm transition hover:-translate-y-0.5"
                >
                  <img src={`/images/key/${img}`} alt="" className="h-full w-full object-contain" />
                </a>
              ))}
            </div>

            <div
              className="relative mt-7 h-[330px] w-full overflow-hidden rounded-[8px] bg-[#f1f1ef] bg-cover bg-center md:h-[360px]"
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
          </div>

          {/* right column cards */}
          <div className="order-1 space-y-5 lg:order-1">
            <div className="flex items-center justify-center gap-5 bg-[#fdf9f8] px-5 py-7">
              <MapPinIcon size={58} strokeWidth={1.2} className="shrink-0 text-[#222]" />
              <p className="max-w-[185px] text-[15px] font-medium leading-[2.1] text-[#333]">
                آدرس: اتوبان همت ابتدای خیابان پاسداران کوچه شهید اکرمی پلاک ۲
              </p>
            </div>

            <div className="flex items-center justify-center gap-5 bg-[#fdf9f8] px-5 py-8">
              <MailIcon size={58} strokeWidth={1.2} className="shrink-0 text-[#222]" />
              <div className="text-center text-[14.5px] font-medium leading-[2.2] text-[#333]" dir="ltr">
                <p>09002670270</p>
                <p>09002670280</p>
                <p>09002670290</p>
                <p>02126702700</p>
                <p dir="rtl">
                  ایمیل: <span dir="ltr">sepidar@gmail.com</span>
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-5 bg-[#fdf9f8] px-5 py-8">
              <ClockIcon size={60} strokeWidth={1.2} className="shrink-0 text-[#222]" />
              <div className="text-center text-[14.5px] font-medium leading-[2.15] text-[#333]">
                <p className="font-bold">ساعات کاری:</p>
                <p>یکشنبه تا پنجشنبه 10:00 الی 19:00</p>
                <p>جمعه 11:00 الی 18:00</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl bg-[#fdf9f8] px-4 py-5 text-center text-[13px] text-[#5b4b48]">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#ead6d2] bg-white px-4 py-2 font-medium text-rose transition hover:bg-rose hover:text-white"
              >
                <WhatsappIcon size={15} />
                تماس تلفنی
              </a>
              <a
                href={SOCIALS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#ead6d2] bg-white px-4 py-2 font-medium text-rose transition hover:bg-rose hover:text-white"
              >
                <WhatsappIcon size={15} />
                گفتگو در واتساپ
              </a>
              <a
                href={SOCIALS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#ead6d2] bg-white px-4 py-2 font-medium text-rose transition hover:bg-rose hover:text-white"
              >
                <InstagramIcon size={15} />
                اینستاگرام
              </a>
              <a
                href="https://t.me/sepidarbeauty"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#ead6d2] bg-white px-4 py-2 font-medium text-rose transition hover:bg-rose hover:text-white"
              >
                <TelegramIcon size={15} />
                تلگرام
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
