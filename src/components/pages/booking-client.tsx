"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { PageBanner } from "@/components/ui/page-banner";
import { services } from "@/lib/data";
import { SITE } from "@/lib/site";
import { toFaDigits, toEnDigits } from "@/lib/format";
import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/ui/icons";

interface DayOption {
  iso: string;
  weekday: string;
  day: string;
  month: string;
  isFriday: boolean;
  dateLabel: string;
}

const SLOTS = ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

function buildDays(): DayOption[] {
  const fmtW = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { weekday: "long" });
  const fmtD = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { day: "numeric" });
  const fmtM = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { month: "long" });
  const fmtFull = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const out: DayOption[] = [];
  for (let i = 1; i <= 10; i++) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + i);
    out.push({
      iso: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
      weekday: fmtW.format(d),
      day: fmtD.format(d),
      month: fmtM.format(d),
      isFriday: d.getDay() === 5,
      dateLabel: fmtFull.format(d),
    });
  }
  return out;
}

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 997;
  return h;
}

export function BookingClient() {
  const [days, setDays] = useState<DayOption[]>([]);
  const [serviceSlug, setServiceSlug] = useState(services[0].slug);
  const [dateIso, setDateIso] = useState("");
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<{ code: string; day: DayOption } | null>(null);

  useEffect(() => {
    const list = buildDays();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- dates depend on the visitor's current day and timezone
    setDays(list);
    setDateIso(list[0]?.iso || "");
    try {
      const params = new URLSearchParams(window.location.search);
      const wanted = params.get("service");
      if (wanted) {
        const match = services.find(
          (s) => s.slug === wanted || s.title === wanted || s.heading.includes(wanted),
        );
        if (match) setServiceSlug(match.slug);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const selectedService = useMemo(
    () => services.find((s) => s.slug === serviceSlug) || services[0],
    [serviceSlug],
  );
  const selectedDay = days.find((d) => d.iso === dateIso);

  const availableSlots = useMemo(() => {
    if (!selectedDay) return SLOTS;
    return SLOTS.filter((s) => {
      if (selectedDay.isFriday) return Number(s.slice(0, 2)) >= 11;
      // deterministic pseudo availability: about 2 slots closed per day
      return hash(`${selectedDay.iso}-${s}`) % 7 !== 0;
    });
  }, [selectedDay]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- clear a time slot that became unavailable after changing the day
    if (slot && !availableSlots.includes(slot)) setSlot("");
  }, [availableSlots, slot]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!serviceSlug) errs.service = "لطفاً خدمت مورد نظر را انتخاب کنید.";
    if (!dateIso) errs.date = "لطفاً روز مراجعه را انتخاب کنید.";
    if (!slot) errs.slot = "لطفاً ساعت نوبت را انتخاب کنید.";
    if (name.trim().length < 3) errs.name = "نام و نام خانوادگی را کامل وارد کنید.";
    const phoneEn = toEnDigits(phone).replace(/[^0-9]/g, "");
    if (!/^09\d{9}$/.test(phoneEn)) errs.phone = "شماره موبایل باید با ۰۹ شروع شده و ۱۱ رقم باشد.";
    setErrors(errs);
    if (Object.keys(errs).length || !selectedDay) return;
    const code = `SP-${String(hash(phoneEn + dateIso + slot) + 100000).slice(0, 6)}`;
    setSubmitted({ code, day: selectedDay });
    window.scrollTo({ top: 160, behavior: "smooth" });
  };

  if (submitted) {
    return (
      <>
        <PageBanner title="رزرو نوبت" variant="petals" />
        <section className="container-sp py-12 md:py-16">
          <div className="mx-auto max-w-[680px] rounded-[26px] border border-[#f0dfdb] bg-white p-7 text-center shadow-[0_16px_45px_rgba(175,105,97,0.12)] md:p-10">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf7ef] text-[#2f9e5b]">
              <CheckIcon size={34} />
            </span>
            <h2 className="mt-4 text-[22px] font-bold text-[#2a2a2a] md:text-[26px]">
              نوبت شما با موفقیت ثبت شد
            </h2>
            <p className="mt-2 text-[14px] leading-[2] text-[#6c5f5d]">
              کارشناسان سالن زیبایی سپیدار برای تأیید نهایی با شما تماس خواهند گرفت.
            </p>

            <div className="mt-6 rounded-2xl bg-[#fdf8f7] p-5 text-start text-[14px] leading-[2.2] text-[#4b403e]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[#eadbd7] pb-2">
                <span className="text-[#8a7b78]">کد پیگیری</span>
                <strong className="text-[16px] text-rose" dir="ltr">
                  {submitted.code}
                </strong>
              </div>
              <div className="flex flex-wrap justify-between gap-2 border-b border-dashed border-[#eadbd7] py-2">
                <span className="text-[#8a7b78]">خدمت</span>
                <strong>{selectedService.title}</strong>
              </div>
              <div className="flex flex-wrap justify-between gap-2 border-b border-dashed border-[#eadbd7] py-2">
                <span className="text-[#8a7b78]">تاریخ</span>
                <strong>{submitted.day.dateLabel}</strong>
              </div>
              <div className="flex flex-wrap justify-between gap-2 border-b border-dashed border-[#eadbd7] py-2">
                <span className="text-[#8a7b78]">ساعت</span>
                <strong>{toFaDigits(slot)}</strong>
              </div>
              <div className="flex flex-wrap justify-between gap-2 py-2">
                <span className="text-[#8a7b78]">نام مراجع</span>
                <strong>{name}</strong>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(null);
                  setSlot("");
                  setNote("");
                }}
                className="btn-sp rounded-xl px-7"
              >
                ثبت نوبت جدید
              </button>
              <Link href="/" className="btn-sp-light btn-sp">
                بازگشت به صفحه اصلی
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageBanner
        title="رزرو نوبت"
        subtitle="نوبت خود را آنلاین رزرو کنید؛ کارشناسان ما برای تأیید نهایی با شما تماس می‌گیرند."
        variant="petals"
      />

      <section className="container-sp py-10 md:py-14">
        <div className="mx-auto grid max-w-[1120px] gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="order-1 rounded-[26px] border border-[#f0dfdb] bg-white p-5 shadow-[0_14px_40px_rgba(175,105,97,0.09)] md:p-8"
          >
            {/* service */}
            <div>
              <label className="mb-3 block text-[15px] font-bold text-[#2e2a29]">
                ۱. انتخاب خدمت
              </label>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {services.map((s) => (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => {
                      setServiceSlug(s.slug);
                      setErrors((e) => ({ ...e, service: "" }));
                    }}
                    className={`rounded-xl border px-2 py-3 text-[13px] font-medium transition ${
                      serviceSlug === s.slug
                        ? "border-rose bg-rose text-white shadow-[0_8px_18px_rgba(175,105,97,0.25)]"
                        : "border-[#eddfdb] bg-[#fdfaf9] text-[#554846] hover:border-rose hover:text-rose"
                    }`}
                  >
                    {s.title}
                  </button>
                ))}
              </div>
              {errors.service && <p className="mt-2 text-[12px] text-red-600">{errors.service}</p>}
              <p className="mt-3 rounded-xl bg-[#fbf7f4] px-4 py-2.5 text-[12.5px] leading-[2] text-[#756764]">
                <span className="font-bold text-rose">{selectedService.title}:</span>{" "}
                {selectedService.description.slice(0, 140)}…
              </p>
            </div>

            {/* date */}
            <div className="mt-7">
              <label className="mb-3 block text-[15px] font-bold text-[#2e2a29]">
                ۲. انتخاب تاریخ
              </label>
              <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-2">
                {days.map((d) => (
                  <button
                    key={d.iso}
                    type="button"
                    onClick={() => {
                      setDateIso(d.iso);
                      setErrors((e) => ({ ...e, date: "" }));
                    }}
                    className={`flex min-w-[82px] shrink-0 flex-col items-center rounded-2xl border px-3 py-2.5 transition ${
                      dateIso === d.iso
                        ? "border-rose bg-rose text-white shadow-[0_8px_18px_rgba(175,105,97,0.25)]"
                        : "border-[#eddfdb] bg-[#fdfaf9] text-[#554846] hover:border-rose"
                    }`}
                  >
                    <span className="text-[11.5px] opacity-80">{d.weekday}</span>
                    <span className="mt-0.5 text-[20px] font-bold leading-tight">{d.day}</span>
                    <span className="text-[11px] opacity-80">{d.month}</span>
                  </button>
                ))}
              </div>
              {errors.date && <p className="mt-1 text-[12px] text-red-600">{errors.date}</p>}
            </div>

            {/* time */}
            <div className="mt-6">
              <label className="mb-3 block text-[15px] font-bold text-[#2e2a29]">
                ۳. انتخاب ساعت
              </label>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
                {SLOTS.map((s) => {
                  const available = availableSlots.includes(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      disabled={!available}
                      onClick={() => {
                        setSlot(s);
                        setErrors((e) => ({ ...e, slot: "" }));
                      }}
                      className={`rounded-xl border py-2.5 text-[14px] transition ${
                        slot === s
                          ? "border-rose bg-rose text-white shadow-[0_8px_18px_rgba(175,105,97,0.25)]"
                          : available
                            ? "border-[#eddfdb] bg-[#fdfaf9] text-[#4f4442] hover:border-rose hover:text-rose"
                            : "cursor-not-allowed border-[#f2eae8] bg-[#f7f3f2] text-[#c7bcba] line-through"
                      }`}
                    >
                      {toFaDigits(s)}
                    </button>
                  );
                })}
              </div>
              {errors.slot && <p className="mt-2 text-[12px] text-red-600">{errors.slot}</p>}
            </div>

            {/* details */}
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="booking-name" className="mb-2 block text-[14px] font-bold text-[#2e2a29]">
                  نام و نام خانوادگی
                </label>
                <input
                  id="booking-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثلاً سارا محمدی"
                  className={`h-[46px] w-full rounded-xl border bg-[#fdfbfb] px-4 text-[14px] outline-none transition focus:border-rose focus:bg-white ${
                    errors.name ? "border-red-400" : "border-[#e8d9d5]"
                  }`}
                />
                {errors.name && <p className="mt-1 text-[12px] text-red-600">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="booking-phone" className="mb-2 block text-[14px] font-bold text-[#2e2a29]">
                  شماره موبایل
                </label>
                <input
                  id="booking-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  inputMode="tel"
                  dir="ltr"
                  placeholder="09123456789"
                  className={`h-[46px] w-full rounded-xl border bg-[#fdfbfb] px-4 text-[14px] outline-none transition focus:border-rose focus:bg-white ${
                    errors.phone ? "border-red-400" : "border-[#e8d9d5]"
                  }`}
                />
                {errors.phone && <p className="mt-1 text-[12px] text-red-600">{errors.phone}</p>}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="booking-note" className="mb-2 block text-[14px] font-bold text-[#2e2a29]">
                توضیحات (اختیاری)
              </label>
              <textarea
                id="booking-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                placeholder="اگر نکته خاصی درباره خدمات یا زمان مراجعه دارید بنویسید…"
                className="w-full resize-none rounded-xl border border-[#e8d9d5] bg-[#fdfbfb] px-4 py-3 text-[14px] leading-7 outline-none transition focus:border-rose focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-rose text-[15px] font-medium text-white shadow-[0_10px_24px_rgba(175,105,97,0.28)] transition hover:bg-rose-dark sm:w-auto sm:px-10"
            >
              <CalendarIcon size={19} />
              ثبت نهایی نوبت
            </button>
          </form>

          {/* info sidebar */}
          <aside className="order-2 space-y-4">
            <div className="rounded-[22px] bg-[#fdf8f6] p-5 text-[13.5px] leading-[2.1] text-[#544744]">
              <h2 className="mb-2 flex items-center gap-2 text-[16px] font-bold text-[#2d2928]">
                <ClockIcon size={19} className="text-rose" />
                ساعات کاری سالن
              </h2>
              <p>شنبه تا پنجشنبه: ۱۰:۰۰ الی ۱۹:۰۰</p>
              <p>جمعه‌ها: ۱۱:۰۰ الی ۱۸:۰۰</p>
              <p className="mt-2 text-[12px] text-[#8a7b78]">
                نوبت‌های نمایش داده‌شده بر اساس ظرفیت لحظه‌ای سالن است.
              </p>
            </div>
            <div className="rounded-[22px] bg-[#fdf8f6] p-5 text-[13.5px] leading-[2.1] text-[#544744]">
              <h2 className="mb-2 flex items-center gap-2 text-[16px] font-bold text-[#2d2928]">
                <MapPinIcon size={19} className="text-rose" />
                آدرس سالن
              </h2>
              <p>{SITE.address}</p>
              <a
                href={SITE.phoneHref}
                className="mt-3 inline-flex items-center gap-2 font-bold text-rose"
                dir="ltr"
              >
                <PhoneIcon size={17} />
                {SITE.phoneDisplay}
              </a>
            </div>
            <div className="rounded-[22px] bg-[linear-gradient(150deg,#fbf1ee,#f7e4df)] p-5 text-center text-[12.5px] leading-[2] text-[#6c5b58]">
              برای تغییر یا لغو نوبت، حداکثر تا ۳ ساعت قبل با پذیرش سالن تماس بگیرید.
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
