import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/page-banner";
import { ShopClient } from "@/components/pages/shop-client";
import { getRecentProducts, shopProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "فروشگاه محصولات آرایشی",
  description:
    "خرید محصولات آرایشی و بهداشتی اصل از فروشگاه سالن زیبایی سپیدار؛ مراقبت از پوست و مو با بهترین برندها.",
  alternates: { canonical: "/shop/" },
};

export default function ShopPage() {
  return (
    <>
      <PageBanner title="فروشگاه" variant="petals" />
      <ShopClient products={shopProducts} recent={getRecentProducts(5)} />
    </>
  );
}
