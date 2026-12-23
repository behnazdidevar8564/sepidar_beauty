"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useStore } from "@/components/providers/store-provider";
import { PageBanner } from "@/components/ui/page-banner";
import { formatToman, toEnDigits } from "@/lib/format";
import { CheckIcon } from "@/components/ui/icons";

const PROVINCES = [
  "تهران",
  "البرز",
  "اصفهان",
  "خراسان رضوی",
  "فارس",
  "آذربایجان شرقی",
  "گیلان",
  "مازندران",
  "قم",
  "سایر استان‌ها",
];

interface FormState {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  province: string;
  city: string;
  address: string;
  postcode: string;
  note: string;
  payment: "cod" | "card";
}

const initialForm: FormState = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  province: "تهران",
  city: "",
  address: "",
  postcode: "",
  note: "",
  payment: "cod",
};

export function CheckoutClient() {
  const { items, hydrated, subtotal, clearCart } = useStore();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [order, setOrder] = useState<{ code: string; total: number; count: number; name: string } | null>(null);

  const shipping = subtotal >= 1500000 ? 0 : 60000;
  const total = subtotal + shipping;
  const count = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items]);

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.firstName.trim().length < 2) errs.firstName = "نام را وارد کنید.";
    if (form.lastName.trim().length < 2) errs.lastName = "نام خانوادگی را وارد کنید.";
    const phone = toEnDigits(form.phone).replace(/[^0-9]/g, "");
    if (!/^09\d{9}$/.test(phone)) errs.phone = "شماره موبایل معتبر ۱۱ رقمی وارد کنید.";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "ایمیل معتبر وارد کنید.";
    if (form.city.trim().length < 2) errs.city = "شهر را وارد کنید.";
    if (form.address.trim().length < 10) errs.address = "نشانی کامل پستی را وارد کنید.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const code = `SP-${Math.floor(100000 + Math.random() * 899999)}`;
    const snapshot = {
      code,
      total,
      count,
      name: `${form.firstName} ${form.lastName}`.trim(),
    };
    setOrder(snapshot);
    clearCart();
    window.scrollTo({ top: 120, behavior: "smooth" });
  };

  if (order) {
    return (
      <>
        <PageBanner title="پرداخت" variant="petals" />
        <section className="container-sp py-12 md:py-16">
          <div className="mx-auto max-w-[660px] rounded-[26px] border border-[#f0dfdb] bg-white p-7 text-center shadow-[0_16px_45px_rgba(175,105,97,0.12)] md:p-10">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf7ef] text-[#2f9e5b]">
              <CheckIcon size={34} />
            </span>
            <h2 className="mt-4 text-[22px] font-bold text-[#2a2a2a] md:text-[26px]">
              سفارش شما با موفقیت ثبت شد
            </h2>
            <p className="mt-2 text-[14px] leading-[2] text-[#6c5f5d]">
              {order.name} عزیز، کارشناسان ما برای هماهنگی ارسال سفارش با شما تماس می‌گیرند.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-[#fdf8f7] p-4 text-[13px]">
              <div>
                <p className="text-[#8a7b78]">شماره سفارش</p>
                <strong className="mt-1 block text-[17px] text-rose" dir="ltr">
                  {order.code}
                </strong>
              </div>
              <div>
                <p className="text-[#8a7b78]">مبلغ کل</p>
                <strong className="mt-1 block text-[16px] text-[#2f2b2a]">{formatToman(order.total)}</strong>
              </div>
              <div>
                <p className="text-[#8a7b78]">تعداد اقلام</p>
                <strong className="mt-1 block text-[15px] text-[#2f2b2a]">{order.count.toLocaleString("fa-IR")} عدد</strong>
              </div>
              <div>
                <p className="text-[#8a7b78]">وضعیت</p>
                <strong className="mt-1 block text-[15px] text-[#2f9e5b]">در انتظار تأیید</strong>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/shop/" className="btn-sp rounded-xl px-7">
                ادامه خرید
              </Link>
              <Link href="/" className="btn-sp btn-sp-light">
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
      <PageBanner title="پرداخت" variant="petals" />

      <section className="mx-auto w-full max-w-[1220px] px-4 py-9 md:px-5 md:py-12">
        {!hydrated ? (
          <div className="h-[120px] animate-pulse rounded-2xl bg-[#f7f3f2]" />
        ) : items.length === 0 ? (
          <>
            <div className="border-t-[3px] border-[#2e6da4] bg-[#f7f7f7] px-5 py-5 text-[15px] font-medium text-[#3a3a3a]">
              سبد خرید شما خالی است؛ برای تکمیل پرداخت ابتدا محصولی به سبد خرید اضافه کنید.
            </div>
            <div className="mt-5 flex justify-start">
              <Link
                href="/shop/"
                className="inline-flex h-[46px] items-center justify-center rounded-[3px] bg-[#e9e6e5] px-6 text-[14px] font-medium text-[#333] transition hover:bg-[#dcd7d5]"
              >
                بازگشت به فروشگاه
              </Link>
            </div>
          </>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_350px]">
            {/* billing */}
            <div className="order-1 space-y-5 rounded-[22px] border border-[#eee1dd] bg-white p-5 md:p-7">
              <div>
                <h2 className="flex items-center gap-2 text-[19px] font-bold text-[#292626]">
                  <span className="inline-block h-5 w-[3px] rounded-full bg-rose" />
                  اطلاعات صورتحساب
                </h2>
                <p className="mt-1.5 text-[12.5px] text-[#82736f]">
                  لطفاً اطلاعات تماس و نشانی دقیق خود را وارد کنید.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="نام" required error={errors.firstName}>
                  <input
                    value={form.firstName}
                    onChange={(e) => update("firstName", e.target.value)}
                    className={inputCls(errors.firstName)}
                    placeholder="مثلاً سارا"
                  />
                </Field>
                <Field label="نام خانوادگی" required error={errors.lastName}>
                  <input
                    value={form.lastName}
                    onChange={(e) => update("lastName", e.target.value)}
                    className={inputCls(errors.lastName)}
                    placeholder="مثلاً محمدی"
                  />
                </Field>
                <Field label="شماره موبایل" required error={errors.phone}>
                  <input
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    dir="ltr"
                    inputMode="tel"
                    className={inputCls(errors.phone)}
                    placeholder="09123456789"
                  />
                </Field>
                <Field label="ایمیل (اختیاری)" error={errors.email}>
                  <input
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    dir="ltr"
                    type="email"
                    className={inputCls(errors.email)}
                    placeholder="name@example.com"
                  />
                </Field>
                <Field label="استان" required>
                  <select
                    value={form.province}
                    onChange={(e) => update("province", e.target.value)}
                    className={inputCls()}
                  >
                    {PROVINCES.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </Field>
                <Field label="شهر" required error={errors.city}>
                  <input
                    value={form.city}
                    onChange={(e) => update("city", e.target.value)}
                    className={inputCls(errors.city)}
                    placeholder="مثلاً تهران"
                  />
                </Field>
              </div>

              <Field label="نشانی کامل پستی" required error={errors.address}>
                <textarea
                  value={form.address}
                  onChange={(e) => update("address", e.target.value)}
                  rows={3}
                  className={`${inputCls(errors.address)} h-auto resize-none py-3 leading-[2]`}
                  placeholder="خیابان، کوچه، پلاک، واحد…"
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="کد پستی (اختیاری)">
                  <input
                    value={form.postcode}
                    onChange={(e) => update("postcode", e.target.value)}
                    dir="ltr"
                    inputMode="numeric"
                    className={inputCls()}
                    placeholder="1234567890"
                  />
                </Field>
                <Field label="توضیحات سفارش (اختیاری)">
                  <input
                    value={form.note}
                    onChange={(e) => update("note", e.target.value)}
                    className={inputCls()}
                    placeholder="نکته‌ای درباره ارسال سفارش…"
                  />
                </Field>
              </div>

              <div className="border-t border-[#f2e7e4] pt-5">
                <h2 className="flex items-center gap-2 text-[19px] font-bold text-[#292626]">
                  <span className="inline-block h-5 w-[3px] rounded-full bg-rose" />
                  شیوه پرداخت
                </h2>
                <div className="mt-3 space-y-2.5">
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-[13.5px] leading-[2] transition ${
                      form.payment === "cod"
                        ? "border-rose bg-[#fdf7f6]"
                        : "border-[#eee1dd] bg-white hover:border-[#e2cbc5]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={form.payment === "cod"}
                      onChange={() => update("payment", "cod")}
                      className="mt-1.5 accent-[#af6961]"
                    />
                    <span>
                      <strong className="block text-[#312b2a]">پرداخت در محل (هماهنگی تلفنی)</strong>
                      پس از ثبت سفارش، کارشناسان سپیدار برای هماهنگی پرداخت و ارسال با شما تماس
                      می‌گیرند.
                    </span>
                  </label>
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-[13.5px] leading-[2] transition ${
                      form.payment === "card"
                        ? "border-rose bg-[#fdf7f6]"
                        : "border-[#eee1dd] bg-white hover:border-[#e2cbc5]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={form.payment === "card"}
                      onChange={() => update("payment", "card")}
                      className="mt-1.5 accent-[#af6961]"
                    />
                    <span>
                      <strong className="block text-[#312b2a]">کارت به کارت</strong>
                      شماره کارت پس از تأیید سفارش به صورت پیامکی برای شما ارسال می‌شود.
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* summary */}
            <aside className="order-2 lg:sticky lg:top-[92px] lg:self-start">
              <div className="rounded-[22px] border border-[#eee1dd] bg-[#fdfaf9] p-5">
                <h2 className="text-[17px] font-bold text-[#2d2928]">سفارش شما</h2>
                <ul className="mt-4 space-y-3 border-b border-dashed border-[#e7d7d3] pb-4">
                  {items.map((item) => (
                    <li key={item.id} className="flex items-center justify-between gap-3 text-[12.5px]">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#eee1dd] bg-white">
                          <img src={item.image} alt={item.name} className="h-full w-full object-contain p-0.5" />
                        </span>
                        <span className="line-clamp-2 leading-[1.8] text-[#443d3b]">
                          {item.name} × {item.qty.toLocaleString("fa-IR")}
                        </span>
                      </span>
                      <span className="shrink-0 font-medium text-[#3b3432]">
                        {formatToman(item.price * item.qty)}
                      </span>
                    </li>
                  ))}
                </ul>
                <dl className="mt-4 space-y-3 text-[13.5px]">
                  <div className="flex items-center justify-between">
                    <dt className="text-[#706360]">جمع کل</dt>
                    <dd>{formatToman(subtotal)}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[#706360]">هزینه ارسال</dt>
                    <dd>{shipping === 0 ? "رایگان" : formatToman(shipping)}</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-dashed border-[#e7d7d3] pt-3 text-[16px] font-bold">
                    <dt>مبلغ قابل پرداخت</dt>
                    <dd className="text-rose">{formatToman(total)}</dd>
                  </div>
                </dl>
                <button
                  type="submit"
                  className="mt-5 flex h-[50px] w-full items-center justify-center rounded-xl bg-rose text-[15px] font-medium text-white shadow-[0_10px_24px_rgba(175,105,97,0.28)] transition hover:bg-rose-dark"
                >
                  ثبت سفارش
                </button>
                <Link
                  href="/cart/"
                  className="mt-2.5 flex h-[40px] items-center justify-center text-[12.5px] font-medium text-[#7a6a67] transition hover:text-rose"
                >
                  بازگشت به سبد خرید
                </Link>
              </div>
              <p className="mt-3 text-center text-[11px] leading-[1.9] text-[#9b8c89]">
                با ثبت سفارش، قوانین و شرایط فروشگاه سپیدار را می‌پذیرید.
              </p>
            </aside>
          </form>
        )}
      </section>
    </>
  );
}

function inputCls(error?: string) {
  return `h-[46px] w-full rounded-xl border bg-[#fdfbfb] px-4 text-[13.5px] text-[#3c3533] outline-none transition focus:border-rose focus:bg-white ${
    error ? "border-red-400" : "border-[#e8d9d5]"
  }`;
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[13px] font-bold text-[#3b3331]">
        {label}
        {required && <span className="text-rose"> *</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-[12px] text-red-600">{error}</span>}
    </label>
  );
}
