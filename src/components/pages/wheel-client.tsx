"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { toEnDigits, toFaDigits } from "@/lib/format";
import { CheckIcon, CopyIcon, SparkleIcon } from "@/components/ui/icons";

interface Prize {
  label: string;
  short: string;
  lines: string[];
  color: string;
  text: string;
  weight: number;
}

const PRIZES: Prize[] = [
  { label: "پوچ", short: "پوچ", lines: ["پوچ"], color: "#4b2a78", text: "#ffffff", weight: 16 },
  { label: "۵٪ تخفیف (تمام لاین‌ها)", short: "۵٪ تخفیف (تمام لاین‌ها)", lines: ["۵٪ تخفیف", "(تمام لاین‌ها)"], color: "#e9b84b", text: "#3a2470", weight: 12 },
  { label: "۱۰٪ تخفیف (تمام لاین‌ها)", short: "۱۰٪ تخفیف (تمام لاین‌ها)", lines: ["۱۰٪ تخفیف", "(تمام لاین‌ها)"], color: "#8d5ba8", text: "#ffffff", weight: 12 },
  { label: "۲۰٪ تخفیف (تمام لاین‌ها)", short: "۲۰٪ تخفیف (تمام لاین‌ها)", lines: ["۲۰٪ تخفیف", "(تمام لاین‌ها)"], color: "#5a2f82", text: "#ffffff", weight: 10 },
  { label: "۴۵٪ تخفیف (تمام لاین‌ها)", short: "۴۵٪ تخفیف (تمام لاین‌ها)", lines: ["۴۵٪ تخفیف", "(تمام لاین‌ها)"], color: "#e9b84b", text: "#3a2470", weight: 8 },
  { label: "۴۵٪ تخفیف (لیفت ابرو)", short: "۴۵٪ تخفیف (لیفت ابرو)", lines: ["۴۵٪ تخفیف", "(لیفت ابرو)"], color: "#7a4a9a", text: "#ffffff", weight: 6 },
  { label: "۴۵٪ تخفیف (پدیکور)", short: "۴۵٪ تخفیف (پدیکور)", lines: ["۴۵٪ تخفیف", "(پدیکور)"], color: "#a84d8c", text: "#ffffff", weight: 6 },
  { label: "۴۵٪ تخفیف (فیشیال صورت)", short: "۴۵٪ تخفیف (فیشیال صورت)", lines: ["۴۵٪ تخفیف", "(فیشیال صورت)"], color: "#6d4b9e", text: "#ffffff", weight: 6 },
  { label: "اوزون تراپی مو (رایگان)", short: "اوزون تراپی مو (رایگان)", lines: ["اوزون تراپی مو", "(رایگان)"], color: "#e9b84b", text: "#3a2470", weight: 5 },
  { label: "اصلاح صورت (رایگان)", short: "اصلاح صورت (رایگان)", lines: ["اصلاح صورت", "(رایگان)"], color: "#8d5ba8", text: "#ffffff", weight: 5 },
  { label: "اشتراک VIP سپیدار", short: "اشتراک VIP سپیدار", lines: ["اشتراک VIP", "سپیدار"], color: "#b24d8c", text: "#ffffff", weight: 4 },
  { label: "یک میلیون تومان", short: "یک میلیون تومان", lines: ["یک میلیون", "تومان"], color: "#6b3f8f", text: "#ffffff", weight: 3 },
];

const CENTER = 230;
const RADIUS = 216;

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function wedgePath(i: number) {
  const start = -90 + i * 30;
  const end = start + 30;
  const p1 = polar(CENTER, CENTER, RADIUS, start);
  const p2 = polar(CENTER, CENTER, RADIUS, end);
  return `M ${CENTER} ${CENTER} L ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${RADIUS} ${RADIUS} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)} Z`;
}

