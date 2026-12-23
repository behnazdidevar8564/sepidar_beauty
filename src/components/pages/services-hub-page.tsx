import Link from "next/link";
import { ABOUT_PARAGRAPH, SERVICE_HUB_CARDS } from "@/lib/site";

function Flourish() {
  return (
    <svg
      width="140"
      height="28"
      viewBox="0 0 140 28"
      fill="none"
      stroke="#b88f8a"
      strokeWidth="1.2"
      strokeLinecap="round"
      aria-hidden
      className="mx-auto mb-1"
    >
      <path d="M8 18c12-1 20-4 28-11 2 6 7 9 13 9 5 0 8-2 9-5 3 5 8 7 12 3 2-2 2-5-1-6-3-1-5 2-3 4" />
      <path d="M132 18c-12-1-20-4-28-11-2 6-7 9-13 9-5 0-8-2-9-5-3 5-8 7-12 3-2-2-2-5 1-6 3-1 5 2 3 4" />
      <path d="M70 8c2 4 2 9 0 14M62 13c2 1 5 1 8 0M78 13c-2 1-5 1-8 0" />
      <circle cx="70" cy="7" r="1.5" fill="#b88f8a" stroke="none" />
    </svg>
  );
}

export function ServicesHubPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-white pb-8 pt-9 md:pt-11">
        <img
          src="/images/key/bg-shape.webp"
          alt=""
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 w-[230px] opacity-80 md:w-[290px]"
        />
        <div className="container-sp relative">
          <h1 className="text-center text-[23px] font-bold leading-[1.7] text-[#2c2c2c] md:text-[26px]">
            <Flourish />
            <span className="block">خـدمـات سـالن سـپیدار</span>
          </h1>

          <div className="mx-auto mt-8 flex max-w-[1240px] flex-wrap justify-center gap-x-4 gap-y-4 md:gap-x-[26px] md:gap-y-[22px]">
            {SERVICE_HUB_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group flex h-[104px] w-[calc(50%-8px)] flex-col items-center justify-center rounded-[20px] border border-[#f0e6e3] bg-white px-2 shadow-[0_8px_22px_rgba(175,105,97,0.16)] transition duration-200 hover:-translate-y-1 hover:border-[#e5c7c2] hover:shadow-[0_12px_28px_rgba(175,105,97,0.24)] sm:w-[172px] md:w-[180px] xl:w-[calc((100%-130px)/6)]"
              >
                <img
                  src={card.icon}
                  alt={card.title}
                  loading="lazy"
                  className="h-[54px] w-[54px] object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <span className="mt-1 text-[14px] font-medium text-rose md:text-[15.5px]">
                  {card.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-sp pb-14 pt-5 md:pb-20 md:pt-7">
        <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1fr)_430px]">
          <div
            className="order-2 flex flex-col justify-end border border-[#f0e6e3] bg-white px-6 pb-7 pt-[150px] md:px-8 md:pt-[170px]"
            style={{
              backgroundImage: "url('/images/key/gh-bg.webp')",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "top center",
              backgroundSize: "92% auto",
            }}
          >
            <p className="text-justify text-[14.5px] leading-[2.15] text-[#555] md:text-[15px]">
              {ABOUT_PARAGRAPH}
            </p>
          </div>

          <div className="order-1 min-h-[280px] md:min-h-[420px]">
            <img
              src="/images/key/gh-salon.webp"
              alt="محوطه سالن زیبایی سپیدار"
              loading="lazy"
              className="h-full w-full object-cover"
              style={{ filter: "grayscale(1)" }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
