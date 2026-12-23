"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SITE, SOCIALS } from "@/lib/site";
import {
  CalendarIcon,
  HeadsetIcon,
  PhoneIcon,
  WhatsappIcon,
} from "@/components/ui/icons";

const contactItems = [
  { label: "مشاوره فوری", href: SITE.phoneHref, Icon: PhoneIcon, external: false },
  { label: "واتساپ خدمات", href: SOCIALS.whatsapp, Icon: WhatsappIcon, external: true },
  { label: "واتساپ فروشگاه", href: SOCIALS.whatsappStore, Icon: WhatsappIcon, external: true },
  { label: "نوبت دهی", href: "/رزرو-نوبت/", Icon: CalendarIcon, external: false, internal: true },
];

export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="fixed bottom-5 right-[15px] z-[80] h-[76px] w-[76px] md:bottom-[25px] md:right-[25px] md:h-[90px] md:w-[90px]"
    >
      {open && (
        <div
          className="animate-fade-up absolute bottom-[92px] right-0 flex w-[210px] flex-col items-end gap-2 rounded-2xl bg-[#75a0ff] p-3 text-white shadow-[0_0_0_8px_rgba(204,220,255,0.65)] md:bottom-[110px]"
          dir="ltr"
        >
          {contactItems.map(({ label, href, Icon, external, internal }) =>
            internal ? (
              <Link
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-between gap-2 text-[14px] text-white"
              >
                <span className="px-1">{label}</span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#b362aa] text-white">
                  <Icon size={18} />
                </span>
              </Link>
            ) : (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="flex w-full items-center justify-between gap-2 text-[14px] text-white"
              >
                <span className="px-1">{label}</span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#b362aa] text-white">
                  <Icon size={18} />
                </span>
              </a>
            ),
          )}
        </div>
      )}

      <button
        type="button"
        aria-label="ارتباط با ما"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-full w-full items-center justify-center rounded-full bg-[#ccdcff] p-0 shadow-none outline-none transition-transform duration-200 hover:scale-[1.03]"
      >
        <span className="flex h-[64px] w-[64px] flex-col items-center justify-center gap-[2px] rounded-full bg-[#75a0ff] text-white md:h-[74px] md:w-[74px]">
          <HeadsetIcon size={23} strokeWidth={1.8} />
          <span className="text-[10px] font-medium leading-[1.6] md:text-[11px]">ارتباط با ما</span>
        </span>
      </button>
    </div>
  );
}
