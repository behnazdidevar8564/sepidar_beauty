"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useStore } from "@/components/providers/store-provider";
import { PageBanner } from "@/components/ui/page-banner";
import { ProductCard } from "@/components/ui/product-card";
import { products } from "@/lib/data";
import { formatToman, toFaDigits } from "@/lib/format";
import { CartIcon, CheckIcon, CloseIcon, ShieldIcon } from "@/components/ui/icons";

function EmptyCart() {
  const suggestions = products.slice(0, 4);
  return (
    <>
      <div className="border-t-[3px] border-[#2e6da4] bg-[#f7f7f7] px-5 py-5 text-[15px] font-medium text-[#3a3a3a]">
        <span className="flex items-center gap-2">
          <CartIcon size={19} className="text-[#2e6da4]" />
          سبد خرید شما در حال حاضر خالی است.
        </span>
      </div>
      <div className="mt-5 flex justify-start">
        <Link
          href="/shop/"
          className="inline-flex h-[46px] items-center justify-center rounded-[3px] bg-[#e9e6e5] px-6 text-[14px] font-medium text-[#333] transition hover:bg-[#dcd7d5]"
        >
          بازگشت به فروشگاه
        </Link>
      </div>
      <div className="mt-12">
        <h2 className="mb-5 flex items-center gap-2 text-[20px] font-bold text-[#292626]">
          <span className="inline-block h-6 w-[3px] rounded-full bg-rose" />
          پیشنهاد سپیدار برای شما
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {suggestions.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </>
  );
}

export function CartClient() {
  const { items, hydrated, subtotal, setQty, removeItem, clearCart } = useStore();
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponMessage, setCouponMessage] = useState("");

  const discount = appliedCoupon === "SEPIDAR10" ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal - discount >= 1500000 || subtotal === 0 ? 0 : 60000;
  const total = Math.max(0, subtotal - discount + shipping);

  const applyCoupon = (e: FormEvent) => {
    e.preventDefault();
    const code = coupon.trim().toUpperCase();
    if (code === "SEPIDAR10") {
      setAppliedCoupon(code);
      setCouponMessage("کد تخفیف ۱۰٪ با موفقیت اعمال شد.");
    } else {
      setAppliedCoupon(null);
      setCouponMessage("کد تخفیف وارد شده معتبر نیست. (کد نمایشی: SEPIDAR10)");
    }
  };

  const summary = useMemo(
    () => ({ discount, shipping, total }),
    [discount, shipping, total],
  );

  return (
    <>
      <PageBanner title="سبد خرید" variant="petals" />

      <section className="mx-auto w-full max-w-[1280px] px-4 pb-14 pt-6 md:px-5 lg:px-0">
        {!hydrated ? (
          <div className="h-[80px] animate-pulse rounded-xl bg-[#f7f3f2]" />
        ) : items.length === 0 ? (
          <EmptyCart />
        ) : (
          <>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_330px]">
              {/* items table */}
              <div className="order-1 overflow-hidden rounded-[18px] border border-[#eee1dd] bg-white">
                <div className="hidden grid-cols-[minmax(0,2.2fr)_1fr_1.1fr_1fr_40px] items-center gap-3 border-b border-[#f3e8e4] bg-[#fdf9f8] px-5 py-3 text-[12.5px] font-bold text-[#5d504d] md:grid">
                  <span>محصول</span>
                  <span className="text-center">قیمت</span>
                  <span className="text-center">تعداد</span>
                  <span className="text-center">جمع جزء</span>
                  <span />
                </div>
                <ul>
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-[#f5ece9] px-4 py-4 last:border-0 md:grid-cols-[minmax(0,2.2fr)_1fr_1.1fr_1fr_40px] md:px-5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Link
                          href={`/product/${item.slug}/`}
                          className="flex h-[66px] w-[66px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#f0e4e0] bg-white"
                        >
                          <img src={item.image} alt={item.name} className="h-full w-full object-contain p-1" />
                        </Link>
                        <Link
                          href={`/product/${item.slug}/`}
                          className="text-[13.5px] font-semibold leading-[1.9] text-[#2f2b2a] transition hover:text-rose"
                        >
                          {item.name}
                        </Link>
                      </div>

                      <div className="text-[13px] font-medium text-[#4a4341] md:text-center">
                        <span className="md:hidden">قیمت: </span>
                        {formatToman(item.price)}
                      </div>

                      <div className="flex items-center md:justify-center">
                        <div className="flex h-[36px] items-center overflow-hidden rounded-lg border border-[#e9d9d5] bg-white">
                          <button
                            type="button"
                            aria-label="کاهش تعداد"
                            onClick={() => setQty(item.id, item.qty - 1)}
                            className="flex h-full w-8 items-center justify-center text-rose transition hover:bg-[#fdf3f1]"
                          >
                            −
                          </button>
                          <span className="w-8 text-center text-[13px] font-bold text-[#3c3433]">
                            {toFaDigits(item.qty)}
                          </span>
                          <button
                            type="button"
                            aria-label="افزایش تعداد"
                            onClick={() => setQty(item.id, item.qty + 1)}
                            className="flex h-full w-8 items-center justify-center text-rose transition hover:bg-[#fdf3f1]"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="text-[13.5px] font-bold text-[#332d2c] md:text-center">
                        {formatToman(item.price * item.qty)}
                      </div>

                      <button
                        type="button"
                        aria-label={`حذف ${item.name} از سبد خرید`}
                        onClick={() => removeItem(item.id)}
                        className="flex h-8 w-8 items-center justify-center justify-self-end rounded-full text-[#a08f8b] transition hover:bg-[#fdeceb] hover:text-[#c4463c]"
                      >
                        <CloseIcon size={17} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* summary */}
              <aside className="order-2 space-y-4">
                <div className="rounded-[18px] border border-[#eee1dd] bg-[#fdfaf9] p-5">
                  <h2 className="text-[17px] font-bold text-[#2d2928]">جمع سفارش</h2>
                  <dl className="mt-4 space-y-3 text-[13.5px]">
                    <div className="flex items-center justify-between">
                      <dt className="text-[#706360]">جمع کل</dt>
                      <dd className="font-medium text-[#3b3432]">{formatToman(subtotal)}</dd>
                    </div>
                    {summary.discount > 0 && (
                      <div className="flex items-center justify-between text-[#2f9e5b]">
                        <dt>تخفیف (SEPIDAR10)</dt>
                        <dd>− {formatToman(summary.discount)}</dd>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <dt className="text-[#706360]">هزینه ارسال</dt>
                      <dd className="font-medium text-[#3b3432]">
                        {summary.shipping === 0 ? "رایگان" : formatToman(summary.shipping)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between border-t border-dashed border-[#e7d7d3] pt-3 text-[16px] font-bold">
                      <dt>مبلغ قابل پرداخت</dt>
                      <dd className="text-rose">{formatToman(summary.total)}</dd>
                    </div>
                  </dl>

                  <Link
                    href="/checkout/"
                    className="mt-5 flex h-[48px] items-center justify-center rounded-xl bg-rose text-[15px] font-medium text-white shadow-[0_10px_24px_rgba(175,105,97,0.28)] transition hover:bg-rose-dark"
                  >
                    ادامه فرآیند خرید
                  </Link>
                  <Link
                    href="/shop/"
                    className="mt-2.5 flex h-[42px] items-center justify-center rounded-xl border border-[#e6d4d0] bg-white text-[13px] font-medium text-[#5d504d] transition hover:border-rose hover:text-rose"
                  >
                    ادامه خرید
                  </Link>
                </div>

                <form onSubmit={applyCoupon} className="rounded-[18px] border border-[#eee1dd] bg-white p-5">
                  <label htmlFor="cart-coupon" className="text-[13.5px] font-bold text-[#2d2928]">
                    کد تخفیف
                  </label>
                  <div className="mt-2 flex gap-2">
                    <input
                      id="cart-coupon"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="SEPIDAR10"
                      dir="ltr"
                      className="h-[42px] min-w-0 flex-1 rounded-lg border border-[#e8d9d5] bg-[#fdfbfb] px-3 text-[13px] uppercase outline-none focus:border-rose"
                    />
                    <button
                      type="submit"
                      className="h-[42px] shrink-0 rounded-lg bg-[#fdf1ef] px-4 text-[12.5px] font-medium text-rose transition hover:bg-rose hover:text-white"
                    >
                      اعمال کد
                    </button>
                  </div>
                  {couponMessage && (
                    <p className={`mt-2 text-[12px] leading-[1.9] ${appliedCoupon ? "text-[#2f9e5b]" : "text-[#c4463c]"}`}>
                      {couponMessage}
                    </p>
                  )}
                </form>

                <div className="flex items-start gap-2.5 rounded-[16px] bg-[#f5f9f6] px-4 py-3 text-[12px] leading-[2] text-[#4d6a59]">
                  <ShieldIcon size={18} className="mt-1 shrink-0 text-[#2f9e5b]" />
                  <span>
                    ارسال برای سفارش‌های بالای یک میلیون و پانصد هزار تومان رایگان است. کد نمایشی
                    تخفیف: <strong dir="ltr">SEPIDAR10</strong>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={clearCart}
                  className="mx-auto flex items-center gap-1.5 text-[12px] text-[#9b8c89] underline underline-offset-4 transition hover:text-[#c4463c]"
                >
                  <CheckIcon size={13} />
                  خالی کردن سبد خرید
                </button>
              </aside>
            </div>
          </>
        )}
      </section>
    </>
  );
}