function pickPrize(): number {
  const total = PRIZES.reduce((s, p) => s + p.weight, 0);
  let roll = Math.random() * total;
  for (let i = 0; i < PRIZES.length; i++) {
    roll -= PRIZES[i].weight;
    if (roll <= 0) return i;
  }
  return 0;
}

type Step = "phone" | "otp" | "ready" | "spinning" | "result";

interface StoredEntry {
  prize: string;
  code: string;
}

export function WheelClient() {
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [duration, setDuration] = useState(5.2);
  const [result, setResult] = useState<{ prize: Prize; code: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  const [storedCount, setStoredCount] = useState(0);
  const spinTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => setCountdown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  useEffect(() => {
    return () => {
      if (spinTimer.current) clearTimeout(spinTimer.current);
    };
  }, []);

  const cleanPhone = toEnDigits(phone).replace(/[^0-9]/g, "");
  const isBusy = step === "spinning";

  const storageKey = (p: string) => `sepidar-wheel-${p}`;

  const handleSendCode = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    if (!/^09\d{9}$/.test(cleanPhone)) {
      setError("لطفاً یک شماره موبایل معتبر ۱۱ رقمی وارد کنید (مثلاً ۰۹۱۲۳۴۵۶۷۸۹).");
      return;
    }
    try {
      if (localStorage.getItem(storageKey(cleanPhone))) {
        setError("این شماره موبایل قبلاً در گردونه شرکت کرده است. هر شماره فقط یک بار می‌تواند شرکت کند.");
        return;
      }
    } catch {
      /* storage unavailable */
    }
    setStep("otp");
    setCountdown(90);
    setMessage("کد تأیید به شماره شما پیامک شد. (کد نمایشی: ۱۲۳۴۵۶)");
  };

  const handleVerify = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const code = toEnDigits(otp).replace(/[^0-9]/g, "");
    if (code.length !== 6) {
      setError("کد تأیید ۶ رقمی را وارد کنید.");
      return;
    }
    if (code !== "123456") {
      setError("کد وارد شده صحیح نیست. کد نمایشی: ۱۲۳۴۵۶");
      return;
    }
    setStep("ready");
    setMessage("شماره شما با موفقیت تأیید شد! حالا گردونه را بچرخان.");
  };

  const handleResend = () => {
    if (countdown > 0) return;
    setCountdown(90);
    setOtp("");
    setError("");
    setMessage("کد تأیید دوباره ارسال شد. (کد نمایشی: ۱۲۳۴۵۶)");
  };

  const availablePrizes = useMemo(() => PRIZES, []);

  const spin = () => {
    if (step !== "ready") return;
    setError("");
    setMessage("");
    setCopied(false);
    const idx = pickPrize();
    const prize = PRIZES[idx];
    const targetMod = (((-30 * idx - 15) % 360) + 360) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    const delta = (targetMod - currentMod + 360) % 360;
    const jitter = Math.round((Math.random() - 0.5) * 10);
    const spinSeconds = 5.4;
    setDuration(spinSeconds);
    setStep("spinning");
    setRotation((r) => r + 7 * 360 + delta + jitter);

    if (spinTimer.current) clearTimeout(spinTimer.current);
    spinTimer.current = setTimeout(() => {
      const code = `SP-${Math.random().toString(36).slice(2, 6).toUpperCase()}${Math.floor(10 + Math.random() * 89)}`;
      setResult({ prize, code });
      setStep("result");
      setMessage("");
      try {
        const raw = localStorage.getItem("sepidar-wheel-entries");
        const entries: Record<string, StoredEntry> = raw ? JSON.parse(raw) : {};
        entries[cleanPhone] = { prize: prize.label, code };
        localStorage.setItem("sepidar-wheel-entries", JSON.stringify(entries));
        localStorage.setItem(storageKey(cleanPhone), JSON.stringify({ prize: prize.label, code }));
        setStoredCount(Object.keys(entries).length);
      } catch {
        /* storage unavailable */
      }
    }, spinSeconds * 1000);
  };

  const copyCode = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const resetAll = () => {
    setStep("phone");
    setPhone("");
    setOtp("");
    setResult(null);
    setError("");
    setMessage("");
    setOtp("");
    setCountdown(0);
  };

  return (
    <section className="container-sp py-8 md:py-12">
      <div className="relative mx-auto max-w-[1120px] overflow-hidden rounded-[32px] border border-[#f4ddd7] bg-[linear-gradient(135deg,#fff9f6_0%,#fdf0ea_42%,#f9eaf2_100%)] px-4 pb-6 pt-7 shadow-[0_20px_55px_rgba(175,105,97,0.14)] md:px-8 md:pb-8 md:pt-9">
        {/* decorative sparkles */}
        <SparkleIcon size={18} className="absolute left-5 top-5 text-[#e8c570]" />
        <SparkleIcon size={14} className="absolute bottom-28 left-9 text-[#d6a8c9]" />
        <SparkleIcon size={16} className="absolute right-7 top-7 text-[#e3bfc9]" />
        <span className="absolute bottom-24 right-6 h-2 w-2 rounded-full bg-[#e9c979]" />
        <span className="absolute left-1/3 top-8 h-1.5 w-1.5 rounded-full bg-[#cfa3d6]" />

        <div className="relative grid items-center gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6">
          {/* ---------------------------------------------------- form */}
          <div className="order-2 rounded-[26px] border border-[#f3e1dc] bg-[linear-gradient(180deg,#fffdfc_0%,#fdf7f5_100%)] p-5 shadow-[0_16px_40px_rgba(120,70,80,0.08)] md:p-7 lg:order-1">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 text-[11px] font-medium tracking-[0.28em] text-[#9b7f8e]">
                <span className="h-px w-8 bg-[#cfb6bd]" />
                SEPIDAR BEAUTY
                <span className="h-px w-8 bg-[#cfb6bd]" />
              </div>
              <p className="mt-2 text-[12.5px] font-medium text-[#b97e92]">
                یک هدیه از طرف سپیدار برای تو
              </p>
              <h1 className="mt-2 text-[25px] font-extrabold leading-[1.6] text-[#3b2060] md:text-[31px]">
                گردونه شانس خودتو
                <br />
                بچرخون!
              </h1>
              <p className="mt-2 text-[13px] leading-[2] text-[#7b6b77]">
                شماره موبایلت رو وارد کن و شانستو امتحان کن.
              </p>
            </div>

            {step === "result" && result ? (
              <div className="animate-fade-up mt-5 rounded-[20px] border border-[#ecd6cf] bg-white p-5 text-center shadow-[0_10px_28px_rgba(120,70,80,0.08)]">
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#f6e9f6] text-[#8f2f8f]">
                  <SparkleIcon size={22} />
                </span>
                <h2 className="mt-2 text-[21px] font-extrabold text-[#8e2c7c]">تبریک! برنده شدی</h2>
                <div className="my-2 flex items-center justify-center gap-2 text-[#d7a94e]">
                  <span className="h-px w-10 bg-[#ead6b0]" />
                  ★
                  <span className="h-px w-10 bg-[#ead6b0]" />
                </div>
                <p className="text-[17px] font-bold leading-[1.9] text-[#3b2060]">
                  {result.prize.label}
                </p>
                <p className="mt-1 text-[12px] text-[#8a7b85]">
                  این هدیه از طرف سپیدار بیوتی برای توست
                </p>
                <div className="mt-4 rounded-[14px] border border-dashed border-[#c9a2c5] bg-[#fbf5fb] px-4 py-3">
                  <p className="text-[11.5px] text-[#8c7189]">کد اختصاصی جایزه</p>
                  <strong className="mt-1 block text-[23px] font-extrabold tracking-[0.16em] text-[#7c2a78]" dir="ltr">
                    {result.code}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={copyCode}
                  className="mt-3 inline-flex h-[42px] items-center justify-center gap-2 rounded-xl border border-[#d8b5d2] bg-white px-6 text-[13px] font-medium text-[#7c2a78] transition hover:bg-[#faf2f9]"
                >
                  {copied ? (
                    <>
                      <CheckIcon size={16} />
                      کد جایزه کپی شد!
                    </>
                  ) : (
                    <>
                      <CopyIcon size={16} />
                      کپی کد جایزه
                    </>
                  )}
                </button>
                <p className="mt-3 text-[11.5px] leading-[2] text-[#8b7b85]">
                  برای استفاده، کد را هنگام مراجعه به پذیرش سالن ارائه کن. اعتبار جایزه: ۱۰ روز از
                  زمان دریافت.
                </p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="mt-3 text-[12px] font-medium text-[#8d6f8a] underline underline-offset-4 transition hover:text-[#6d2a68]"
                >
                  شرکت با شماره دیگر
                </button>
              </div>
            ) : (
              <form onSubmit={step === "phone" ? handleSendCode : step === "otp" ? handleVerify : (e) => { e.preventDefault(); spin(); }} className="mt-5" noValidate>
                <label htmlFor="wheel-phone" className="sr-only">
                  شماره موبایل
                </label>
                <input
                  id="wheel-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  maxLength={15}
                  value={phone}
                  disabled={step !== "phone"}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setError("");
                  }}
                  placeholder="مثلاً ۰۹۱۲۳۴۵۶۷۸۹"
                  className="h-[54px] w-full rounded-[14px] border border-[#ead8d4] bg-white px-4 text-center text-[15px] text-[#3b2c38] outline-none transition placeholder:text-[#c0b2b8] focus:border-[#b57a9a] focus:ring-4 focus:ring-[#f4e6ee] disabled:bg-[#faf6f5] disabled:text-[#7c6a72]"
                />

                {step === "otp" && (
                  <div className="animate-fade-up mt-3">
                    <label htmlFor="wheel-otp" className="sr-only">
                      کد تأیید
                    </label>
                    <input
                      id="wheel-otp"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => {
                        setOtp(e.target.value);
                        setError("");
                      }}
                      placeholder="کد ۶ رقمی پیامک"
                      className="h-[50px] w-full rounded-[14px] border border-[#ead8d4] bg-white px-4 text-center text-[17px] tracking-[0.35em] text-[#3b2c38] outline-none transition placeholder:text-[13px] placeholder:tracking-normal placeholder:text-[#c0b2b8] focus:border-[#b57a9a] focus:ring-4 focus:ring-[#f4e6ee]"
                      dir="ltr"
                    />
                    <div className="mt-2 flex items-center justify-between text-[11.5px] text-[#8a7b85]">
                      <span>کد نمایشی: ۱۲۳۴۵۶</span>
                      <button
                        type="button"
                        onClick={handleResend}
                        disabled={countdown > 0}
                        className="font-medium text-[#8a2d84] disabled:cursor-not-allowed disabled:text-[#b9a9b3]"
                      >
                        {countdown > 0
                          ? `ارسال مجدد کد (پس از ${toFaDigits(countdown)} ثانیه)`
                          : "ارسال مجدد کد"}
                      </button>
                    </div>
                  </div>
                )}

                {step === "ready" && (
                  <p className="mt-2 text-center text-[12px] leading-[1.9] text-[#2b7a55]">
                    ✓ شماره شما تأیید شد. برای چرخاندن گردونه روی دکمه زیر کلیک کنید یا روی گردونه بزنید.
                  </p>
                )}

                {error && (
                  <p className="mt-3 rounded-xl bg-[#fdeceb] px-3 py-2 text-center text-[12px] leading-[1.9] text-[#b23a32]">
                    {error}
                  </p>
                )}
                {message && !error && step !== "ready" && (
                  <p className="mt-3 rounded-xl bg-[#f3edf9] px-3 py-2 text-center text-[12px] leading-[1.9] text-[#5d3f7d]">
                    {message}
                  </p>
                )}
                {message && !error && step === "ready" && (
                  <p className="mt-3 rounded-xl bg-[#eef8f2] px-3 py-2 text-center text-[12px] leading-[1.9] text-[#2b7a55]">
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isBusy}
                  className="mt-3 flex h-[52px] w-full items-center justify-center gap-2.5 rounded-[14px] bg-[linear-gradient(90deg,#8f2b8e_0%,#b02170_100%)] text-[15px] font-bold text-white shadow-[0_12px_26px_rgba(150,40,130,0.3)] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-80"
                >
                  {step === "ready" || step === "spinning" ? (
                    <>
                      <SparkleIcon size={18} className="text-[#f0c65b]" />
                      {step === "spinning" ? "گردونه در حال چرخش است…" : "گردونه رو بچرخون!"}
                    </>
                  ) : (
                    <>
                      <SparkleIcon size={18} className="text-[#f0c65b]" />
                      {step === "otp" ? "تأیید کد و ورود به گردونه" : "ارسال کد تأیید"}
                    </>
                  )}
                </button>
              </form>
            )}

            <div className="mt-4 flex items-center justify-center gap-2 text-center text-[12px] font-medium text-[#5c4a58]">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f4e8f4] text-[#8c2f86]">
                <CheckIcon size={14} />
              </span>
              شماره شما با کد پیامکی تأیید می‌شود
            </div>
            <p className="mx-auto mt-2 max-w-[360px] text-center text-[10.5px] leading-[1.9] text-[#9a8c95]">
              هر شماره موبایل فقط یک بار می‌تواند شرکت کند. اطلاعات صرفاً برای ثبت و پیگیری جایزه
              نگهداری می‌شود.
            </p>
          </div>

          {/* ---------------------------------------------------- wheel */}
          <div className="order-1 flex flex-col items-center justify-center lg:order-2">
            <div className="relative mx-auto aspect-square w-full max-w-[330px] sm:max-w-[400px] lg:max-w-[460px]">
              {/* pointer */}
              <div className="absolute left-1/2 top-[-12px] z-30 -translate-x-1/2">
                <svg width="54" height="62" viewBox="0 0 54 62" fill="none" aria-hidden>
                  <defs>
                    <linearGradient id="wheel-pointer" x1="27" y1="0" x2="27" y2="62" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#f7df9b" />
                      <stop offset="1" stopColor="#d9a536" />
                    </linearGradient>
                  </defs>
                  <path d="M27 2 50 48c3 6-1 12-8 11L27 56 12 59c-7 1-11-5-8-11L27 2Z" fill="url(#wheel-pointer)" stroke="#fff7e3" strokeWidth="2.5" />
                  <circle cx="27" cy="49" r="4" fill="#b57e1e" opacity=".45" />
                </svg>
              </div>

              {/* wheel frame */}
              <div className="absolute inset-0 rounded-full border-[8px] border-[#fbf3e4] bg-[#f4e8d2] shadow-[0_18px_40px_rgba(120,70,40,0.18),inset_0_0_0_2px_rgba(190,150,90,0.25)]">
                <svg
                  viewBox="0 0 460 460"
                  className="h-full w-full rounded-full"
                  role="img"
                  aria-label="گردونه شانس سپیدار"
                >
                  <g
                    style={{
                      transform: `rotate(${rotation}deg)`,
                      transformOrigin: "230px 230px",
                      transition: `transform ${duration}s cubic-bezier(0.12, 0.72, 0.12, 1)`,
                    }}
                  >
                    {PRIZES.map((prize, i) => {
                      const mid = -90 + i * 30 + 15;
                      const pos = polar(CENTER, CENTER, 152, mid);
                      const rot = mid + 90;
                      const two = prize.lines.length > 1;
                      return (
                        <g key={prize.label}>
                          <path d={wedgePath(i)} fill={prize.color} stroke="#ffffff" strokeWidth="2" />
                          <text
                            x={pos.x}
                            y={pos.y}
                            fill={prize.text}
                            fontSize={two ? 11.5 : 13}
                            fontWeight="700"
                            textAnchor="middle"
                            transform={`rotate(${rot} ${pos.x} ${pos.y})`}
                            style={{ fontFamily: "inherit" }}
                          >
                            {prize.lines.map((line, li) => (
                              <tspan
                                key={line}
                                x={pos.x}
                                dy={two ? (li === 0 ? "-0.35em" : "1.15em") : "0.35em"}
                              >
                                {line}
                              </tspan>
                            ))}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                  <circle cx="230" cy="230" r="219" fill="none" stroke="#ffffff" strokeWidth="4" opacity=".85" />
                </svg>
              </div>

              {/* center hub */}
              <button
                type="button"
                onClick={spin}
                disabled={step !== "ready"}
                aria-label={step === "ready" ? "چرخاندن گردونه" : "مرکز گردونه شانس"}
                className="absolute left-1/2 top-1/2 z-20 flex aspect-square w-[24%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[5px] border-[#e2bd63] bg-white text-[16px] font-extrabold text-[#4a2b72] shadow-[0_6px_16px_rgba(60,30,80,0.3)] transition hover:scale-105 disabled:cursor-default"
              >
                شانس
              </button>
            </div>

            <p className="mt-4 text-center text-[13.5px] font-medium text-[#6f4c8e]">
              یک چرخش، یک شانس زیبا
            </p>
            {storedCount > 0 && (
              <p className="mt-1 text-center text-[11px] text-[#a08a9e]">
                {toFaDigits(storedCount)} جایزه ثبت‌شده در این دستگاه
              </p>
            )}
          </div>
        </div>

        {/* bottom bar */}
        <div className="relative mt-6 flex items-center justify-between gap-3 rounded-[20px] border border-white/80 bg-white/85 px-4 py-3.5 shadow-[0_10px_24px_rgba(120,70,90,0.07)] backdrop-blur md:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f5e9f6] text-[#9a3a91]">
              <SparkleIcon size={17} />
            </span>
            <div className="text-start">
              <p className="text-[14px] font-extrabold leading-[1.8] text-[#3b2060] md:text-[16px]">
                گردونه رو بچرخون و جایزه ببر!
              </p>
              <p className="text-[11px] text-[#8a7b85] md:text-[12px]">هدیه‌ای ویژه برای زیبایی تو</p>
            </div>
          </div>
          <span className="hidden items-center gap-2 text-[12px] text-[#9d7c9e] sm:flex">
            <SparkleIcon size={14} className="text-[#e8c570]" />
            جایزه‌های واقعی، شانس واقعی
          </span>
        </div>

        {/* prize list */}
        <div className="relative mt-4 text-center">
          <button
            type="button"
            onClick={() => setListOpen((v) => !v)}
            aria-expanded={listOpen}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12.5px] font-medium text-[#6d4c8e] transition hover:bg-white/70"
          >
            مشاهده فهرست کامل ۱۲ جایزه
            <span className={`transition-transform ${listOpen ? "rotate-180" : ""}`}>▾</span>
          </button>
          {listOpen && (
            <ul className="animate-fade-up mx-auto mt-3 grid max-w-[820px] grid-cols-1 gap-2 text-start sm:grid-cols-2 md:grid-cols-3">
              {availablePrizes.map((p) => (
                <li
                  key={p.label}
                  className="flex items-center gap-2 rounded-xl border border-white bg-white/80 px-3 py-2 text-[12.5px] text-[#4a3847]"
                >
                  <span
                    className="h-3 w-3 shrink-0 rounded-full border border-white shadow-sm"
                    style={{ backgroundColor: p.color }}
                  />
                  {p.label}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
