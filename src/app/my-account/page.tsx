import type { Metadata } from "next";
import { AccountClient } from "@/components/pages/account-client";

export const metadata: Metadata = {
  title: "حساب کاربری من",
  alternates: { canonical: "/my-account/" },
};

export default function AccountPage() {
  return <AccountClient />;
}
