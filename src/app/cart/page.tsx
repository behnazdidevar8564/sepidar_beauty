import type { Metadata } from "next";
import { CartClient } from "@/components/pages/cart-client";

export const metadata: Metadata = {
  title: "سبد خرید",
  alternates: { canonical: "/cart/" },
};

export default function CartPage() {
  return <CartClient />;
}
