import Link from "next/link";
import { CalendarIcon, ChevronLeft } from "@/components/ui/icons";

export function Hero() {
  return (
    <section className="relative flex min-h-[292px] items-center overflow-hidden bg-[#f6e5e1] bg-cover bg-[position:24%_center] md:min-h-[420px] md:bg-[position:0%_center] xl:min-h-[567px] xl:bg-[position:0%_0%]">
      <div
        className="absolute inset-0 bg-cover bg-[position:24%_center] md:bg-[position:0%_center] xl:bg-[position:0%_0%]"
        style={{ backgroundImage: "url('/images/key/hero-bg.webp')" }}
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[#f7e6e2]/80 md:hidden"
        aria-hidden
      />
      <div className="container-sp relative z-10 flex justify-center py-7 md:justify-start md:py-10 xl:py-0">
        <div className="animate-fade-up flex w-full max-w-[490px] flex-col items-center text-center md:items-start md:text-start xl:mt-[24px]">
          <h1 className="text-[22px] font-bold leading-[1.7] text-rose md:text-[28px] xl:text-[36px] xl:leading-[1.2]">
            زیبایی هنر ماست
          </h1>
          <p className="mt-1 text-[16px] font-bold leading-[1.7] text-[#111] md:mt-2 md:text-[21px] xl:text-[24px] xl:leading-[36px]">
            سپیدار، انتخاب بانوان خاص پاسداران
          </p>
          <p className="mt-1 max-w-[360px] text-[13px] font-normal leading-[1.9] text-[#212121] md:max-w-none md:text-[15px] xl:mt-[12px] xl:text-[18px] xl:leading-[1.4]">
            خدمات تخصصی زیبایی با کیفیت و استاندارد روز دنیا
          </p>

          <div className="mt-4 flex items-center justify-center gap-2.5 md:mt-6 md:gap-4 xl:mt-[22px] xl:gap-5">
            <Link
              href="/رزرو-نوبت/"
              className="inline-flex h-[42px] items-center justify-center gap-2 rounded-[10px] bg-rose px-[18px] text-[13.5px] text-white transition hover:bg-rose-dark md:h-[50px] md:px-7 md:text-[15px] xl:h-[53px] xl:w-[165px] xl:px-0 xl:text-[16px]"
            >
              <CalendarIcon size={18} />
              <span>رزرو نوبت</span>
            </Link>
            <Link
              href="/نمونه-کارها/"
              className="inline-flex h-[42px] items-center justify-center gap-1 rounded-[10px] border border-[#ead6d3] bg-[#fbfbfb] px-4 text-[13.5px] text-rose transition hover:border-rose hover:bg-white md:h-[50px] md:px-6 md:text-[15px] xl:h-[52px] xl:w-[190px] xl:px-0 xl:text-[16px]"
            >
              <span>مشاهده نمونه کارها</span>
              <ChevronLeft size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
