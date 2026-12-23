"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, SITE } from "@/lib/site";
import { cn } from "@/lib/format";
import { useStore } from "@/components/providers/store-provider";
import {
  CalendarIcon,
  CartIcon,
  ChevronDown,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  PhoneIcon,
  UserIcon,
} from "@/components/ui/icons";

function normalizePath(path: string): string {
  if (!path) return "/";
  let p = path;
  try {
    p = decodeURIComponent(path);
  } catch {
    /* keep raw */
  }
  if (p.length > 1) p = p.replace(/\/+$/, "");
  return p || "/";
}

export function Header() {
  const pathname = usePathname();
  const current = normalizePath(pathname || "/");
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const { count } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- close the mobile drawer after navigation
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const isActive = (href: string) => {
    const h = normalizePath(href);
    if (h === "/") return current === "/";
    return current === h || current.startsWith(h + "/");
  };

  return (
    <>
      <header className="relative z-40 w-full">
        {/* ---------------------------------------------------- top bar */}
        <div className="sticky top-0 z-50 bg-maroon text-white">
          <div className="mx-auto max-w-[1440px] px-3 md:px-5 xl:px-2.5">
            <div className="flex min-h-[70px] flex-wrap items-center justify-between gap-y-1.5 py-1.5 xl:h-[70px] xl:flex-nowrap xl:gap-y-2 xl:py-0">
              {/* right cluster: wheel + text + button */}
              <div className="order-1 flex w-full items-center justify-end gap-2 sm:gap-3 md:w-auto md:justify-start xl:me-[22px]">
                <Link
                  href="/گردونه-شانس-سپیدار/"
                  className="order-1 shrink-0"
                  aria-label="گردونه شانس سپیدار"
                >
                  <img
                    src="/images/key/wheel-header.webp"
                    alt=""
                    className="h-[52px] w-[56px] object-contain md:h-[70px] md:w-[77px]"
                    width={77}
                    height={70}
                  />
                </Link>
                <p className="order-2 min-w-0 flex-1 text-center text-[10.5px] font-normal leading-[1.8] text-white md:flex-none md:whitespace-nowrap md:text-[14px] md:leading-7">
                  گردونه شانس سپیدار منتظرته! بچرخون و جایزه ببر
                </p>
                <Link
                  href="/گردونه-شانس-سپیدار/"
                  className="order-3 flex h-[42px] w-[108px] shrink-0 items-center justify-center rounded-full bg-[#f8f6f6] px-2 text-center text-[11.5px] font-normal leading-[1.45] text-[#222] transition hover:bg-white md:h-[38px] md:w-[124px] md:text-[14px] md:leading-[1.4]"
                >
                  گردونه
                  <br />
                  شانس
                </Link>
              </div>

              {/* left cluster: phone + booking + cart (DOM order is reversed visually in RTL) */}
              <div className="order-2 flex flex-1 items-center justify-end gap-2.5 md:flex-none">
                <Link
                  href="/cart/"
                  aria-label="سبد خرید"
                  className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition hover:bg-white/10"
                >
                  <CartIcon size={19} />
                  {count > 0 && (
                    <span className="absolute -end-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#dcba47] px-1 text-[11px] font-bold leading-none text-[#1c1c1c]">
                      {count.toLocaleString("fa-IR")}
                    </span>
                  )}
                </Link>

                {/* tablet / small desktop: always visible */}
                <Link
                  href="/رزرو-نوبت/"
                  className="hidden h-[44px] shrink-0 items-center gap-2 rounded-xl bg-maroon-soft px-5 text-[15px] text-white transition hover:bg-[#8f504e] md:inline-flex min-[1200px]:hidden"
                >
                  <CalendarIcon size={18} />
                  <span>رزرو نوبت</span>
                </Link>

                {/* wide desktop: appears after scrolling (like the original scroll animation) */}
                {scrolled && (
                  <Link
                    href="/رزرو-نوبت/"
                    className="hidden h-[44px] shrink-0 animate-fade-up items-center gap-2 rounded-xl bg-maroon-soft px-5 text-[15px] text-white transition hover:bg-[#8f504e] min-[1200px]:inline-flex"
                  >
                    <CalendarIcon size={18} />
                    <span>رزرو نوبت</span>
                  </Link>
                )}

                <a
                  href={SITE.phoneHref}
                  className="inline-flex h-[40px] shrink-0 items-center gap-2 rounded-full bg-maroon-dark px-3.5 text-[15px] text-white transition hover:bg-[#571b18] md:px-5"
                  dir="ltr"
                >
                  <PhoneIcon size={18} className="text-[#dcdcdc]" />
                  <span className="tracking-wide">{SITE.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------ main nav row */}
        <div className="border-b border-[#f3ece9] bg-white xl:border-b-0">
          <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-3 md:px-5 xl:h-[97px] xl:px-0">
            <Link
              href="/"
              className="order-1 block shrink-0 xl:w-[195px]"
              aria-label="سالن زیبایی سپیدار"
            >
              <img
                src="/images/key/logo-desktop.webp"
                alt=""
                className="hidden h-[95px] w-[195px] object-contain xl:block"
                width={195}
                height={95}
              />
              <img
                src="/images/key/logo.webp"
                alt=""
                className="block h-[66px] w-[74px] object-contain xl:hidden"
                width={74}
                height={66}
              />
            </Link>

            {/* desktop navigation */}
            <nav
              aria-label="منوی اصلی"
              className="order-2 hidden min-w-0 flex-1 justify-center min-[1200px]:flex"
            >
              <ul className="flex items-center">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.label} className="group relative">
                      <Link
                        href={item.href}
                        className={cn(
                          "relative flex h-[46px] items-center gap-1.5 whitespace-nowrap px-[13px] text-[14px] text-[#222] transition-colors hover:text-rose",
                          active && "text-rose",
                        )}
                      >
                        <span>{item.label}</span>
                        {item.children && (
                          <ChevronDown
                            size={14}
                            className="mt-0.5 transition-transform duration-200 group-hover:rotate-180"
                          />
                        )}
                        {active && (
                          <span className="absolute inset-x-[10px] -bottom-[1px] h-[2px] rounded-full bg-[#e7a3a0]" />
                        )}
                      </Link>

                      {item.children && (
                        <div
                          className={cn(
                            "invisible absolute end-0 top-full z-50 translate-y-2 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100",
                            item.label === "آموزش" ? "w-[470px]" : "w-[224px]",
                          )}
                        >
                          <div className="overflow-hidden rounded-2xl border border-[#f0e4e1] bg-white p-2 shadow-[0_18px_40px_rgba(80,45,40,0.14)]">
                            <ul
                              className={cn(
                                item.label === "آموزش"
                                  ? "grid grid-cols-2 gap-x-2"
                                  : "flex flex-col",
                              )}
                            >
                              {item.children.map((child) =>
                                child.heading ? (
                                  <li
                                    key={child.label}
                                    className="col-span-1 px-3 pb-1 pt-2.5 text-[12.5px] font-bold text-[#b98a85]"
                                  >
                                    {child.label}
                                  </li>
                                ) : (
                                  <li key={child.label}>
                                    <Link
                                      href={child.href || "#"}
                                      className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-[13px] text-[#444] transition hover:bg-rose-soft hover:text-rose"
                                    >
                                      <span>{child.label}</span>
                                      <span className="h-1 w-1 rounded-full bg-[#e3c4c0] opacity-0 transition group-hover:opacity-100" />
                                    </Link>
                                  </li>
                                ),
                              )}
                            </ul>
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* desktop booking button */}
            <div className="order-3 hidden w-[195px] justify-end xl:flex">
              <Link
                href="/رزرو-نوبت/"
                className="inline-flex h-[42px] items-center gap-2 rounded-xl bg-rose-mid px-5 text-[15px] text-white transition hover:bg-rose-dark"
              >
                <CalendarIcon size={18} />
                <span>رزرو نوبت</span>
              </Link>
            </div>

            {/* mobile hamburger */}
            <button
              type="button"
              aria-label="باز کردن منو"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className="order-3 flex h-9 w-9 items-center justify-center rounded-[4px] bg-rose text-white transition hover:bg-rose-dark min-[1200px]:hidden"
            >
              <MenuIcon size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* -------------------------------------------------- mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[100] xl:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            aria-label="بستن منو"
            className="animate-fade absolute inset-0 bg-black/55 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-[330px] max-w-[88vw] animate-[drawer-in_.25s_ease_both] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#f0e6e3] px-5 py-4">
              <Link href="/" onClick={() => setDrawerOpen(false)}>
                <img
                  src="/images/key/logo.webp"
                  alt="سالن زیبایی سپیدار"
                  className="h-[58px] w-[66px] object-contain"
                />
              </Link>
              <button
                type="button"
                aria-label="بستن"
                onClick={() => setDrawerOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-soft text-rose transition hover:bg-rose hover:text-white"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const hasChildren = !!item.children?.length;
                  const isOpen = openGroup === item.label;
                  const active = isActive(item.href);
                  return (
                    <li key={item.label} className="border-b border-[#f6efed] pb-1 last:border-0">
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={() => setDrawerOpen(false)}
                          className={cn(
                            "flex-1 rounded-lg px-3 py-2.5 text-[15px] transition hover:bg-rose-soft hover:text-rose",
                            active ? "font-bold text-rose" : "text-[#333]",
                          )}
                        >
                          {item.label}
                        </Link>
                        {hasChildren && (
                          <button
                            type="button"
                            aria-label={`زیرمنوی ${item.label}`}
                            aria-expanded={isOpen}
                            onClick={() => setOpenGroup(isOpen ? null : item.label)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-rose transition hover:bg-rose-soft"
                          >
                            <ChevronDown
                              size={18}
                              className={cn("transition-transform", isOpen && "rotate-180")}
                            />
                          </button>
                        )}
                      </div>
                      {hasChildren && isOpen && (
                        <ul className="mb-2 me-3 mt-1 space-y-0.5 border-e-2 border-[#f2dfdb] pe-3">
                          {item.children!.map((child) =>
                            child.heading ? (
                              <li
                                key={child.label}
                                className="px-2 pb-0.5 pt-2 text-[12.5px] font-bold text-[#b98a85]"
                              >
                                {child.label}
                              </li>
                            ) : (
                              <li key={child.label}>
                                <Link
                                  href={child.href || "#"}
                                  onClick={() => setDrawerOpen(false)}
                                  className="block rounded-lg px-2 py-2 text-[13.5px] text-[#555] transition hover:bg-rose-soft hover:text-rose"
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ),
                          )}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-[#f0e6e3] bg-[#fdfaf9] p-3 text-center text-[12px] text-[#5a4a47]">
              <Link
                href="/cart/"
                onClick={() => setDrawerOpen(false)}
                className="flex flex-col items-center gap-1 rounded-xl py-2 transition hover:bg-white"
              >
                <CartIcon size={20} className="text-rose" />
                سبد خرید {count > 0 ? `(${count.toLocaleString("fa-IR")})` : ""}
              </Link>
              <Link
                href="/علاقه-مندی/"
                onClick={() => setDrawerOpen(false)}
                className="flex flex-col items-center gap-1 rounded-xl py-2 transition hover:bg-white"
              >
                <HeartIcon size={20} className="text-rose" />
                علاقه‌مندی
              </Link>
              <Link
                href="/my-account/"
                onClick={() => setDrawerOpen(false)}
                className="flex flex-col items-center gap-1 rounded-xl py-2 transition hover:bg-white"
              >
                <UserIcon size={20} className="text-rose" />
                حساب من
              </Link>
            </div>

            <div className="flex gap-2 p-3 pt-0">
              <a
                href={SITE.phoneHref}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-rose text-[14px] text-white"
                dir="ltr"
              >
                <PhoneIcon size={17} />
                {SITE.phoneDisplay}
              </a>
              <Link
                href="/رزرو-نوبت/"
                onClick={() => setDrawerOpen(false)}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-maroon-soft text-[14px] text-white"
              >
                <CalendarIcon size={17} />
                رزرو نوبت
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
