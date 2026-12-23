import type { Metadata } from "next";
import { CheckoutClient } from "@/components/pages/checkout-client";

export const metadata: Metadata = {
  title: "پرداخت",
  alternates: { canonical: "/checkout/" },
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
