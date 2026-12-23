import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatToman } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col rounded-[16px] border border-[#eadfdb] bg-white p-3 text-center transition duration-200 hover:-translate-y-0.5 hover:border-[#e2cbc5] hover:shadow-[0_12px_28px_rgba(120,70,60,0.09)]">
      <Link
        href={`/product/${product.slug}/`}
        className="flex h-[175px] items-center justify-center overflow-hidden rounded-[12px] bg-white"
      >
        <img
          src={product.featured}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain p-1.5 transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <h3 className="mt-3 min-h-[52px] text-[14px] font-semibold leading-[1.9] text-[#2d2a2a]">
        <Link href={`/product/${product.slug}/`} className="transition hover:text-rose">
          {product.name}
        </Link>
      </h3>
      <p className="mt-1 text-[13px] font-medium text-[#494544]">{formatToman(product.price)}</p>
      <div className="mt-auto pt-3">
        <Link
          href={`/product/${product.slug}/`}
          className="inline-flex h-[34px] min-w-[108px] items-center justify-center rounded-[4px] bg-[#f06fa1] px-4 text-[12.5px] font-medium text-white transition hover:bg-[#dd5a8e]"
        >
          مشاهده محصول
        </Link>
      </div>
    </article>
  );
}
