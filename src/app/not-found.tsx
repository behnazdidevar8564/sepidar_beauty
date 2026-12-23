import Link from "next/link";
import { ChevronLeft } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <section className="container-sp flex min-h-[55vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-script text-[76px] leading-none text-rose md:text-[110px]" dir="ltr">
        404
      </p>
      <h1 className="mt-4 text-[24px] font-bold text-[#2c2827] md:text-[30px]">
        صفحه مورد نظر پیدا نشد
      </h1>
      <p className="mt-3 max-w-[520px] text-[14px] leading-[2.1] text-[#6f615e]">
        ممکن است نشانی صفحه تغییر کرده یا حذف شده باشد. می‌توانید از طریق دکمه زیر به صفحه اصلی
        سالن زیبایی سپیدار بازگردید.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-sp rounded-xl px-7">
          بازگشت به صفحه اصلی
        </Link>
        <Link href="/نمونه-کارها/" className="btn-sp-outline inline-flex items-center gap-1.5">
          مشاهده نمونه کارها
          <ChevronLeft size={15} />
        </Link>
      </div>
    </section>
  );
}
