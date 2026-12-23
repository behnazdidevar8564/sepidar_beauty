# سالن زیبایی سپیدار — Sepidar Beauty

A full recreation of [sepidarbeauty.com](https://sepidarbeauty.com/) built from scratch with
**Next.js 16 (App Router)**, **React 19**, **Tailwind CSS 4** and **TypeScript**.

The site is Persian (RTL), fully responsive (mobile / tablet / desktop) and exports as a
static site, ready for any static host.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

Production build & local preview:

```bash
npm run build        # outputs static site to ./out
npm start            # zero-dependency static server for ./out (PORT=3000 by default)
```

> `PORT=4000 npm start` serves on another port.
> `next dev` runs in development mode without the static-export URL validator so Persian
> dynamic routes can be previewed normally; `next build` always produces `output: "export"`.

## What is included

| Area | Routes |
| --- | --- |
| Home | `/` — top bar, sticky header, hero, features, services carousel, gallery tabs + lightbox, about banner, academy courses, footer |
| Services | `/خـدمـات-سـالن-سـپیدار/` + 8 service pages (`/رنگ-مو/`, `/پوست/`, `/مژه/`, `/ناخن-و-پدیکور/`, `/ابرو-و-فیبروز/`, `/کراتین-و-احیای-مو/`, `/میکاپ-و-شینیون/`, `/کوتاهی-و-بافت-مو/`) |
| Portfolio | `/نمونه-کارها/` (video hero + B&W bento mosaic) + 6 gallery pages including before/after comparison sliders |
| Academy / Blog | `/وبلاگ/`, `/category/[slug]/` (9 categories), all 98 articles, search, pagination, TOC, FAQ accordions, related posts |
| Shop | `/shop/` (search, sorting, pagination, recent products), 46 product pages (`/product/[slug]/`), cart, coupon, checkout, wishlist, account |
| Salon tools | `/رزرو-نوبت/` (online booking with date/time slots and tracking code), `/گردونه-شانس-سپیدار/` (interactive 12-prize lucky wheel with OTP demo flow and voucher code), `/رویداد-های-سپیدار/` (festival page + video) |
| Info | `/درباره-ما/`, `/تماس-با-ما/`, `/مشاوره-رایگان/` |
| Account pages | `/cart/`, `/checkout/`, `/my-account/`, `/علاقه-مندی/` |

### Interactive features

- Sticky announcement bar with scroll-revealed booking button, dropdown menus and mobile drawer.
- Auto-playing services carousel, tabbed home gallery with lightbox and academy slider.
- Floating contact widget (call / WhatsApp / WhatsApp store / booking), back-to-top button and cart toast.
- Local cart & wishlist (persisted in `localStorage`), search and sorting.
- Checkout and booking forms with validation and confirmation screens.
- Lucky wheel: weighted prizes, animated 5.4s spin, voucher code + copy button, one entry per phone number.
- Demo coupon code on the cart page: `SEPIDAR10` (10% off). Demo OTP for the wheel: `123456`.

## Project structure

```
src/
  app/                 App Router routes (home, shop, product, category, explicit pages + catch-all)
  components/
    layout/            Header, Footer, FloatingContact, BackToTop, CartToast
    home/              Hero, Features, ServicesCarousel, GalleryTabs, AboutBanner, Academy
    pages/             Page-level templates (about, contact, blog, article, shop, cart, checkout, …)
    providers/         StoreProvider (cart + wishlist context)
    ui/                Icons, PageBanner, ProductCard, GalleryGrid, BeforeAfter, ImageCarousel
  data/                Generated JSON content: 98 posts, 46 products, 9 categories, 8 services, 6 galleries
  lib/                 Types, data selectors, formatting helpers (Persian digits/currency/dates), site config & nav
public/
  fonts/               IRANSansFaNum, YekanBakh, Kalameh
  images/key/          Brand & curated page imagery
  images/{posts,products,pages}/  Downloaded content imagery
scripts/serve.mjs      Static server used by `npm start`
```

## Notes

- Content (articles, product catalogue, service descriptions, gallery media) and brand
  imagery were collected from the live site and normalised into `src/data/*.json`.
- Typography, palette, spacing, section order and copy follow the original design:
  maroon top bar `#9f3c33`, rose primary `#af6961`, soft blush surfaces, dark teal section
  titles and the dark footer with its rounded corner.
- `<img>` tags are used intentionally because the catalogue and article imagery is dynamic
  and the site is exported statically with `images.unoptimized`.
