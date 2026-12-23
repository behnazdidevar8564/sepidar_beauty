"use client";

import Link from "next/link";
import { useStore } from "@/components/providers/store-provider";
import { CheckIcon } from "@/components/ui/icons";

export function CartToast() {
  const { lastAdded, items } = useStore();
  const added = items.find((i) => i.id === lastAdded);
  if (!added) return null;

  return (
    <div className="animate-fade-up fixed bottom-24 left-4 z-[75] flex max-w-[330px] items-center gap-3 rounded-2xl border border-[#efdcd8] bg-white px-4 py-3 text-[13px] text-[#3f3533] shadow-[0_12px_34px_rgba(90,50,45,0.18)] md:bottom-24 md:left-6">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eaf7ef] text-[#2f9e5b]">
        <CheckIcon size={18} />
      </span>
      <p className="leading-6">
        <span className="line-clamp-1 font-bold">{added.name}</span>
        <span>به سبد خرید اضافه شد. </span>
        <Link href="/cart/" className="font-bold text-rose underline underline-offset-4">
          مشاهده سبد
        </Link>
      </p>
    </div>
  );
}
