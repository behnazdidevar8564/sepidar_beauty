"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "@/components/ui/icons";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="بازگشت به بالای صفحه"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-5 left-5 z-[70] flex h-11 w-11 items-center justify-center rounded-full bg-white text-rose shadow-[0_4px_18px_rgba(175,105,97,0.28)] ring-[5px] ring-[#f8ebe8] transition-all duration-300 hover:bg-rose hover:text-white ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp size={19} />
    </button>
  );
}
