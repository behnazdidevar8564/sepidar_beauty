"use client";

import { useState } from "react";
import Link from "next/link";
import { HOME_COURSES, type HomeCourse } from "@/lib/site";
import { ChevronLeft } from "@/components/ui/icons";

function CourseCard({ course }: { course: HomeCourse }) {
  return (
    <article className="flex min-h-[445px] flex-col overflow-hidden rounded-[22px] border border-[#e1c1c1cc] bg-[#fffefe]">
      <Link
        href={course.href}
        aria-label={course.title}
        className="block h-[236px] shrink-0 overflow-hidden rounded-[23px] bg-white"
      >
        <img
          src={course.image}
          alt={course.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
      </Link>
      <h3 className="mx-3 mt-6 text-center text-[18px] font-semibold leading-[30px] text-[#545454] md:mt-[27px]">
        {course.title}
      </h3>
      <p className="mx-6 mt-3 text-center text-[14.5px] font-medium leading-[1.9] text-[#5f5f5f] md:mx-7 md:mt-5 md:text-[16px] md:leading-[30px]">
        {course.desc}
      </p>
      <Link
        href={course.href}
        className="relative mt-auto flex h-[34px] items-center justify-center text-center text-[15px] font-medium text-rose transition hover:text-rose-dark md:text-[16px]"
      >
        <img
          src="/images/key/button-bg.svg"
          alt=""
          aria-hidden
          className="absolute left-0 top-0 h-[40.5px] w-full max-w-none"
        />
        <span className="relative z-10">مشاهده دوره</span>
      </Link>
    </article>
  );
}

export function AcademyCourses() {
  const [active, setActive] = useState(1);

  return (
    <>
      {/* desktop grid */}
      <div className="mt-8 hidden gap-[22px] md:grid md:grid-cols-3 xl:mt-[42px]">
        {HOME_COURSES.map((course) => (
          <CourseCard key={course.href} course={course} />
        ))}
      </div>

      {/* mobile carousel (one card at a time) */}
      <div className="mt-7 md:hidden">
        <CourseCard key={HOME_COURSES[active].href} course={HOME_COURSES[active]} />
        <div className="mt-5 flex items-center justify-center gap-2">
          {HOME_COURSES.map((course, i) => (
            <button
              key={course.href}
              type="button"
              aria-label={`نمایش ${course.title}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => setActive(i)}
              className={`h-[7px] rounded-full transition-all duration-300 ${
                i === active ? "w-[22px] bg-rose" : "w-[7px] bg-[#e6d2cf]"
              }`}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export function Academy() {
  return (
    <section className="relative overflow-hidden bg-[#fcf6f3] py-[64px] md:py-[74px]">
      <img
        src="/images/key/academy-shape.webp"
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 hidden w-[320px] select-none md:block xl:w-[448px]"
      />
      <div className="relative mx-auto w-full max-w-[1097px] px-5 xl:px-0">
        <h2 className="text-center text-[28px] font-bold leading-[1.6] text-[#113035] md:text-[32px]">
          آکادمی سـپیدار
        </h2>
        <p className="mt-2 text-center text-[15px] font-normal leading-[1.9] text-[#6f6764] md:mt-3 md:text-[18px]">
          از آموزش تخصصی و کاربردی تا ورود شما به بازار کار
        </p>

        <AcademyCourses />

        <div className="mt-7 flex justify-center md:mt-9">
          <Link href="/category/آموزش/" className="btn-sp-outline inline-flex items-center gap-1.5">
            <span>مشاهده همه دوره ها</span>
            <ChevronLeft size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
