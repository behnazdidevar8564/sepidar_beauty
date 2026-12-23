import Link from "next/link";
import { FOOTER_QUICK_LINKS, SITE, SOCIALS } from "@/lib/site";
import {
  ClockIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  PinterestIcon,
  WhatsappIcon,
  YoutubeIcon,
} from "@/components/ui/icons";

const socialItems = [
  { label: "Whatsapp", href: SOCIALS.whatsapp, Icon: WhatsappIcon },
  { label: "Instagram", href: SOCIALS.instagram, Icon: InstagramIcon },
  { label: "Youtube", href: SOCIALS.youtube, Icon: YoutubeIcon },
  { label: "Pinterest", href: SOCIALS.pinterest, Icon: PinterestIcon },
];

export function Footer() {
  return (
    <footer className="relative mt-0 bg-white">
      <div className="rounded-tr-[80px] bg-footer text-white md:rounded-tr-[100px]">
        <div className="container-sp pb-8 pt-9 md:pb-10 md:pt-10">
          <div className="grid grid-cols-1 gap-x-4 gap-y-9 md:grid-cols-2 xl:grid-cols-[448px_320px_256px_256px] xl:gap-y-0">
            {/* brand */}
            <div className="order-1 px-2.5 text-center md:text-start xl:order-1">
              <Link href="/" className="inline-block" aria-label="سالن زیبایی سپیدار">
                <img
                  src="/images/key/logo.webp"
                  alt="سالن زیبایی سپیدار"
                  className="mx-auto h-[92px] w-[104px] object-contain brightness-0 invert md:mx-0"
                  width={104}
                  height={92}
                />
              </Link>
              <p className="mx-auto mt-3 max-w-[410px] text-[13px] leading-[2.05] text-[#dedede] md:mx-0 md:text-[13.5px]">
                اینجا فقط یه سالن زیبایی نیست! اینجا با همه‌ی سالن‌های زیبایی فرق داره… اینجا
                جاییه که عشق جریان داره و انرژی موج می‌زنه! ما عاشق کارمون هستیم… ما عاشق زیبایی
                هستیم… ما زیبا و خالصیم مثل رنگ سپید ما سپیداریم
              </p>
              <div className="mt-5 flex items-center justify-center gap-2.5 md:justify-start">
                {socialItems.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-[29px] w-[29px] items-center justify-center rounded-full bg-white text-[#1d1d1d] transition hover:bg-rose hover:text-white"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            {/* contact info */}
            <div className="order-2 px-2.5 xl:order-2 xl:ps-10 xl:pe-2.5 xl:pt-7">
              <h3 className="mb-4 text-center text-[16px] font-bold text-white md:text-start">
                اطلاعات تماس
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-[#e4e4e4]">
                <li>
                  <a
                    href={SITE.landlineHref}
                    className="flex items-center justify-center gap-2.5 transition hover:text-rose md:justify-start"
                    dir="ltr"
                  >
                    <PhoneIcon size={18} className="text-rose" />
                    <span className="tracking-wide">{SITE.landlineDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.landlineHref}
                    className="flex items-start justify-center gap-2.5 leading-[1.9] transition hover:text-rose md:justify-start"
                  >
                    <ClockIcon size={18} className="mt-1 shrink-0 text-rose" />
                    <span>{SITE.hours}</span>
                  </a>
                </li>
                <li className="flex items-start justify-center gap-2.5 leading-[1.9] md:justify-start">
                  <MapPinIcon size={18} className="mt-1 shrink-0 text-rose" />
                  <span>{SITE.address}</span>
                </li>
                <li>
                  <a
                    href={SITE.emailHref}
                    className="flex items-center justify-center gap-2.5 transition hover:text-rose md:justify-start"
                  >
                    <MailIcon size={18} className="text-rose" />
                    <span dir="ltr">{SITE.email}</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* quick links */}
            <div className="order-3 px-2.5 xl:order-3 xl:px-2.5 xl:pt-7">
              <h3 className="mb-4 text-center text-[16px] font-bold text-white md:text-start">
                دسترسی سریع
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-[#e4e4e4]">
                {FOOTER_QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block text-center transition hover:text-rose md:text-start"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* map */}
            <div className="order-4 px-2.5 xl:order-4 xl:pt-0">
              <div className="mx-auto h-[245px] w-full max-w-[260px] overflow-hidden bg-[#f1f1ef] md:mx-0 xl:h-[250px] xl:max-w-none">
                <iframe
                  src={SITE.mapEmbed}
                  title="موقعیت سالن زیبایی سپیدار روی نقشه"
                  loading="lazy"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-[#f3ece9] bg-white">
        <div className="container-sp flex flex-col-reverse items-center justify-between gap-4 py-4 md:flex-row">
          <a
            href={SITE.enamadLink}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0"
            aria-label="نماد اعتماد الکترونیکی"
          >
            <img
              src="/images/key/trust-1.webp"
              alt="نماد اعتماد الکترونیکی"
              className="h-[48px] w-auto object-contain md:h-[52px]"
              width={156}
              height={56}
            />
          </a>
          <p className="text-center text-[12.5px] leading-7 text-[#565656] md:text-[13px]">
            تمام حقوق این وبسایت متعلق به{" "}
            <strong className="font-bold text-[#c29f76]">سالن زیبایی سپیدار</strong> می باشد.
          </p>
          <a
            href={SITE.enamadLink}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0"
            aria-label="کافه بازار"
          >
            <img
              src="/images/key/trust-2.webp"
              alt="کافه بازار"
              className="h-[48px] w-auto object-contain md:h-[52px]"
              width={174}
              height={52}
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
