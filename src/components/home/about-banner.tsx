import Link from "next/link";

export function AboutBanner() {
  return (
    <section className="relative bg-[linear-gradient(180deg,#a18479_0%,#bc9a8d_100%)]">
      {/* seam logo tab */}
      <div className="pointer-events-none absolute -top-[64px] left-1/2 z-20 hidden -translate-x-1/2 items-center justify-center rounded-b-[26px] bg-white px-3 pb-2 pt-1 md:flex">
        <img
          src="/images/key/logo-desktop.webp"
          alt="سالن زیبایی سپیدار"
          className="h-[72px] w-[160px] object-contain"
          width={160}
          height={72}
        />
      </div>

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 md:grid-cols-2">
        {/* image (right half on desktop, bottom on mobile) */}
        <div className="relative order-2 h-[300px] md:order-none md:col-start-1 md:row-start-1 md:h-[527px]">
          <img
            src="/images/key/about-cta.webp"
            alt="میکاپ عروس و هنرمند میکاپ سالن زیبایی سپیدار"
            className="absolute bottom-0 right-0 h-full w-full object-contain object-bottom"
            loading="lazy"
          />
        </div>

        {/* text (left half on desktop, top on mobile) */}
        <div className="order-1 flex items-center justify-center px-5 pb-2 pt-9 text-center md:order-none md:col-start-2 md:row-start-1 md:justify-start md:px-0 md:py-0 md:text-start">
          <div className="flex max-w-[476px] flex-col items-center md:items-start xl:me-[10px]">
            <span className="flex items-center gap-2.5 text-[16px] font-medium leading-[30px] text-[#e9e2df] md:text-[18px]">
              <img src="/images/key/star.svg" alt="" className="h-[13px] w-[15px]" />
              <span>درباره ما</span>
              <img src="/images/key/star.svg" alt="" className="h-[13px] w-[15px]" />
            </span>
            <h2 className="mt-1.5 text-[21px] font-semibold leading-[1.8] text-white md:mt-2 md:text-[28px] md:leading-[48px]">
              بهترین سالن زیبایی پاسداران
            </h2>
            <p className="mt-2 text-justify text-[15px] font-normal leading-[2] text-[#ece5e2] md:mt-[14px] md:text-[18px] md:leading-[34px]">
              اینجا فقط یه سالن زیبایی نیست! اینجا با همه‌ی سالن‌های زیبایی فرق داره… اینجا جاییه
              که عشق جریان داره و انرژی موج می‌زنه! ما عاشق کارمون هستیم… ما عاشق زیبایی هستیم… ما
              زیبا و خالصیم مثل رنگ سپید ما سپیداریم
            </p>
            <Link
              href="/تماس-با-ما/"
              className="mt-6 inline-flex h-[46px] items-center justify-center rounded-xl bg-[#fbfbfb] px-9 text-[15px] font-medium text-rose transition hover:bg-white hover:text-rose-dark md:mt-7 md:min-w-[139px] md:px-[35px] md:text-[16px]"
            >
              تماس با ما
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
