"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { PageBanner } from "@/components/ui/page-banner";
import { toEnDigits } from "@/lib/format";
import { useStore } from "@/components/providers/store-provider";
import { HeartIcon, UserIcon } from "@/components/ui/icons";

interface Profile {
  name: string;
  email: string;
}

export function AccountClient() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState("");
  const [loginId, setLoginId] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPass, setRegPass] = useState("");
  const { wishlist, count } = useStore();

  useEffect(() => {
    try {
      const raw = localStorage.getItem("sepidar-account");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restore account after hydration
      if (raw) setProfile(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const login = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const id = loginId.trim();
    if (id.length < 3) {
      setError("نام کاربری یا ایمیل را وارد کنید.");
      return;
    }
    if (loginPass.length < 4) {
      setError("رمز عبور باید حداقل ۴ کاراکتر باشد.");
      return;
    }
    const next: Profile = {
      name: id.includes("@") ? id.split("@")[0] : id,
      email: id.includes("@") ? id : `${toEnDigits(id)}@sepidar.local`,
    };
    setProfile(next);
    try {
      localStorage.setItem("sepidar-account", JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const register = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (regName.trim().length < 3) {
      setError("نام و نام خانوادگی را کامل وارد کنید.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(regEmail.trim())) {
      setError("ایمیل معتبر وارد کنید.");
      return;
    }
    if (regPass.length < 6) {
      setError("رمز عبور باید حداقل ۶ کاراکتر باشد.");
      return;
    }
    const next: Profile = { name: regName.trim(), email: regEmail.trim() };
    setProfile(next);
    try {
      localStorage.setItem("sepidar-account", JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const logout = () => {
    setProfile(null);
    setLoginId("");
    setLoginPass("");
    try {
      localStorage.removeItem("sepidar-account");
    } catch {
      /* ignore */
    }
  };

  return (
    <>
      <PageBanner title="حساب کاربری من" variant="petals" />

      <section className="mx-auto w-full max-w-[980px] px-4 py-10 md:px-5 md:py-14">
        {!ready ? (
          <div className="h-[260px] animate-pulse rounded-[24px] bg-[#faf4f2]" />
        ) : profile ? (
          <>
            <div className="flex flex-col items-center justify-between gap-4 rounded-[24px] bg-[linear-gradient(130deg,#fdf5f2,#f7e5e0)] p-6 text-center md:flex-row md:text-start">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-rose shadow-sm">
                  <UserIcon size={26} />
                </span>
                <div>
                  <p className="text-[13px] text-[#7c6a66]">خوش آمدید 👋</p>
                  <h2 className="text-[20px] font-bold text-[#2c2726]">{profile.name}</h2>
                  <p className="text-[12px] text-[#7c6a66]" dir="ltr">
                    {profile.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={logout}
                className="rounded-xl border border-[#e3ccc6] bg-white px-5 py-2.5 text-[13px] font-medium text-rose transition hover:bg-rose hover:text-white"
              >
                خروج از حساب
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[20px] border border-[#eee1dd] bg-white p-5 text-center">
                <p className="text-[13px] text-[#7c6d69]">اقلام سبد خرید</p>
                <p className="mt-1 text-[24px] font-bold text-rose">{count.toLocaleString("fa-IR")}</p>
                <Link href="/cart/" className="mt-2 inline-block text-[12px] font-medium text-rose underline underline-offset-4">
                  مشاهده سبد خرید
                </Link>
              </div>
              <div className="rounded-[20px] border border-[#eee1dd] bg-white p-5 text-center">
                <p className="text-[13px] text-[#7c6d69]">علاقه‌مندی‌ها</p>
                <p className="mt-1 flex items-center justify-center gap-1.5 text-[24px] font-bold text-rose">
                  {wishlist.length.toLocaleString("fa-IR")}
                  <HeartIcon size={18} filled />
                </p>
                <Link href="/علاقه-مندی/" className="mt-2 inline-block text-[12px] font-medium text-rose underline underline-offset-4">
                  مشاهده لیست علاقه‌مندی
                </Link>
              </div>
              <div className="rounded-[20px] border border-[#eee1dd] bg-white p-5 text-center">
                <p className="text-[13px] text-[#7c6d69]">سفارش‌های ثبت‌شده</p>
                <p className="mt-1 text-[24px] font-bold text-rose">۰</p>
                <span className="mt-2 inline-block text-[12px] text-[#9b8c89]">هنوز سفارشی ثبت نشده است</span>
              </div>
            </div>

            <div className="mt-5 rounded-[20px] border border-dashed border-[#e6d4d0] bg-[#fdfaf9] p-6 text-center text-[13px] leading-[2] text-[#6f615e]">
              از منوی بالا می‌توانید به فروشگاه، سبد خرید و دوره‌های آموزشی دسترسی داشته باشید. برای
              پیگیری سفارش‌ها یا دریافت مشاوره با شماره{" "}
              <a href="tel:09002670270" className="font-bold text-rose" dir="ltr">
                09002670270
              </a>{" "}
              تماس بگیرید.
            </div>
          </>
        ) : (
          <div className="rounded-[24px] border border-[#f0e2de] bg-white p-6 shadow-[0_14px_40px_rgba(175,105,97,0.09)] md:p-8">
            <div className="mx-auto mb-6 flex w-fit rounded-full bg-[#fbf5f3] p-1">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError("");
                }}
                className={`rounded-full px-6 py-2 text-[14px] font-medium transition ${
                  mode === "login" ? "bg-rose text-white shadow" : "text-[#6a5b58]"
                }`}
              >
                ورود
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setError("");
                }}
                className={`rounded-full px-6 py-2 text-[14px] font-medium transition ${
                  mode === "register" ? "bg-rose text-white shadow" : "text-[#6a5b58]"
                }`}
              >
                ثبت‌نام
              </button>
            </div>

            {error && (
              <p className="mx-auto mb-4 max-w-[420px] rounded-xl bg-[#fdeceb] px-4 py-2.5 text-center text-[12.5px] text-[#b23a32]">
                {error}
              </p>
            )}

            {mode === "login" ? (
              <form onSubmit={login} noValidate className="mx-auto max-w-[420px] space-y-4">
                <div>
                  <label htmlFor="login-id" className="mb-2 block text-[14px] font-bold text-[#322c2b]">
                    نام کاربری یا ایمیل <span className="text-rose">*</span>
                  </label>
                  <input
                    id="login-id"
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    placeholder="نام کاربری یا ایمیل خود را وارد کنید"
                    className="h-[48px] w-full rounded-xl border border-[#e8d9d5] bg-[#fdfbfb] px-4 text-[14px] outline-none transition focus:border-rose focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="login-pass" className="mb-2 block text-[14px] font-bold text-[#322c2b]">
                    رمز عبور <span className="text-rose">*</span>
                  </label>
                  <input
                    id="login-pass"
                    type="password"
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder="رمز عبور"
                    dir="ltr"
                    className="h-[48px] w-full rounded-xl border border-[#e8d9d5] bg-[#fdfbfb] px-4 text-[14px] outline-none transition focus:border-rose focus:bg-white"
                  />
                </div>
                <label className="flex items-center gap-2 text-[13px] text-[#625552]">
                  <input type="checkbox" className="accent-[#af6961]" />
                  مرا به خاطر بسپار
                </label>
                <button
                  type="submit"
                  className="flex h-[48px] w-full items-center justify-center rounded-xl bg-rose text-[15px] font-medium text-white transition hover:bg-rose-dark"
                >
                  ورود به حساب
                </button>
                <p className="text-center text-[12px] leading-[2] text-[#8a7b78]">
                  حساب کاربری ندارید؟{" "}
                  <button
                    type="button"
                    onClick={() => setMode("register")}
                    className="font-bold text-rose underline underline-offset-4"
                  >
                    همین حالا ثبت‌نام کنید
                  </button>
                </p>
              </form>
            ) : (
              <form onSubmit={register} noValidate className="mx-auto max-w-[420px] space-y-4">
                <div>
                  <label htmlFor="reg-name" className="mb-2 block text-[14px] font-bold text-[#322c2b]">
                    نام و نام خانوادگی <span className="text-rose">*</span>
                  </label>
                  <input
                    id="reg-name"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="مثلاً سارا محمدی"
                    className="h-[48px] w-full rounded-xl border border-[#e8d9d5] bg-[#fdfbfb] px-4 text-[14px] outline-none transition focus:border-rose focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="reg-email" className="mb-2 block text-[14px] font-bold text-[#322c2b]">
                    ایمیل <span className="text-rose">*</span>
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="name@example.com"
                    dir="ltr"
                    className="h-[48px] w-full rounded-xl border border-[#e8d9d5] bg-[#fdfbfb] px-4 text-[14px] outline-none transition focus:border-rose focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="reg-pass" className="mb-2 block text-[14px] font-bold text-[#322c2b]">
                    رمز عبور <span className="text-rose">*</span>
                  </label>
                  <input
                    id="reg-pass"
                    type="password"
                    value={regPass}
                    onChange={(e) => setRegPass(e.target.value)}
                    placeholder="حداقل ۶ کاراکتر"
                    dir="ltr"
                    className="h-[48px] w-full rounded-xl border border-[#e8d9d5] bg-[#fdfbfb] px-4 text-[14px] outline-none transition focus:border-rose focus:bg-white"
                  />
                </div>
                <button
                  type="submit"
                  className="flex h-[48px] w-full items-center justify-center rounded-xl bg-rose text-[15px] font-medium text-white transition hover:bg-rose-dark"
                >
                  ثبت‌نام و ورود
                </button>
                <p className="text-center text-[12px] text-[#8a7b78]">
                  اطلاعات حساب شما فقط در همین مرورگر ذخیره می‌شود.
                </p>
              </form>
            )}
          </div>
        )}
      </section>
    </>
  );
}
