import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/providers/store-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingContact } from "@/components/layout/floating-contact";
import { BackToTop } from "@/components/layout/back-to-top";
import { CartToast } from "@/components/layout/cart-toast";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://sepidarbeauty.com"),
  title: {
    default: SITE.title,
    template: "%s | سالن زیبایی سپیدار",
  },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    locale: "fa_IR",
    type: "website",
    url: "/",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  icons: {
    icon: "/images/key/logo.webp",
    apple: "/images/key/logo.webp",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#9f3c33",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa-IR" dir="rtl" data-scroll-behavior="smooth">
      <body>
        <StoreProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <FloatingContact />
          <BackToTop />
          <CartToast />
        </StoreProvider>
      </body>
    </html>
  );
}
